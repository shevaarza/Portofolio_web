export default function StateMessage({
  title,
  children,
  tone = "neutral",
}: {
  title: string;
  children?: React.ReactNode;
  tone?: "neutral" | "error";
}) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-xl border p-6 ${tone === "error" ? "border-red-400/40 bg-red-400/5" : "border-line bg-panel"}`}
    >
      <p className="font-display text-lg font-medium">{title}</p>
      {children && <div className="mt-2 text-slate">{children}</div>}
    </div>
  );
}
