import React from 'react';

// Minimal, safe Markdown renderer for assistant replies (no raw HTML is ever injected).
// Supports: ### headings, **bold**, "- " bullets, "1. " numbered items, "---" rules and bare https links.
const renderInline = (text, keyPrefix) => {
  const parts = [];
  const regex = /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g;
  let last = 0;
  let m;
  let i = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const token = m[0];
    if (token.startsWith('**')) {
      parts.push(<strong key={`${keyPrefix}-b${i}`}>{token.slice(2, -2)}</strong>);
    } else {
      parts.push(
        <a key={`${keyPrefix}-a${i}`} href={token} target="_blank" rel="noopener noreferrer" className="underline text-primary-800 break-all">
          {token}
        </a>
      );
    }
    last = m.index + token.length;
    i += 1;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
};

export const SimpleMarkdown = ({ text = '' }) => {
  const lines = String(text).split('\n');
  const blocks = [];
  let list = null;

  const flush = () => {
    if (list) {
      const Tag = list.ordered ? 'ol' : 'ul';
      blocks.push(
        <Tag key={`l${blocks.length}`} className={`${list.ordered ? 'list-decimal' : 'list-disc'} pl-5 space-y-0.5`}>
          {list.items.map((it, j) => (
            <li key={j}>
              {renderInline(it.text, `li${blocks.length}-${j}`)}
              {it.children.length > 0 && (
                <ul className="list-disc pl-5 space-y-0.5">
                  {it.children.map((c, k) => (
                    <li key={k}>{renderInline(c, `li${blocks.length}-${j}-${k}`)}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </Tag>
      );
      list = null;
    }
  };

  lines.forEach((raw, idx) => {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    const numbered = line.match(/^\s*\d+\.\s+(.*)$/);
    const indented = /^\s{2,}/.test(line);
    if (bullet && indented && list && list.items.length > 0) {
      list.items[list.items.length - 1].children.push(bullet[1]);
      return;
    }
    if (bullet || numbered) {
      const ordered = Boolean(numbered);
      if (!list || list.ordered !== ordered) {
        flush();
        list = { ordered, items: [] };
      }
      list.items.push({ text: (bullet || numbered)[1], children: [] });
      return;
    }
    flush();
    if (/^---+$/.test(line.trim())) {
      blocks.push(<hr key={`h${idx}`} className="my-2 border-slate-200" />);
    } else if (/^#{1,4}\s+/.test(line)) {
      blocks.push(
        <p key={`t${idx}`} className="font-bold text-slate-900">
          {renderInline(line.replace(/^#{1,4}\s+/, ''), `t${idx}`)}
        </p>
      );
    } else if (line.trim() === '') {
      blocks.push(<div key={`s${idx}`} className="h-2" />);
    } else {
      blocks.push(<p key={`p${idx}`}>{renderInline(line, `p${idx}`)}</p>);
    }
  });
  flush();
  return <div className="space-y-0.5">{blocks}</div>;
};
