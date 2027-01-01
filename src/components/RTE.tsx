"use client";
import React from "react";
import dynamic from "next/dynamic";
const RTE = dynamic(() => import("@uiw/react-md-editor").then(m => m.default), {
  ssr: false,
  loading: () => <div className="rounded-xl border border-white/10 bg-zinc-900 p-4 text-sm text-neutral-400">Loading editor…</div>,
});
function renderInline(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={key}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={key} className="rounded bg-white/10 px-1 py-0.5 text-[0.9em]">{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (link) return <a key={key} href={link[2]} target="_blank" rel="noreferrer noopener" className="text-orange-400 underline">{link[1]}</a>;
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}
export function MarkdownPreview({ source = "", className = "" }: { source?: string; className?: string }) {
  const blocks = String(source).split(/\n{2,}/);
  return (
    <div className={`min-w-0 break-words leading-relaxed text-neutral-200 ${className}`}>
      {blocks.map((block, i) => {
        if (block.trim().startsWith("```")) {
          const code = block.replace(/^```[^\n]*\n?/, "").replace(/```\s*$/, "");
          return <pre key={i} className="my-3 overflow-x-auto rounded-xl bg-zinc-900 p-4 text-sm"><code>{code}</code></pre>;
        }
        const heading = block.match(/^(#{1,3})\s+(.*)$/s);
        if (heading) return <p key={i} className="my-3 text-lg font-bold text-white">{renderInline(heading[2], `h${i}`)}</p>;
        return <p key={i} className="my-2 whitespace-pre-wrap">{renderInline(block, `p${i}`)}</p>;
      })}
    </div>
  );
}
export default RTE;
