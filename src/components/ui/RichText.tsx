import type { Rich } from "@/content/site";

/** Renders a `Rich` run of text, with its `{ b: "…" }` segments in bold. */
export function RichText({ parts }: { parts: Rich }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          part
        ) : (
          <strong key={index} className="font-extrabold">
            {part.b}
          </strong>
        ),
      )}
    </>
  );
}
