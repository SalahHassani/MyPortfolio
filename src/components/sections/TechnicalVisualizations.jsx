import React, { useMemo } from 'react';
import { BarChart3, Layers, Trophy, GraduationCap, Award, Globe } from 'lucide-react';
import {
  getSkillCategoryCounts,
  getProjectCategoryCounts,
  getTopTechnologies
} from '../../utils/profileStats';
import { isFeatured } from '../../utils/projectCategories';

export default function TechnicalVisualizations({
  techStack,
  techCategories,
  projects,
  projectFilterCategories,
  onSelectProject,
  onSelectSkillCategory,
  onSelectProjectCategory
}) {
  const skillStats = useMemo(
    () => getSkillCategoryCounts(techStack, techCategories),
    [techStack, techCategories]
  );

  const projectStats = useMemo(
    () => getProjectCategoryCounts(projects, projectFilterCategories),
    [projects, projectFilterCategories]
  );

  const topTech = useMemo(() => getTopTechnologies(projects), [projects]);

  const winner = projects.find(project => project.id === "skyvision");
  const achievements = [
    {
      icon: Trophy,
      label: "1st place · December 2026",
      title: "TU Berlin Machine Learning Hackathon",
      detail: "Our team placed first overall out of 25 teams. SkyVision classified seven cloud types with 93.8% macro F1 on the hidden test set.",
      project: winner
    },
    {
      icon: GraduationCap,
      label: "Full scholarship",
      title: "Stipendium Hungaricum (SHS)",
      detail: "Funded my B.Sc. in Computer Science at Eötvös Loránd University, where I graduated with a GPA of 4.22 out of 5."
    },
    {
      icon: Award,
      label: "Scholarship",
      title: "NTHP Scholarship"
    },
    {
      icon: Globe,
      label: "International exchange",
      title: "Erasmus+ Youth Exchange",
      detail: "I represented Hungary in “Debatable Me”, a youth exchange in Romania."
    }
  ];

  const maxSkillCount = Math.max(1, ...skillStats.map((s) => s.count));
  const maxProjectCount = Math.max(1, ...projectStats.map((p) => p.count));
  const [selected, setSelected] = React.useState(null);
  const points = projectStats.map(({ category, count }, index) => ({
    category, count,
    x: 14 + index * 272 / Math.max(1, projectStats.length - 1),
    y: 121 - 100 * count / maxProjectCount
  }));
  const featuredCount = projects.filter(isFeatured).length;
  const inProgressCount = projects.filter((p) => p.inProgress).length;

  return (
    <section
      id="profile-visualizations"
      aria-label="Skills, projects and achievements"
      className="py-16 bg-[#FFFFFF] border-t border-[#E2E8F0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-[#3867F5] font-mono text-xs font-semibold uppercase tracking-widest mb-2">
              <BarChart3 className="w-4 h-4" />
              <span>Portfolio overview</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182B49] tracking-tight">
              Skills, projects and achievements
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 1. Technologies per Skill Category */}
          <div className="surface-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#182B49]">
                  <BarChart3 className="w-4 h-4 text-[#3867F5]" />
                  <span>Skills by Category</span>
                </div>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#182B49] text-white">
                  {techStack.length} total
                </span>
              </div>

              <div className="space-y-3.5">
                {skillStats.map((stat) => {
                  const widthPct = Math.round((stat.count / maxSkillCount) * 100);
                  return (
                    <button
                      key={stat.category}
                      type="button"
                      onClick={() => onSelectSkillCategory?.(stat.category)}
                      className="w-full text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3867F5] rounded-lg"
                    >
                      <div className="flex items-center justify-between text-xs font-mono mb-1">
                        <span className="font-medium text-[#182B49] group-hover:text-[#3867F5] transition-colors">
                          {stat.category}
                        </span>
                        <span className="font-semibold text-[#182B49]">
                          {stat.count} {stat.count === 1 ? "item" : "items"}
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#3867F5] group-hover:bg-[#2954D8] transition-all duration-300"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#182B49] mb-4">
                  Most used in projects
                </h3>
                <ul className="space-y-3.5">
                  {topTech.map(({ name, count }) => (
                    <li key={name}>
                      <div className="flex items-center justify-between text-xs font-mono mb-1">
                        <span className="font-medium text-[#182B49]">{name}</span>
                        <span className="font-semibold text-[#182B49]">
                          {count} {count === 1 ? "project" : "projects"}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[#F1F5F9] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#F07845]"
                          style={{ width: `${Math.round((count / projects.length) * 100)}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-[11px] font-mono text-[#64748B] mt-5 pt-3 border-t border-[#E2E8F0]">
              Select a category to jump to its skills.
            </p>
          </div>

          {/* 2. Projects Across Categories */}
          <div className="surface-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#182B49]">
                  <Layers className="w-4 h-4 text-[#F07845]" />
                  <span>Projects by Category</span>
                </div>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#3867F5]/10 text-[#3867F5] border border-[#3867F5]/25">
                  {projects.length} projects
                </span>
              </div>

              <svg viewBox="0 0 300 150" className="w-full" aria-hidden="true">
                {[21, 46, 71, 96, 121].map(y => (
                  <line key={y} x1="10" x2="290" y1={y} y2={y} stroke="#e2e8f0" />
                ))}
                <polyline fill="none" stroke="#3867F5" strokeWidth="2.5" strokeLinejoin="round"
                  points={points.map(p => p.x + "," + p.y).join(" ")} />
                {points.map(({category, count, x, y}, i) => (
                  <g key={category} className="cursor-pointer" textAnchor="middle" fontSize="11"
                    onMouseEnter={() => setSelected(category)} onMouseLeave={() => setSelected(null)}
                    onClick={() => onSelectProjectCategory?.(category)}>
                    <rect x={x-11} width="22" height="148" fill="transparent" />
                    <circle cx={x} cy={y} r={selected === category ? 6 : 4}
                      fill={selected === category ? "#F07845" : "#182B49"} stroke="white" />
                    <text x={x} y={y-9} fill="#182B49" fontWeight="bold">{count}</text>
                    <text x={x} y="140" fill="#64748b">{i+1}</text>
                  </g>
                ))}
              </svg>
              <p className="text-xs text-slate-600 my-3">Projects can appear in several categories. Select one to view its projects.</p>
              {points.map(({category, count}, i) => (
                <button key={category} type="button"
                  onClick={() => onSelectProjectCategory?.(category)}
                  onMouseEnter={() => setSelected(category)} onMouseLeave={() => setSelected(null)}
                  onFocus={() => setSelected(category)} onBlur={() => setSelected(null)}
                  className={`w-full flex items-center gap-3 text-left rounded-md py-1.5 px-2 text-xs ${selected === category ? "bg-blue-50 text-blue-700" : "text-[#182B49]"}`}>
                  <span className="font-mono text-slate-500 w-4" aria-hidden="true">{i+1}</span>
                  {category}
                  <strong className="ml-auto font-mono">{count}</strong>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#475569] mt-5 pt-3 border-t border-[#E2E8F0]">
              <span>Featured: <strong className="text-[#182B49]">{featuredCount}</strong></span>
              <span>In Progress: <strong className="text-[#C2410C]">{inProgressCount}</strong></span>
            </div>
          </div>

          <section id="achievements" aria-labelledby="achievement-title"
            className="surface-card rounded-2xl p-6 scroll-mt-24 text-[#182B49]">
            <h3 id="achievement-title" className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider">
              <Trophy aria-hidden="true" className="size-4 text-orange-600" />
              Achievements
              <span className="ml-auto rounded-full bg-blue-50 text-blue-700 px-3 py-1">{achievements.length}</span>
            </h3>
            <ul className="mt-2 divide-y divide-slate-200">
              {achievements.map(({ icon: Icon, label, title, detail, project }) => (
                <li key={title} className="flex gap-3 py-5 last:pb-0">
                  <span className="rounded-lg p-2 self-start bg-blue-50 text-blue-700 shrink-0">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-blue-700">{label}</p>
                    <h4 className="font-bold text-sm mt-1 leading-snug">{title}</h4>
                    {detail && <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{detail}</p>}
                    {project && onSelectProject && (
                      <button type="button" className="mt-2 text-xs font-semibold text-blue-700 hover:underline"
                        onClick={() => onSelectProject(project)}>View SkyVision →</button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
