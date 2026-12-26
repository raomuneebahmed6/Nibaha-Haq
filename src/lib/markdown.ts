// Minimal, dependency-free markdown renderer for our own trusted article files.

export interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface RenderedArticle {
  sections: string[]; // HTML, split at each H2 (index 0 = intro before first H2)
  headings: Heading[];
  faqs: { question: string; answer: string }[];
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function inline(text: string): string {
  let out = esc(text);
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, href) => {
    const external = /^https?:\/\//.test(href);
    return `<a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${label}</a>`;
  });
  return out;
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

export function renderMarkdown(md: string): RenderedArticle {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const sections: string[] = [""];
  const headings: Heading[] = [];
  const faqs: { question: string; answer: string }[] = [];
  const used = new Set<string>();
  const push = (html: string) => {
    sections[sections.length - 1] += html + "\n";
  };

  let para: string[] = [];
  let list: { type: "ul" | "ol"; items: string[] } | null = null;
  let quote: string[] = [];
  let table: string[][] = [];
  let inFaq = false;
  let faqQ: string | null = null;
  let faqA: string[] = [];

  const flushFaq = () => {
    if (faqQ) faqs.push({ question: faqQ, answer: faqA.join(" ").trim() });
    faqQ = null;
    faqA = [];
  };
  const flushPara = () => {
    if (para.length) {
      const text = para.join(" ");
      push(`<p>${inline(text)}</p>`);
      if (inFaq && faqQ) faqA.push(text.replace(/\*\*|\*|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
      para = [];
    }
  };
  const flushList = () => {
    if (list) {
      push(`<${list.type}>${list.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${list.type}>`);
      if (inFaq && faqQ) faqA.push(list.items.join("; "));
      list = null;
    }
  };
  const flushQuote = () => {
    if (quote.length) {
      push(`<blockquote>${inline(quote.join(" "))}</blockquote>`);
      quote = [];
    }
  };
  const flushTable = () => {
    if (table.length) {
      const [head, ...body] = table;
      push(
        `<div class="overflow-x-auto"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body
          .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
          .join("")}</tbody></table></div>`,
      );
      table = [];
    }
  };
  const flushAll = () => {
    flushTable();
    flushPara();
    flushList();
    flushQuote();
  };

  for (const line of lines) {
    const h = line.match(/^(##|###)\s+(.*)$/);
    if (h) {
      flushAll();
      const level = h[1].length as 2 | 3;
      const text = h[2].trim();
      let id = slugify(text);
      while (used.has(id)) id += "-2";
      used.add(id);
      if (level === 2) {
        flushFaq();
        inFaq = /^(frequently asked questions|faq|faqs)$/i.test(text);
        sections.push("");
        headings.push({ id, text, level });
      } else if (inFaq) {
        flushFaq();
        faqQ = text;
      } else {
        headings.push({ id, text, level });
      }
      push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      continue;
    }
    if (line.trim().startsWith("|")) {
      flushPara();
      flushList();
      flushQuote();
      if (!/^\s*\|[\s:|-]+\|\s*$/.test(line)) {
        table.push(line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
      }
      continue;
    }
    if (/^\s*$/.test(line)) {
      flushAll();
      continue;
    }
    if (/^---+$/.test(line.trim())) {
      flushAll();
      push("<hr />");
      continue;
    }
    const ul = line.match(/^\s*[-*]\s+(.*)$/);
    const ol = line.match(/^\s*\d+\.\s+(.*)$/);
    if (ul || ol) {
      flushPara();
      flushQuote();
      const type = ul ? "ul" : "ol";
      if (!list || list.type !== type) {
        flushList();
        list = { type, items: [] };
      }
      list.items.push((ul ?? ol)![1]);
      continue;
    }
    if (line.startsWith(">")) {
      flushPara();
      flushList();
      quote.push(line.replace(/^>\s?/, ""));
      continue;
    }
    flushList();
    flushQuote();
    para.push(line.trim());
  }
  flushAll();
  flushFaq();
  return { sections, headings, faqs };
}
