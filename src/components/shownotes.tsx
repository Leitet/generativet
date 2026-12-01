import sanitizeHtml from "sanitize-html";
import { toShownotesHtml } from "@/lib/text";

const options: sanitizeHtml.IOptions = {
  allowedTags: ["p", "br", "a", "ul", "ol", "li", "strong", "b", "em", "i", "blockquote", "h2", "h3", "h4", "hr"],
  allowedAttributes: {
    a: ["href", "rel", "target"],
  },
  allowedSchemes: ["http", "https", "mailto"],
  transformTags: {
    a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer", target: "_blank" }, true),
  },
};

export function Shownotes({ html }: { html: string }) {
  const clean = sanitizeHtml(toShownotesHtml(html), options);
  if (!clean.trim()) return null;
  return <div className="shownotes" dangerouslySetInnerHTML={{ __html: clean }} />;
}
