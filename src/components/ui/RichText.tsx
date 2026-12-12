import type { Rich } from "@/content/site";

/** Renders a `Rich` run of text: `{ b }` segments in bold, `{ link, href }` segments as links. */
export function RichText({ parts }: { parts: Rich }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          part
        ) : "link" in part ? (
          <a
            key={index}
            href={part.href}
            className="font-extrabold underline decoration-gold-500 decoration-2 underline-offset-4 transition-colors hover:text-brand"
          >
            {part.link}
          </a>
        ) : (
          <strong key={index} className="font-extrabold">
            {part.b}
          </strong>
        ),
      )}
    </>
  );
}
