import type { Project } from "../../data/resume";

export function ProjectVisual({ type }: { type: Project["visual"] }) {
  if (type === "healthcare") {
    return (
      <div className="w-full h-full flex items-center justify-center gap-3 font-mono text-[10px] text-[var(--color-dim)]">
        {["patients", "appointments", "doctors"].map((t, i) => (
          <div key={t} className="flex items-center gap-3">
            <div
              className="rounded-md border border-[var(--color-line)] px-3 py-2 bg-[color-mix(in_srgb,var(--color-surface)_70%,transparent)]"
              style={{ opacity: 1 - Math.abs(i - 1) * 0.12 }}
            >
              {t}
            </div>
            {i < 2 && <div className="w-6 h-px bg-[var(--color-cyan)]/40" />}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center font-mono text-[11px] text-[var(--color-green)]">
      <div className="text-left">
        <p className="text-[var(--color-dim)]">POST /api/orders/checkout</p>
        <p className="mt-1">&gt; inventory locked</p>
        <p className="text-[var(--color-muted)]">&gt; 201 Created_</p>
      </div>
    </div>
  );
}
