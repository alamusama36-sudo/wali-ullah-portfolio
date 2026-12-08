import {
  LuWrench,
  LuClipboardList,
  LuCalculator,
  LuCompass,
  LuUsers,
  LuLanguages,
  LuSparkles,
} from "react-icons/lu";
import { useState } from "react";
import { SiAutocad, SiAutodeskrevit, SiPython } from "react-icons/si";
import SectionHeading from "./SheetHeading.jsx";
import Reveal from "./Reveal.jsx";
import { profile } from "../data.js";

function Tile({ bg, text, size = 36 }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-md font-display font-bold text-white"
      style={{ background: bg, width: size, height: size, fontSize: text.length > 2 ? 10 : 16 }}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}

function Logo({ item }) {
  const [failed, setFailed] = useState(false);
  if (item.logo && !failed) {
    return (
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md shadow-sm ring-1 ring-line ${
          item.logoBg ? "bg-white p-1" : ""
        }`}
      >
        <img
          src={item.logo}
          alt=""
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }
  if (item.brandIcon) {
    const I = item.brandIcon;
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white shadow-sm ring-1 ring-line">
        <I size={22} color={item.color} aria-hidden="true" />
      </span>
    );
  }
  if (item.tile) return <Tile bg={item.tile.bg} text={item.tile.text} />;
  const I = item.icon;
  return <I size={18} className="shrink-0 text-amber-deep" aria-hidden="true" />;
}

const groups = [
  {
    title: "Design & Structural Analysis",
    items: [
      { brandIcon: SiAutocad, color: "#E51050", name: "AutoCAD" },
      { tile: { bg: "#0696D7", text: "C3D" }, name: "Civil 3D" },
      { brandIcon: SiAutodeskrevit, color: "#186BFF", name: "Revit" },
      { tile: { bg: "#1F3A5F", text: "ETABS" }, name: "ETABS", logo: "/etabs.png", logoBg: true },
      { tile: { bg: "#2B6CB0", text: "SAP" }, name: "SAP2000", logo: "/sap2000.jpg", logoBg: true },
      { tile: { bg: "#005386", text: "ABQ" }, name: "ABAQUS" },
    ],
  },
  {
    title: "Planning, GIS & Engineering Tools",
    items: [
      { tile: { bg: "#C74634", text: "P6" }, name: "Primavera P6 (Scheduling & Planning)", logo: "/primavera.png" },
      { tile: { bg: "#1E5AA8", text: "HEC" }, name: "HEC-HMS" },
      { tile: { bg: "#2E7D32", text: "GIS" }, name: "GIS ArcMap" },
      { brandIcon: SiPython, color: "#3776AB", name: "Python" },
    ],
  },
  {
    title: "Site Management & Core Skills",
    items: [
      { icon: LuClipboardList, name: "Site tasks, manpower & material coordination" },
      { icon: LuCalculator, name: "Quantity & cost estimation" },
      { icon: LuCompass, name: "Civil engineering principles & practices" },
      { icon: LuUsers, name: "Communication & teamwork skills" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Reveal>
          <SectionHeading
            icon={LuWrench}
            title="Skills & Software"
            kicker="Structural modeling, hydrological & GIS tools, project scheduling, and site management"
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-3">
          {groups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-card p-6 shadow-card sm:p-7">
                <h3 className="mb-5 font-display text-lg font-semibold text-ink">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-3 rounded-lg bg-base px-4 py-3 text-[15px] text-ink transition-colors hover:bg-amber-soft"
                    >
                      <Logo item={item} />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-6 shadow-card sm:flex-row sm:items-center sm:gap-6 sm:p-7">
              <span className="flex items-center gap-2.5 font-display text-lg font-semibold text-ink">
                <LuLanguages size={18} className="text-amber-deep" aria-hidden="true" />
                Languages
              </span>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-ink">
                {profile.languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-6 shadow-card sm:flex-row sm:items-center sm:gap-6 sm:p-7">
              <span className="flex items-center gap-2.5 font-display text-lg font-semibold text-ink">
                <LuSparkles size={18} className="text-amber-deep" aria-hidden="true" />
                Hobbies
              </span>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-slate">
                {profile.hobbies.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
