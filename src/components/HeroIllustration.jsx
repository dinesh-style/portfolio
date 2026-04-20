import { motion } from "framer-motion";
import {
  BadgeCheck,
  BookOpenText,
  GraduationCap,
  MapPinned,
  Sparkles,
} from "lucide-react";
import logo from "../assets/educationcare-logo.jpeg";

export default function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div className="hero-glow absolute inset-0 rounded-[2rem]" />

      <motion.div
        className="floating-soft relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-white/80 bg-white/84 p-4 sm:p-6 lg:p-8 shadow-[0_40px_120px_-45px_rgba(13,94,168,0.55)] backdrop-blur-xl"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <div className="grid-fade absolute inset-0 opacity-40" />
        <div className="absolute -left-8 top-12 h-28 w-28 rounded-full bg-brand-blue/14 blur-3xl" />
        <div className="absolute -right-6 bottom-12 h-28 w-28 rounded-full bg-brand-orange/18 blur-3xl" />

        <div className="relative space-y-4 sm:space-y-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="h-12 w-12 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-[1rem] sm:rounded-[1.4rem] bg-white p-1 shadow-lg ring-1 ring-slate-200">
              <img alt="EducationCare symbol" className="h-full w-full rounded-[0.8rem] sm:rounded-[1rem] object-cover" src={logo} />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.28em] text-brand-blue">
                Student Journey
              </p>
              <h3 className="mt-1 font-display text-lg sm:text-2xl font-bold text-slate-950">
                From shortlist to seat confirmation.
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { label: "Discover", value: "Best-fit courses" },
              { label: "Compare", value: "Top colleges" },
              { label: "Enroll", value: "Faster admission" },
            ].map((step, index) => (
              <div
                key={step.label}
                className="flex flex-col justify-center rounded-[1rem] sm:rounded-[1.4rem] border border-slate-200 bg-white/90 p-2 sm:p-4 shadow-sm"
              >
                <span className="text-[9px] sm:text-xs font-extrabold uppercase tracking-[0.24em] text-brand-orange">
                  0{index + 1}
                </span>
                <p className="mt-1 sm:mt-3 text-xs sm:text-sm font-bold text-slate-950">{step.label}</p>
                <p className="mt-0.5 sm:mt-1 text-[9px] sm:text-sm text-slate-500 whitespace-nowrap overflow-hidden text-ellipsis">{step.value}</p>
              </div>
            ))}
          </div>

          <div className="rounded-[1.2rem] sm:rounded-[1.7rem] bg-slate-950 p-4 sm:p-5 text-white">
            <div className="flex items-center gap-2 sm:gap-3">
              <GraduationCap className="text-brand-orange sm:h-[22px] sm:w-[22px] h-[18px] w-[18px] shrink-0" />
              <div>
                <p className="text-[9px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-white/60">
                  Education Track
                </p>
                <p className="mt-0.5 sm:mt-1 text-sm sm:text-lg font-bold">Medical, Engineering, Arts & Diploma</p>
              </div>
            </div>

            <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
              {["MBBS", "B.Tech", "Dental", "Nursing", "Arts & Science"].map((course) => (
                <span key={course} className="course-chip text-[9px] sm:text-xs px-2 py-0.5 sm:px-3 sm:py-1">
                  {course}
                 </span>
               ))}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="floating-fast absolute -left-1 -top-4 sm:-left-4 sm:top-12 sm:scale-100 scale-90 z-20 rounded-[1.2rem] sm:rounded-[1.5rem] border border-white/70 bg-white/92 p-2.5 sm:p-4 shadow-lg sm:shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="rounded-xl sm:rounded-2xl bg-brand-blue-soft p-2 sm:p-3 text-brand-blue">
            <BadgeCheck className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div>
            <p className="text-[8px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-slate-400">
              Result Focused
            </p>
            <p className="text-xs sm:text-sm font-bold text-slate-900">Top university placements</p>
          </div>
        </div>
      </div>

      <div className="absolute -right-2 -bottom-5 sm:-right-3 sm:bottom-10 sm:scale-100 scale-90 z-20 rounded-[1.2rem] sm:rounded-[1.5rem] border border-white/70 bg-white/92 p-2.5 sm:p-4 shadow-lg sm:shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="rounded-xl sm:rounded-2xl bg-brand-orange-soft p-2 sm:p-3 text-brand-orange">
            <BookOpenText className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div>
            <p className="text-[8px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-slate-400">
              Scholarship
            </p>
            <p className="text-xs sm:text-sm font-bold text-slate-900">Up to Rs. 50,000 support</p>
          </div>
        </div>
      </div>

      <div className="absolute right-4 top-1 sm:right-10 sm:top-4 z-20 flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white text-brand-blue shadow-md sm:shadow-lg ring-1 ring-slate-200">
        <MapPinned className="h-5 w-5 sm:h-7 sm:w-7" />
      </div>
      <div className="absolute left-6 -bottom-3 sm:left-14 sm:bottom-2 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-brand-orange text-white shadow-md sm:shadow-lg">
        <Sparkles className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
      </div>
    </div>
  );
}
