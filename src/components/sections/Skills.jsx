import React from 'react';
import { BrainCircuit, ChartColumn, Server, Code, Database } from 'lucide-react';

const icons = [BrainCircuit, ChartColumn, Server, Code, Database];

export default function Skills({ techStack, categories }) {
  return (
    <section id="stack" className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-[#182B49]">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-8">Technical skills</h2>
        <div className="surface-card rounded-2xl divide-y divide-slate-200">
          {categories.map((category, i) => {
            const Icon = icons[i] || Code;
            return (
              <div key={category} tabIndex={-1} id={`skills-${category.replace(/[^a-z0-9]+/gi, "-")}`}
                className="grid md:grid-cols-[14rem_1fr] gap-4 p-5 scroll-mt-24 focus:ring-2 focus:ring-blue-500 rounded-lg">
                <h3 className="flex items-center gap-3 font-bold">
                  <Icon aria-hidden="true" className="size-5 text-blue-600" />{category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {techStack.filter(skill => skill.category === category).map(skill => (
                    <li key={skill.name} className="text-sm px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg">{skill.name}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
