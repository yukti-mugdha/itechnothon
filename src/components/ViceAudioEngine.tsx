"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

interface ViceAudioContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  enableSound: () => void;
  playClickChime: () => void;
}

const ViceAudioContext = createContext<ViceAudioContextValue>({
  soundEnabled: false,
  toggleSound: () => {},
  enableSound: () => {},
  playClickChime: () => {},
});

export function useViceAudio() {
  return useContext(ViceAudioContext);
}

export function ViceAudioProvider({ children }: { children: React.ReactNode }) {
  // Sound is strictly OFF until visitor chooses to enable it
  const [soundEnabled, setSoundEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);
  const chordTimerRef = useRef<number | null>(null);

  const stopEngine = useCallback(() => {
    if (chordTimerRef.current !== null) {
      window.clearInterval(chordTimerRef.current);
      chordTimerRef.current = null;
    }
    if (masterGainRef.current && ctxRef.current) {
      try {
        const now = ctxRef.current.currentTime;
        masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.12);
      } catch {
        // ignore
      }
    }
    for (const node of nodesRef.current) {
      if ("stop" in node && typeof (node as OscillatorNode).stop === "function") {
        try {
          (node as OscillatorNode).stop(ctxRef.current ? ctxRef.current.currentTime + 0.35 : 0);
        } catch {
          // ignore
        }
      }
    }
    nodesRef.current = [];
  }, []);

  const startEngine = useCallback(() => {
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    stopEngine();

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.setTargetAtTime(0.08, ctx.currentTime, 0.6);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(580, ctx.currentTime);
    filter.Q.setValueAtTime(1.5, ctx.currentTime);

    filter.connect(master);
    master.connect(ctx.destination);
    masterGainRef.current = master;

    // Warm Vice-inspired synth pad progression (Am9 -> Fmaj7 -> Dm9 -> Em7)
    const chords = [
      [110.0, 164.81, 220.0, 261.63, 329.63],
      [87.31, 130.81, 174.61, 220.0, 329.63],
      [73.42, 146.83, 174.61, 220.0, 261.63],
      [82.41, 123.47, 164.81, 196.0, 293.66],
    ];

    const oscs: OscillatorNode[] = [];
    const initial = chords[0];
    initial.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? "triangle" : "sawtooth";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime((idx % 2 === 0 ? -1 : 1) * 5.5, ctx.currentTime);

      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(idx === 0 ? 0.34 : 0.14, ctx.currentTime);

      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start();
      oscs.push(osc);
      nodesRef.current.push(osc, voiceGain);
    });
    nodesRef.current.push(filter, master);

    let step = 0;
    chordTimerRef.current = window.setInterval(() => {
      if (!ctxRef.current) return;
      step = (step + 1) % chords.length;
      const targetChord = chords[step];
      const now = ctxRef.current.currentTime;
      oscs.forEach((osc, i) => {
        const f = targetChord[i] ?? targetChord[0];
        osc.frequency.setTargetAtTime(f, now, 0.45);
      });
    }, 4200);
  }, [stopEngine]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        startEngine();
      } else {
        stopEngine();
      }
      return next;
    });
  }, [startEngine, stopEngine]);

  const enableSound = useCallback(() => {
    setSoundEnabled((prev) => {
      if (!prev) {
        startEngine();
      }
      return true;
    });
  }, [startEngine]);

  const playClickChime = useCallback(() => {
    if (!soundEnabled || !ctxRef.current) return;
    try {
      const ctx = ctxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(990, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.13);
    } catch {
      // ignore
    }
  }, [soundEnabled]);

  useEffect(() => {
    return () => {
      stopEngine();
      if (ctxRef.current) {
        void ctxRef.current.close().catch(() => {});
      }
    };
  }, [stopEngine]);

  return (
    <ViceAudioContext.Provider
      value={{ soundEnabled, toggleSound, enableSound, playClickChime }}
    >
      {children}
    </ViceAudioContext.Provider>
  );
}
