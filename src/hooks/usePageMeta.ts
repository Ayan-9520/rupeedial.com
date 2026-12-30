import { useEffect } from "react";

type MetaSpec = {
  selector: string;
  attr: "name" | "property";
  key: string;
  content: string;
};

/** Sets page metadata and restores the previous tags on leave, including when the next page is another product. */
export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    const url = `https://rupeedial.com${path.startsWith("/") ? path : `/${path}`}`;
    const previousTitle = document.title;
    document.title = title;

    const setMeta = ({ selector, attr, key, content }: MetaSpec) => {
      let node = document.querySelector(selector);
      const previous = node?.getAttribute("content") ?? null;
      if (!node) {
        node = document.createElement("meta");
        node.setAttribute(attr, key);
        document.head.appendChild(node);
      }
      node.setAttribute("content", content);
      return { selector, previous, created: previous === null };
    };

    const tags = [
      setMeta({ selector: 'meta[name="description"]', attr: "name", key: "description", content: description }),
      setMeta({ selector: 'meta[name="robots"]', attr: "name", key: "robots", content: "index, follow" }),
      setMeta({ selector: 'meta[property="og:title"]', attr: "property", key: "og:title", content: title }),
      setMeta({ selector: 'meta[property="og:description"]', attr: "property", key: "og:description", content: description }),
      setMeta({ selector: 'meta[property="og:url"]', attr: "property", key: "og:url", content: url }),
      setMeta({ selector: 'meta[name="twitter:title"]', attr: "name", key: "twitter:title", content: title }),
      setMeta({ selector: 'meta[name="twitter:description"]', attr: "name", key: "twitter:description", content: description }),
    ];

    let canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical?.getAttribute("href") ?? null;
    const createdCanonical = !canonical;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    return () => {
      document.title = previousTitle;
      if (createdCanonical) canonical?.remove();
      else if (prevCanonical) canonical?.setAttribute("href", prevCanonical);
      tags.forEach(({ selector, previous, created: wasCreated }) => {
        const node = document.querySelector(selector);
        if (wasCreated) node?.remove();
        else if (previous) node?.setAttribute("content", previous);
      });
    };
  }, [title, description, path]);
}
