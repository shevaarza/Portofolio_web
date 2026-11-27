export default function PageIntro({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
      {children && <p className="mt-5 text-lg text-slate">{children}</p>}
    </div>
  );
}
