export default function TechBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.16),transparent_28%),radial-gradient(circle_at_82%_24%,rgba(203,172,249,0.2),transparent_30%),linear-gradient(180deg,rgba(0,3,25,0),rgba(0,3,25,0.86))]" />
      <div className="cyber-grid absolute inset-0 opacity-45" />
      <div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple/10" />
      <div className="absolute -left-24 top-32 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute -right-20 bottom-24 h-96 w-96 rounded-full bg-purple/10 blur-3xl" />
      <div className="scanline absolute inset-x-0 top-0 h-32" />
    </div>
  );
}
