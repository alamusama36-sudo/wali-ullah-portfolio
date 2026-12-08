import {
  LuGraduationCap,
  LuSchool,
  LuLandmark,
  LuClipboardCheck,
  LuMail,
  LuPhone,
  LuMapPin,
} from "react-icons/lu";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { education, profile } from "../data.js";

const eduIcons = [LuGraduationCap, LuSchool, LuLandmark];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuGraduationCap}
            title="Education"
            kicker="Academic track from BISE Swat to BSc Civil Engineering at UET Peshawar"
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-5">
            {education.map((e, i) => {
              const Icon = eduIcons[i % eduIcons.length];
              return (
                <Reveal key={e.degree} delay={i * 0.07}>
                  <div className="flex gap-5 rounded-2xl border border-line bg-card p-6 shadow-card transition-colors hover:border-amber/40 sm:gap-6 sm:p-7">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-deep">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-amber-deep">{e.period}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-ink sm:text-xl">
                        {e.degree}
                      </h3>
                      <p className="mt-0.5 text-slate">{e.school}</p>
                      {e.detail && (
                        <p className="mt-2 text-sm leading-relaxed text-amber-deep/90">{e.detail}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.12}>
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-card p-6 shadow-card sm:p-7">
              <div>
                <h3 className="mb-4 font-display text-lg font-semibold text-ink">
                  Profile & Contact Details
                </h3>
                <ul className="space-y-3.5 text-sm text-slate">
                  <li className="flex items-start gap-3">
                    <LuPhone size={17} className="mt-0.5 shrink-0 text-amber-deep" aria-hidden="true" />
                    <a
                      href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                      className="text-ink transition-colors hover:text-amber-deep"
                    >
                      {profile.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <LuMail size={17} className="mt-0.5 shrink-0 text-amber-deep" aria-hidden="true" />
                    <a
                      href={`mailto:${profile.email}`}
                      className="break-all text-ink transition-colors hover:text-amber-deep"
                    >
                      {profile.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <LuMapPin size={17} className="mt-0.5 shrink-0 text-amber-deep" aria-hidden="true" />
                    <span>{profile.location}</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-xl bg-base p-4">
                <div className="flex items-center gap-2.5 text-sm font-medium text-amber-deep">
                  <LuClipboardCheck size={17} aria-hidden="true" />
                  Reference
                </div>
                <p className="mt-1 text-sm text-slate">{profile.reference}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
