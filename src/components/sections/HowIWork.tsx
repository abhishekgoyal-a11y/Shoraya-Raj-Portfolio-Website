"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Bot,
  Cpu,
  FileCheck2,
  GitBranch,
  Lightbulb,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

const steps = [
  {
    icon: BookOpen,
    label: "Understand",
    detail: "Requirements, user stories, acceptance criteria",
    color: "from-violet-500/20 to-violet-500/5",
    iconColor: "text-violet-500",
    iconBg: "bg-violet-500/10",
  },
  {
    icon: Lightbulb,
    label: "Design",
    detail: "Test planning, test data design, framework design",
    color: "from-blue-500/20 to-blue-500/5",
    iconColor: "text-blue-500",
    iconBg: "bg-blue-500/10",
  },
  {
    icon: Cpu,
    label: "Automate",
    detail: "Selenium + Playwright UI with Rest Assured API",
    color: "from-indigo-500/20 to-indigo-500/5",
    iconColor: "text-indigo-500",
    iconBg: "bg-indigo-500/10",
  },
  {
    icon: Bot,
    label: "Accelerate",
    detail: "GitHub Copilot for test case + script generation",
    color: "from-rose-500/20 to-rose-500/5",
    iconColor: "text-rose-500",
    iconBg: "bg-rose-500/10",
  },
  {
    icon: GitBranch,
    label: "Integrate",
    detail: "Jenkins CI/CD pipelines for continuous regression",
    color: "from-emerald-500/20 to-emerald-500/5",
    iconColor: "text-emerald-500",
    iconBg: "bg-emerald-500/10",
  },
  {
    icon: FileCheck2,
    label: "Certify",
    detail: "Defect triage, release readiness, sign-off",
    color: "from-amber-500/20 to-amber-500/5",
    iconColor: "text-amber-500",
    iconBg: "bg-amber-500/10",
  },
];

export function HowIWork() {
  const reduced = usePrefersReducedMotion();

  return (
    <section aria-label="How I work" className="section-padding bg-muted/30">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Approach"
          title="Quality engineering, end-to-end."
          description="How I deliver QA across a sprint — from analysis to release readiness."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.label}
                initial={reduced ? undefined : { opacity: 0, y: 14 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={reduced ? undefined : { y: -3 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <span
                  aria-hidden
                  className="absolute right-3 top-1 select-none text-7xl font-black leading-none text-foreground/[0.04]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  aria-hidden
                  className={`absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r ${step.color}`}
                />

                <div className="relative">
                  <div
                    className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg ${step.iconBg}`}
                  >
                    <Icon className={`h-5 w-5 ${step.iconColor}`} />
                  </div>
                  <h3 className="mb-1 text-base font-semibold text-foreground">
                    {step.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
