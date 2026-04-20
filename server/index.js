import "dotenv/config";
import cors from "cors";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { google } from "googleapis";
import nodemailer from "nodemailer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = Number(process.env.PORT || 8787);

const allowedCourses = new Set([
  "MBBS",
  "Veterinary",
  "Dental",
  "BE",
  "B.Tech",
  "Paramedical",
  "Nursing",
  "Arts & Science",
  "MCA & MBA",
  "LLV",
  "Agriculture",
  "Diploma",
]);

app.use(cors());
app.use(express.json({ limit: "1mb" }));

function sanitize(value) {
  return String(value || "").trim();
}

function validatePayload(payload) {
  const errors = [];
  const currentYear = new Date().getFullYear();
  const year = Number(payload.yearOfPassing);
  const tenth = Number(payload.tenthPercentage);
  const twelfth = Number(payload.twelfthPercentage);
  const mobileDigits = sanitize(payload.mobileNumber).replace(/\D/g, "");

  if (!sanitize(payload.name)) {
    errors.push("Name is required.");
  }

  if (!Number.isFinite(year) || year < 2000 || year > currentYear + 5) {
    errors.push("Year of passing must be a valid year.");
  }

  if (mobileDigits.length < 10 || mobileDigits.length > 15) {
    errors.push("Mobile number must contain 10 to 15 digits.");
  }

  if (!Number.isFinite(tenth) || tenth < 0 || tenth > 100) {
    errors.push("10th percentage must be between 0 and 100.");
  }

  if (!Number.isFinite(twelfth) || twelfth < 0 || twelfth > 100) {
    errors.push("12th percentage must be between 0 and 100.");
  }

  if (!sanitize(payload.city)) {
    errors.push("City is required.");
  }

  if (!allowedCourses.has(sanitize(payload.interestedCourse))) {
    errors.push("Interested course is invalid.");
  }

  if (!sanitize(payload.inquiryDate)) {
    errors.push("Inquiry date is required.");
  }

  return errors;
}

function getMissingConfig() {
  const required = [
    "SMTP_HOST",
    "SMTP_PORT",
    "SMTP_USER",
    "SMTP_PASS",
    "GOOGLE_SHEETS_SPREADSHEET_ID",
    "GOOGLE_SERVICE_ACCOUNT_EMAIL",
    "GOOGLE_PRIVATE_KEY",
  ];

  return required.filter((key) => !process.env[key]);
}

function createEmailTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function createMailHtml(payload) {
  const rows = [
    ["Name", payload.name],
    ["Year of Passing", payload.yearOfPassing],
    ["Mobile Number", payload.mobileNumber],
    ["10th Percentage", payload.tenthPercentage],
    ["12th Percentage", payload.twelfthPercentage],
    ["City", payload.city],
    ["Interested Course", payload.interestedCourse],
    ["Inquiry Date", payload.inquiryDate],
  ];

  return `
    <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6;">
      <h2 style="margin-bottom: 8px;">New EducationCare Scholarship Inquiry</h2>
      <p style="margin-top: 0;">A new student has submitted the scholarship application form.</p>
      <table style="border-collapse: collapse; width: 100%; margin-top: 18px;">
        <tbody>
          ${rows
            .map(
              ([label, value]) => `
                <tr>
                  <td style="padding: 10px 12px; border: 1px solid #e2e8f0; font-weight: 700; width: 38%;">${label}</td>
                  <td style="padding: 10px 12px; border: 1px solid #e2e8f0;">${value}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

async function sendLeadEmail(payload) {
  const transporter = createEmailTransport();
  const recipient = process.env.MAIL_TO || process.env.SMTP_USER || "educationcaretn@gmail.com";

  await transporter.sendMail({
    from: `"EducationCare Website" <${process.env.SMTP_USER}>`,
    to: recipient,
    replyTo: process.env.SMTP_USER,
    subject: `New Scholarship Inquiry - ${payload.name}`,
    html: createMailHtml(payload),
    text: [
      "New EducationCare Scholarship Inquiry",
      `Name: ${payload.name}`,
      `Year of Passing: ${payload.yearOfPassing}`,
      `Mobile Number: ${payload.mobileNumber}`,
      `10th Percentage: ${payload.tenthPercentage}`,
      `12th Percentage: ${payload.twelfthPercentage}`,
      `City: ${payload.city}`,
      `Interested Course: ${payload.interestedCourse}`,
      `Inquiry Date: ${payload.inquiryDate}`,
    ].join("\n"),
  });
}

async function appendLeadToSheet(payload) {
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const sheetName = process.env.GOOGLE_SHEETS_WORKSHEET_NAME || "Scholarship Leads";

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEETS_SPREADSHEET_ID,
    range: `${sheetName}!A:H`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [
        [
          payload.name,
          payload.yearOfPassing,
          payload.mobileNumber,
          payload.tenthPercentage,
          payload.twelfthPercentage,
          payload.city,
          payload.interestedCourse,
          payload.inquiryDate,
        ],
      ],
    },
  });
}

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.post("/api/inquiry", async (request, response) => {
  const payload = {
    name: sanitize(request.body.name),
    yearOfPassing: sanitize(request.body.yearOfPassing),
    mobileNumber: sanitize(request.body.mobileNumber),
    tenthPercentage: sanitize(request.body.tenthPercentage),
    twelfthPercentage: sanitize(request.body.twelfthPercentage),
    city: sanitize(request.body.city),
    interestedCourse: sanitize(request.body.interestedCourse),
    inquiryDate: sanitize(request.body.inquiryDate),
  };

  const errors = validatePayload(payload);

  if (errors.length > 0) {
    return response.status(400).json({
      message: errors[0],
      errors,
    });
  }

  const missingConfig = getMissingConfig();

  if (missingConfig.length > 0) {
    return response.status(500).json({
      message:
        "Server integrations are not configured yet. Please add the SMTP and Google Sheets environment variables.",
      missingConfig,
    });
  }

  try {
    await Promise.all([sendLeadEmail(payload), appendLeadToSheet(payload)]);

    return response.json({
      message:
        "Application submitted successfully. Our team will reach out with course and scholarship guidance soon.",
    });
  } catch (error) {
    console.error("Inquiry submission failed:", error);

    return response.status(500).json({
      message: "We couldn't submit your request right now. Please try again in a moment.",
    });
  }
});

const distPath = path.resolve(__dirname, "../dist");

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get(/^(?!\/api).*/, (_request, response) => {
    response.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(port, () => {
  console.log(`EducationCare server listening on http://localhost:${port}`);
});
