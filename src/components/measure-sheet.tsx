"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { measuresFor, type Cut } from "@/lib/products";
import { wa } from "@/lib/brand";
import { Figure } from "./figure";
import { Sheet } from "./sheet";
import { Tape } from "./tape";

export function MeasureSheet({ open, onClose, cut, onSave }: { open: boolean; onClose: () => void; cut: Cut; onSave: (v: Record<string, number>) => void }) {
  const list = measuresFor[cut];
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(0);
  const [values, setValues] = useState<Record<string, number>>(() => Object.fromEntries(list.map((m) => [m.id, m.start])));
  const m = list[step];
  const last = step === list.length - 1;
  const next = () => {
    setDone(Math.max(done, step + 1));
    if (last) { onSave(values); setStep(0); } else setStep(step + 1);
  };
  return (
    <Sheet open={open} onClose={onClose} title="Your measurements" kind="wide">
      <div className="grid flex-1 overflow-y-auto md:grid-cols-[1fr_1.25fr] md:overflow-hidden">
        <div className="grid place-items-center bg-petal/45 p-4 md:p-8">
          <Figure active={m.id} trousers={cut === "suit" || cut === "bottom"} sleeves={cut !== "waistcoat"} className="h-52 md:h-auto md:max-h-[68dvh] md:w-full" />
        </div>
        <div className="flex flex-col p-5 sm:p-8 md:overflow-y-auto">
          <ol className="flex flex-wrap gap-x-1 gap-y-1">
            {list.map((x, i) => (
              <li key={x.id}><button onClick={() => setStep(i)} aria-current={i === step ? "step" : undefined}
                className={`flex min-h-10 items-center gap-1.5 px-3 text-[0.95rem] ${i === step ? "bg-ink text-white" : "hover:bg-line"}`}>{i < done && <Check size={14} />}{x.name}</button></li>
            ))}
          </ol>
          <div className="my-auto py-6">
            <h3 className="text-3xl sm:text-4xl">{m.name}: <span className="tabular-nums">{values[m.id]} in</span></h3>
            <p className="mt-2 mb-6 min-h-12 max-w-md text-smoke">{m.how}</p>
            <Tape label={m.name} value={values[m.id]} min={m.min} max={m.max} onChange={(v) => setValues({ ...values, [m.id]: v })} />
            <p className="mt-3 text-[0.95rem] text-smoke">Drag the tape, or tap for half an inch. That is {Math.round(values[m.id] * 2.54)} cm.</p>
          </div>
          <div className="flex gap-3">
            {step > 0 && <button className="btn btn-line" onClick={() => setStep(step - 1)}>Back</button>}
            <button className="btn btn-ink flex-1" onClick={next}>{last ? "Save measurements" : `Next: ${list[step + 1].name.toLowerCase()}`}</button>
          </div>
          <p className="mt-4 text-[0.95rem] text-smoke">Not sure? <a className="link text-ink" href={wa("Hello, I need help taking my measurements.")} target="_blank" rel="noreferrer">Ask the tailor on WhatsApp</a></p>
        </div>
      </div>
    </Sheet>
  );
}
