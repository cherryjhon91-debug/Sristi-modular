"use client";
import { useState } from "react";

const options = [
  { mm: 75, core: 9, face: "9 mm pre-laminated board or MDF, covered in fabric, metal or glazed", channel: "CRCA steel, 1.6 mm", trim: "Extruded aluminium" },
  { mm: 60, core: 9, face: "9 mm pre-laminated board or MDF, covered in fabric, metal or glazed", channel: "Aluminium, 1.6 mm", trim: "Extruded aluminium" },
  { mm: 50, core: 44, face: "44 mm slab, faced with laminate or covered in fabric", channel: "Aluminium, 1.6 mm", trim: "Extruded aluminium" },
  { mm: 30, core: 12, face: "12 mm pre-laminated board or MDF, covered in fabric, metal or glazed", channel: "Aluminium, 1.2 mm", trim: "Extruded aluminium" },
];

/** Cross-sections drawn in CSS millimetres, so they appear at roughly true size. */
export default function PanelThickness() {
  const [i, setI] = useState(1);
  const o = options[i];
  const solid = o.core * 2 > o.mm;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      <div>
      <div className="relative grid h-56 lg:h-[24rem] place-items-center overflow-hidden bg-mist">
        <div aria-hidden="true" className="relative h-full transition-[width] duration-700 ease-rail" style={{ width: `${o.mm}mm` }}>
          <div className="absolute inset-0 bg-paper" />
          <div className="absolute inset-y-0 left-0 bg-walnut transition-[width] duration-700 ease-rail" style={{ width: solid ? "50%" : `${o.core}mm` }} />
          <div className="absolute inset-y-0 right-0 bg-walnut transition-[width] duration-700 ease-rail" style={{ width: solid ? "50%" : `${o.core}mm` }} />
          <div className="absolute inset-x-0 top-1/2 h-[10mm] -translate-y-1/2 border-y-[1.6mm] border-slate bg-fog" />
          <div className="absolute inset-y-0 -left-[1.2mm] w-[1.2mm] bg-slate" /><div className="absolute inset-y-0 -right-[1.2mm] w-[1.2mm] bg-slate" />
        </div>
      </div>
      <p className="mt-3 text-[0.95rem]">Cross-section, close to actual size on most screens</p>
      </div>
      <div>
        <div role="group" aria-label="Panel thickness" className="flex gap-2">
          {options.map((x, n) => (
            <button key={x.mm} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-14 flex-1 border-t-[4px] px-2 pt-1 text-lg font-medium transition-colors ${n === i ? "border-ink bg-ink text-white" : "border-ink bg-mist hover:bg-white"}`}>{x.mm} mm</button>
          ))}
        </div>
        <dl aria-live="polite" className="mt-8 grid gap-5">
          {[["Board", o.face], ["Vertical channels", o.channel], ["Top and end trims", o.trim], ["Raceway", "100 mm internal height, CRCA steel"]].map(([k, v]) => (
            <div key={k} className="grid gap-x-6 sm:grid-cols-[11rem_1fr]"><dt className="font-medium">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}
