/** Renders "plain {{italic}} plain", setting the {{ }} phrase in serif italics. */
export function Emphasis({ text }: { text: string }) {
  const parts = text.split(/\{\{(.*?)\}\}/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <em key={i} className="serif-accent">
            {part}
          </em>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
