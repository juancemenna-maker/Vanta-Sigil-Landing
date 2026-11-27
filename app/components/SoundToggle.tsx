"use client";

import { useRef, useState } from "react";

// MOCK sound layer: a generated low drone (Web Audio) stands in for a real
// ambient track / DJ set until audio assets exist. Off by default, never autoplays.
export default function SoundToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const start = () => {
    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 380;
    filter.Q.value = 6;

    [43.65, 43.9, 65.4, 87.3].forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 ? "sawtooth" : "sine";
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = i % 2 ? 0.05 : 0.2;
      osc.connect(g).connect(filter);
      osc.start();
    });

    // slow filter movement
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.05;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain).connect(filter.frequency);
    lfo.start();

    // 120bpm-ish muted pulse
    const pulse = ctx.createOscillator();
    pulse.frequency.value = 2;
    const pulseDepth = ctx.createGain();
    pulseDepth.gain.value = 0.12;
    pulse.connect(pulseDepth).connect(master.gain);
    pulse.start();

    filter.connect(master).connect(ctx.destination);
    master.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 2.5);
    ctxRef.current = ctx;
    gainRef.current = master;
  };

  const toggle = async () => {
    if (!on) {
      if (!ctxRef.current) start();
      else {
        await ctxRef.current.resume();
        gainRef.current?.gain.linearRampToValueAtTime(0.35, ctxRef.current.currentTime + 1.5);
      }
      setOn(true);
    } else {
      const ctx = ctxRef.current;
      if (ctx && gainRef.current) {
        gainRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
        setTimeout(() => ctx.suspend(), 900);
      }
      setOn(false);
    }
  };

  return (
    <button onClick={toggle} className="t-label flex items-center gap-2" aria-pressed={on} aria-label="Sonido ambiente">
      <span className="flex h-[10px] items-end gap-[2px]" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-[2px] bg-bone"
            style={{
              height: on ? undefined : "2px",
              animation: on ? `vs-eq 1.${i + 1}s ${i * 0.15}s ease-in-out infinite alternate` : "none",
            }}
          />
        ))}
      </span>
      <span className="hidden sm:inline">Sound {on ? "on" : "off"}</span>
      <style>{`@keyframes vs-eq { from { height: 2px } to { height: 10px } }`}</style>
    </button>
  );
}
