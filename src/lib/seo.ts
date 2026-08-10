import { useEffect } from "react";

export type MetaTag = {
  title?: string;
  charSet?: string;
  name?: string;
  property?: string;
  content?: string;
};

function upsert(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Client-side replacement for TanStack Router's route `head()` option.
 * Keeps every page's title/description/og tags identical to the original app.
 */
export function useHead(meta: MetaTag[]) {
  const key = JSON.stringify(meta);

  useEffect(() => {
    const tags = JSON.parse(key) as MetaTag[];
    for (const tag of tags) {
      if (tag.title !== undefined) {
        document.title = tag.title;
        continue;
      }
      if (tag.content === undefined) continue;
      if (tag.name) upsert("name", tag.name, tag.content);
      else if (tag.property) upsert("property", tag.property, tag.content);
    }
  }, [key]);
}
