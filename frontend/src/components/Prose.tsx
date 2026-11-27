/** Renders plain text from the API as paragraphs (blank line = new paragraph). */
export default function Prose({ text }: { text: string }) {
  const paragraphs = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <div className="max-w-[68ch] space-y-4 text-mist/90">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}
