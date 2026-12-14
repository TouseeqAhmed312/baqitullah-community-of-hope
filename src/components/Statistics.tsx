import { useEffect, useRef, useState } from "react";

type Stat = { label: string; value: number; suffix?: string };

// DEMO DATA: sample statistics for layout purposes only.
// These are NOT verified foundation achievements — replace with real figures.
export const stats: Stat[] = [
  { label: "Children Supported", value: 1200, suffix: "+" },
  { label: "Students Enrolled", value: 850, suffix: "+" },
  { label: "Sponsorship Programs", value: 45, suffix: "" },
  { label: "Welfare Projects", value: 30, suffix: "+" },
];

function useCountUp(target: number, start: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return value;
}

function StatItem({ stat, start }: { stat: Stat; start: boolean }) {
  const value = useCountUp(stat.value, start);
  return (
    <div className="text-center">
      <p className="font-heading text-4xl font-bold text-gold sm:text-5xl">
        {value.toLocaleString()}
        {stat.suffix}
      </p>
      <p className="mt-2 text-base font-semibold text-white/90">{stat.label}</p>
    </div>
  );
}

export default function Statistics() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStart(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="bg-primary py-16" ref={ref}>
      <div className="container-site">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-gold">
          Sample Impact Statistics (Demo Data)
        </p>
        <h2 className="mt-3 text-center text-3xl font-bold text-white sm:text-4xl">
          Working Towards Lasting Impact
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((s) => (
            <StatItem key={s.label} stat={s} start={start} />
          ))}
        </div>
      </div>
    </section>
  );
}
