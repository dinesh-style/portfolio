import { motion } from "framer-motion";
import { CheckCircle2, CircleDollarSign, Gift, SendHorizonal } from "lucide-react";
import { useState } from "react";
import Reveal from "./Reveal";

function getTodayDateISO() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const initialState = {
  name: "",
  yearOfPassing: "",
  mobileNumber: "",
  tenthPercentage: "",
  twelfthPercentage: "",
  city: "",
  interestedCourse: "",
  inquiryDate: getTodayDateISO(),
};

export default function ScholarshipForm({ courseOptions }) {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState({ kind: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ kind: "idle", message: "" });

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || "Unable to submit the application right now.");
      }

      setStatus({
        kind: "success",
        message:
          payload.message || "Your scholarship request has been received successfully.",
      });
      setFormData({
        ...initialState,
        inquiryDate: getTodayDateISO(),
      });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error.message ||
          "Something went wrong while submitting your request. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[0.82fr_1fr]">
      <Reveal>
        <div className="section-card relative overflow-hidden p-8 sm:p-10">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-brand-blue/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-36 w-36 rounded-full bg-brand-orange/12 blur-3xl" />

          <div className="relative">
            <span className="inline-flex rounded-full bg-brand-orange-soft px-4 py-2 text-xs font-extrabold uppercase tracking-[0.24em] text-brand-orange">
              100% Offer Live
            </span>
            <h3 className="mt-5 font-display text-3xl font-extrabold text-slate-950">
              Scholarship Application Form
            </h3>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Submit your details once and our counseling team will connect with the best-fit
              course, college, and scholarship guidance.
            </p>

            <div className="mt-8 rounded-[1.6rem] bg-slate-950 p-6 text-white shadow-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-white/10 p-3 text-brand-orange">
                  <CircleDollarSign size={22} />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-white/60">
                    Today&apos;s Student Offer
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <span className="text-lg font-bold text-white/45 line-through">Rs. 499</span>
                    <span className="rounded-full bg-brand-green px-4 py-2 text-sm font-extrabold text-white">
                      FREE (100% Offer)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {[
                "Priority callback from admission counselors",
                "Course shortlisting based on your marks and goals",
                "Scholarship and spot admission guidance",
                "Fast follow-up for South India and abroad options",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 text-brand-blue" size={20} />
                  <p className="text-sm font-semibold text-slate-600">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-brand-blue/10 bg-brand-blue-soft/70 p-5">
              <div className="flex items-center gap-3">
                <Gift className="text-brand-orange" size={22} />
                <p className="text-sm font-bold text-slate-800">
                  Scholarship up to Rs. 50,000 available for eligible spot admissions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <form
          className="section-card rounded-[2rem] p-6 sm:p-8"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Name</span>
              <input
                className="input-shell"
                name="name"
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                value={formData.name}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Year of Passing</span>
              <input
                className="input-shell"
                max="2035"
                min="2000"
                name="yearOfPassing"
                onChange={handleChange}
                placeholder="2026"
                required
                type="number"
                value={formData.yearOfPassing}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Mobile Number</span>
              <input
                className="input-shell"
                inputMode="numeric"
                maxLength="15"
                name="mobileNumber"
                onChange={handleChange}
                placeholder="10-digit mobile number"
                required
                type="tel"
                value={formData.mobileNumber}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">10th Percentage</span>
              <input
                className="input-shell"
                max="100"
                min="0"
                name="tenthPercentage"
                onChange={handleChange}
                placeholder="88"
                required
                step="0.01"
                type="number"
                value={formData.tenthPercentage}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">12th Percentage</span>
              <input
                className="input-shell"
                max="100"
                min="0"
                name="twelfthPercentage"
                onChange={handleChange}
                placeholder="92"
                required
                step="0.01"
                type="number"
                value={formData.twelfthPercentage}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">City</span>
              <input
                className="input-shell"
                name="city"
                onChange={handleChange}
                placeholder="Your city"
                required
                value={formData.city}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Interested Course</span>
              <input
                className="input-shell"
                list="course-options"
                name="interestedCourse"
                onChange={handleChange}
                placeholder="Type or select a course"
                required
                value={formData.interestedCourse}
              />
              <datalist id="course-options">
                {courseOptions.map((course) => (
                  <option key={course} value={course} />
                ))}
              </datalist>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Inquiry Date</span>
              <input
                className="input-shell bg-white"
                min={getTodayDateISO()}
                name="inquiryDate"
                onChange={handleChange}
                required
                type="date"
                value={formData.inquiryDate}
              />
            </label>
          </div>

          <motion.button
            className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand-blue px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-brand-blue/25"
            disabled={submitting}
            type="submit"
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <SendHorizonal size={18} />
            {submitting ? "Submitting..." : "Apply for Scholarship Support"}
          </motion.button>

          {status.kind !== "idle" ? (
            <div
              className={`mt-4 rounded-2xl px-4 py-3 text-sm font-semibold ${
                status.kind === "success"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {status.message}
            </div>
          ) : null}
        </form>
      </Reveal>
    </div>
  );
}
