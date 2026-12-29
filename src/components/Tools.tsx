import React from "react";
import { tools, type Tool } from "../data/tools";

/* --------------------------------------------------------------------------
   The tools I use, in one colour at one size, drifting slowly sideways.
   CSS-only (a single compositor transform), paused on hover, and static
   for visitors who turn motion off.
   -------------------------------------------------------------------------- */

const Item: React.FC<{ tool: Tool }> = ({ tool }) => (
  <li className="flex items-center gap-2.5 shrink-0 text-muted">
    {tool.path && (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d={tool.path} />
      </svg>
    )}
    <span className="t-small whitespace-nowrap">{tool.name}</span>
  </li>
);

const Tools: React.FC = () => (
  <div className="mt-12 md:mt-16 short:mt-8 border-y border-[var(--line)]">
    <div className="shell flex items-center gap-8 h-16 md:h-20">
      <p className="t-meta shrink-0 hidden sm:block">Tools I use</p>
      <div className="tools-marquee flex-1 min-w-0 overflow-hidden" aria-label="Tools I use">
        <div className="tools-track flex w-max">
          {/* Two copies so the loop is seamless; the second is decorative */}
          <ul className="flex items-center gap-10 pr-10">
            {tools.map((t) => (
              <Item key={t.name} tool={t} />
            ))}
          </ul>
          <ul className="flex items-center gap-10 pr-10" aria-hidden="true">
            {tools.map((t) => (
              <Item key={t.name} tool={t} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
);

export default Tools;
