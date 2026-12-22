import React from 'react';

const STATUS_STYLES = {
  "In Progress": {
    light: "bg-[#F07845]/10 text-[#C2410C] border-[#F07845]/30",
    dark: "bg-[#F07845] text-white border-[#F07845]"
  },
  Complete: {
    light: "bg-emerald-50 text-emerald-700 border-emerald-300",
    dark: "bg-emerald-400/15 text-emerald-300 border-emerald-400/40"
  },
  Prototype: {
    light: "bg-amber-50 text-amber-700 border-amber-300",
    dark: "bg-amber-400/15 text-amber-300 border-amber-400/40"
  }
};

const OWNER_STYLES = {
  light: "bg-[#3867F5]/10 text-[#3867F5] border-[#3867F5]/25",
  dark: "bg-white/10 text-white border-white/25"
};

// Shows a project's status (In Progress, Complete, Prototype) and who it belongs to.
export default function ProjectBadges({ project, dark = false }) {
  const tone = dark ? "dark" : "light";
  const status = project.inProgress ? "In Progress" : project.status;
  const base =
    "inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md border";

  return (
    <>
      {status && (
        <span className={`${base} ${STATUS_STYLES[status][tone]}`}>
          {project.inProgress && (
            <span className={`w-1.5 h-1.5 rounded-full ${dark ? "bg-white" : "bg-[#F07845]"}`} />
          )}
          {status}
        </span>
      )}
      {project.owner && (
        <span className={`${base} ${OWNER_STYLES[tone]}`}>{project.owner}</span>
      )}
    </>
  );
}
