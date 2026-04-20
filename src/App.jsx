import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  BookOpenText,
  BriefcaseBusiness,
  Building2,
  BusFront,
  Compass,
  Cpu,
  GraduationCap,
  Handshake,
  HeartPulse,
  IndianRupee,
  Leaf,
  Mail,
  MapPin,
  Palette,
  PawPrint,
  PhoneCall,
  Scale,
  ShieldCheck,
  Smile,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import educationCareLogo from "./assets/educationcare-logo.jpeg";
import edubotxAvatar from "./assets/edubotx-avatar.jpg";
import EduBotX from "./components/EduBotX";
import HeroIllustration from "./components/HeroIllustration";
import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";
import ScholarshipForm from "./components/ScholarshipForm";
import SectionHeading from "./components/SectionHeading";
import StatCounter from "./components/StatCounter";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses" },
  { label: "Scholarship", href: "#scholarship" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const courseCards = [
  {
    title: "MBBS",
    description: "Medical counseling and admission support for top colleges.",
    icon: Stethoscope,
  },
  {
    title: "Veterinary",
    description: "Guidance for veterinary colleges with strong clinical exposure.",
    icon: PawPrint,
  },
  {
    title: "Dental",
    description: "BDS-focused admissions with scholarship and seat guidance.",
    icon: Smile,
  },
  {
    title: "BE",
    description: "Engineering counseling across trusted campuses and fee ranges.",
    icon: Building2,
  },
  {
    title: "B.Tech",
    description: "Technology-oriented pathways with modern campus comparisons.",
    icon: Cpu,
  },
  {
    title: "Paramedical",
    description: "Allied health options mapped to your marks and career plans.",
    icon: Activity,
  },
  {
    title: "Nursing",
    description: "Nursing course support with placement-first college filtering.",
    icon: HeartPulse,
  },
  {
    title: "Arts & Science",
    description: "Trusted UG options with flexible specializations and budgets.",
    icon: Palette,
  },
  {
    title: "MBA & MCA",
    description: "Top management and computer application programs with strong career opportunities, industry exposure, and placement support.",
    icon: BriefcaseBusiness,
  },
  {
    title: "LLV",
    description: "Law-related counseling for students seeking career direction.",
    icon: Scale,
  },
  {
    title: "Agriculture",
    description: "Agriculture seats with future-ready academic pathways.",
    icon: Leaf,
  },
  {
    title: "Diploma",
    description: "Smart diploma options for faster, career-focused progression.",
    icon: BookOpenText,
  },
];

const whyChooseUs = [
  {
    title: "0 Down Payment",
    description: "Start your admission journey without financial pressure.",
    icon: IndianRupee,
  },
  {
    title: "No Extra Donations",
    description: "Transparent guidance without hidden donation-based surprises.",
    icon: ShieldCheck,
  },
  {
    title: "Free Campus Visit",
    description: "Explore campuses before making the final decision.",
    icon: GraduationCap,
  },
  {
    title: "Pickup & Drop Facility",
    description: "Travel support to keep counseling visits stress-free.",
    icon: BusFront,
  },
  {
    title: "Free Food",
    description: "Comfortable student-first support during admission visits.",
    icon: UtensilsCrossed,
  },
  {
    title: "100% Placement Assistance",
    description: "Guidance that keeps career outcomes in the picture.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Free Career Counseling",
    description: "Expert help to match your marks, interest, and future goals.",
    icon: Compass,
  },
];

const sitePhone = import.meta.env.VITE_SITE_PHONE || "+91 8248763197 ";
const siteEmail = import.meta.env.VITE_SITE_EMAIL || "educationcaretn@gmail.com";
const siteLocation = import.meta.env.VITE_SITE_LOCATION || "Tirupattur, Tamil Nadu";
const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || "8248763197").replace(
  /\D/g,
  "",
);
const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hi dinesh, I need admission guidance.",
)}`;
const yearsOfTrust = Math.max(new Date().getFullYear() - 2014, 1);

const AutoScrollRow = ({ courses, direction }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let isPaused = false;
    // Set initial scroll value
    let scrollVal = direction === "right" ? el.scrollWidth / 2 : 0;
    el.scrollLeft = scrollVal;

    const timer = setInterval(() => {
      if (!isPaused) {
        if (direction === "left") {
          scrollVal += 0.8;
          if (scrollVal >= el.scrollWidth / 2) scrollVal -= el.scrollWidth / 2;
        } else {
          scrollVal -= 0.8;
          if (scrollVal <= 0) scrollVal += el.scrollWidth / 2;
        }
        el.scrollLeft = scrollVal;
      }
    }, 20);

    const handleTouchStart = () => {
      isPaused = true;
    };
    const handleTouchEnd = () => {
      isPaused = false;
      scrollVal = el.scrollLeft;
    };

    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("touchend", handleTouchEnd, { passive: true });
    el.addEventListener("mouseenter", handleTouchStart);
    el.addEventListener("mouseleave", handleTouchEnd);

    return () => {
      clearInterval(timer);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchend", handleTouchEnd);
      el.removeEventListener("mouseenter", handleTouchStart);
      el.removeEventListener("mouseleave", handleTouchEnd);
    };
  }, [direction]);

  // Duplicate courses to allow seamless infinite scrolling
  const displayCourses = [...courses, ...courses];

  return (
    <div
      ref={scrollRef}
      className="flex gap-4 overflow-x-auto scroll-smooth pb-4 hide-scrollbar"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {displayCourses.map((course, index) => {
        const Icon = course.icon;
        return (
          <div
            key={course.title + index}
            className="section-card w-[260px] shrink-0 p-5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue-soft text-brand-blue">
              <Icon size={24} />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-slate-950">
              {course.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 line-clamp-3">
              {course.description}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default function App() {
  return (
    <div className="relative overflow-x-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(circle_at_top,rgba(13,94,168,0.1),transparent_46%),radial-gradient(circle_at_top_right,rgba(242,140,31,0.12),transparent_32%)]" />
      <Navbar links={navLinks} logo={educationCareLogo} />

      <main className="pb-16 sm:pb-24">
        <section className="section-shell pt-10 sm:pt-16" id="home">
          <div className="grid items-center gap-10 lg:gap-14 lg:grid-cols-[1.04fr_0.96fr]">
            <Reveal className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
              <span className="inline-flex rounded-full bg-brand-blue-soft px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.24em] text-brand-blue">
                Trusted admission partner since 2014
              </span>

              <h1 className="mt-4 sm:mt-6 max-w-2xl font-display text-3xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Find Your Dream College with EducationCare
              </h1>

              <p className="mt-4 sm:mt-6 max-w-xl text-base sm:text-lg leading-7 sm:leading-8 text-slate-600">
                EducationCare helps students and families navigate admissions with clarity,
                scholarships, college shortlisting, and dependable support across South India and
                abroad.
              </p>

              <div className="mt-6 sm:mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <motion.a
                  className="inline-flex w-full items-center justify-center rounded-full bg-brand-blue px-7 py-3.5 sm:py-4 text-sm font-extrabold text-white shadow-xl shadow-brand-blue/20 sm:w-auto"
                  href="#scholarship"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Free Counseling
                </motion.a>
                <motion.a
                  className="inline-flex w-full items-center justify-center rounded-full border border-brand-orange/20 bg-brand-orange-soft px-7 py-3.5 sm:py-4 text-sm font-extrabold text-brand-orange sm:w-auto"
                  href="#courses"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore Courses
                </motion.a>
              </div>

              <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-3 lg:justify-start">
                {["South India & Abroad", "Scholarship Support", "Friendly Expert Guidance"].map(
                  (item) => (
                    <span key={item} className="pill-chip">
                      {item}
                    </span>
                  ),
                )}
              </div>

              <div className="mt-8 sm:mt-10 grid w-full max-w-sm grid-cols-1 gap-3 sm:max-w-none sm:grid-cols-3 sm:gap-4 lg:mx-0 lg:w-auto">
                {[
                  { value: `${yearsOfTrust}+`, label: "Years of trusted counseling" },
                  { value: "50K", label: "Spot scholarship support" },
                  { value: "11+", label: "Popular course pathways" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.6rem] border border-slate-200 bg-white/90 p-5 shadow-sm"
                  >
                    <p className="font-display text-2xl font-extrabold text-slate-950">
                      {item.value}
                    </p>
                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-5 sm:leading-6 text-slate-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="order-1 lg:order-2" delay={0.08}>
              <div className="mx-auto max-w-md lg:max-w-none">
                <HeroIllustration />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-shell pt-16 sm:pt-24" id="results">
          <div className="section-card overflow-hidden p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <Reveal className="text-center lg:text-left">
                <SectionHeading
                  description="Proven outcomes, stronger college guidance, and scholarship-first counseling built to reduce confusion for students and parents."
                  eyebrow="Results & Achievements"
                  title="600+ Students Placed in Top Universities"
                />

                <div className="mt-6 sm:mt-8 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[1.5rem] sm:rounded-[1.8rem] bg-slate-950 p-6 text-white shadow-xl sm:col-span-2">
                    <p className="text-[10px] sm:text-sm font-extrabold uppercase tracking-[0.24em] text-white/55">
                      Placements Delivered
                    </p>
                    <div className="mt-3 sm:mt-4 scale-90 sm:scale-100 origin-center lg:origin-left">
                      <StatCounter end={600} />
                    </div>
                    <p className="mt-2 sm:mt-4 text-xs sm:text-base text-white/75">Across South India & Abroad</p>
                  </div>

                  <div className="rounded-[1.5rem] sm:rounded-[1.8rem] bg-brand-blue-soft p-6">
                    <p className="text-[10px] sm:text-sm font-extrabold uppercase tracking-[0.24em] text-brand-blue">
                      Added Value
                    </p>
                    <p className="mt-3 sm:mt-4 font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
                      Rs. 50,000
                    </p>
                    <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-5 sm:leading-6 text-slate-600">
                      Scholarship support for eligible spot admissions.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 text-left">
                  {[
                    {
                      title: "Admission Confidence",
                      description:
                        "Friendly end-to-end help with course matching, documentation, and next steps.",
                    },
                    {
                      title: "Parent-Friendly Guidance",
                      description:
                        "Transparent counseling that keeps budget, college quality, and student goals aligned.",
                    },
                    {
                      title: "Fast Response Support",
                      description:
                        "Quick counselor callbacks for urgent scholarship and spot admission inquiries.",
                    },
                    {
                      title: "College Discovery",
                      description:
                        "Shortlists built around marks, preferred city, campus life, and placement focus.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[1.6rem] border border-slate-200 bg-white p-6 shadow-sm"
                    >
                      <p className="font-display text-xl font-bold text-slate-950">{item.title}</p>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section-shell pt-16 sm:pt-24" id="courses">
          <Reveal>
            <SectionHeading
              align="center"
              description="We specialize in Medical, Engineering, Arts & Science, and Diploma admissions with a student-first approach."
              eyebrow="Courses We Consult"
              title="Guidance across career-ready degree and diploma programs"
            />
          </Reveal>

          {/* Desktop Grid Layout */}
          <div className="mt-10 hidden grid-cols-2 gap-5 md:grid xl:grid-cols-3">
            {courseCards.map((course, index) => {
              const Icon = course.icon;
              return (
                <Reveal key={course.title} delay={index * 0.03}>
                  <div className="section-card h-full rounded-[1.7rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_-34px_rgba(13,94,168,0.34)]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue-soft text-brand-blue">
                      <Icon size={26} />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-slate-950">
                      {course.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{course.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Mobile Scroll Layout */}
          <div className="mt-8 flex flex-col space-y-4 md:hidden">
            <AutoScrollRow direction="left" courses={courseCards.slice(0, 4)} />
            <AutoScrollRow direction="right" courses={courseCards.slice(4, 8)} />
            <AutoScrollRow direction="left" courses={courseCards.slice(8, 11)} />
          </div>
        </section>

        <section className="section-shell pt-24" id="scholarship">
          <Reveal>
            <SectionHeading
              description="Tell us your academic profile and we will guide you toward the right program, scholarship options, and the next admission step."
              eyebrow="Scholarship & Counseling"
              title="Apply once and let our team help you shortlist the best path"
            />
          </Reveal>

          <div className="mt-12">
            <ScholarshipForm courseOptions={courseCards.map((course) => course.title)} />
          </div>
        </section>

        <section className="section-shell pt-24" id="why-us">
          <Reveal>
            <SectionHeading
              align="center"
              description="Everything is designed to make the admission process lighter, clearer, and more student-friendly."
              eyebrow="Why Choose Us"
              title="Support that goes beyond simple college recommendation"
            />
          </Reveal>

          {/* Desktop Grid Layout */}
          <div className="mt-12 hidden gap-5 md:grid md:grid-cols-2 xl:grid-cols-4">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.04}>
                  <div className="section-card h-full rounded-[1.7rem] p-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-orange-soft text-brand-orange">
                      <Icon size={26} />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Mobile Scroll Layout */}
          <div className="mt-8 flex flex-col space-y-4 md:hidden">
            <AutoScrollRow direction="right" courses={whyChooseUs.slice(0, 4)} />
            <AutoScrollRow direction="left" courses={whyChooseUs.slice(4, 7)} />
          </div>
        </section>

        <section className="section-shell pt-24" id="contact">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal>
              <div className="section-card h-full p-8 sm:p-10">
                <SectionHeading
                  description="Reach out for quick counseling support, scholarship queries, or course selection guidance."
                  eyebrow="Contact"
                  title="Let&apos;s plan the next step for your admission journey"
                />

                <div className="mt-8 space-y-4">
                  {[
                    { label: "Phone", value: sitePhone, icon: PhoneCall },
                    { label: "Email", value: siteEmail, icon: Mail },
                    { label: "Location", value: siteLocation, icon: MapPin },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-4 rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue-soft text-brand-blue">
                          <Icon size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-slate-400">
                            {item.label}
                          </p>
                          <p className="mt-1 text-sm font-bold text-slate-900">{item.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="section-card relative h-full overflow-hidden p-8 sm:p-10">
                <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-brand-orange/12 blur-3xl" />
                <div className="absolute bottom-0 left-0 h-44 w-44 rounded-full bg-brand-blue/12 blur-3xl" />

                <div className="relative">
                  <span className="inline-flex rounded-full bg-brand-orange-soft px-4 py-2 text-xs font-extrabold uppercase tracking-[0.24em] text-brand-orange">
                    WhatsApp Support
                  </span>

                  <h3 className="mt-5 font-display text-3xl font-extrabold text-slate-950">
                    Connect instantly for course guidance and scholarship help.
                  </h3>

                  <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                    If you already know your preferred course, send us a quick message. If not, use
                    the form and our team will help you discover the right direction.
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {[
                      "Course shortlisting based on your marks",
                      "Spot admission and scholarship guidance",
                      "Campus visit coordination",
                      "Friendly counselor follow-up",
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-[1.5rem] border border-slate-200 bg-white/95 p-4 text-sm font-semibold text-slate-700 shadow-sm"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <motion.a
                    className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-green px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/25"
                    href={whatsappLink}
                    rel="noreferrer"
                    target="_blank"
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Chat on WhatsApp
                  </motion.a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="section-shell pb-8">
        <div className="flex flex-col items-start justify-between gap-3 rounded-[1.6rem] border border-slate-200 bg-white/80 px-6 py-5 text-sm text-slate-500 backdrop-blur-xl sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} educationcare. Helping students choose with confidence.
          </p>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-blue-soft px-3 py-2 text-xs font-bold text-brand-blue">
              <Handshake size={14} />
              Admissions • Scholarships • Counseling
            </span>
          </div>
        </div>
      </footer>

      <EduBotX avatar={edubotxAvatar} />
    </div>
  );
}
