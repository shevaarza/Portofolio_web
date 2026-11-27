export default function PageIntro({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-2xl">
      <div className="mb-6 flex h-1.5 w-24 overflow-hidden rounded-full" aria-hidden="true">
        <span className="flex-1 bg-powder" /><span className="flex-1 bg-sky" /><span className="flex-1 bg-steel" /><span className="flex-1 bg-deep" />
      </div>
      <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
      {children && <p className="mt-5 text-lg text-muted">{children}</p>}
    </div>
  );
}
