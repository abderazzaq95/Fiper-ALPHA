"use client";

export function CinematicLoader({
  visible,
  label,
}: {
  visible: boolean;
  label: string;
}) {
  return (
    <div
      className={`cinematic-loader${visible ? " visible" : ""}`}
      aria-live="polite"
      aria-hidden={!visible}
    >
      <span className="cinematic-loader-mark">α</span>
      <span>{label}</span>
      <span className="cinematic-loader-line" />
    </div>
  );
}

