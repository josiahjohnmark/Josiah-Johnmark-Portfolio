import React from "react";
import { tools, type Tool } from "../data/tools";

/* --------------------------------------------------------------------------
   The tools I use, in their own colours at one size, drifting slowly sideways.
   CSS-only (a single compositor transform), paused on hover, and static
   for visitors who turn motion off.
   -------------------------------------------------------------------------- */

const Item: React.FC<{ tool: Tool }> = ({ tool }) => (
  <li className="flex items-center gap-3 shrink-0">
    <img src={tool.icon} alt="" width={26} height={26} decoding="async" className="w-[26px] h-[26px] object-contain" />
    <span className="t-small font-medium whitespace-nowrap">{tool.name}</span>
  </li>
);

const Tools: React.FC = () => (
  <div className="mt-12 md:mt-16 short:mt-8 border-y border-[var(--line)]">
    <div className="shell flex items-center gap-8 h-[72px] md:h-[88px]">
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
