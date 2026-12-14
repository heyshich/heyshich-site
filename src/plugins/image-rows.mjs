// Turns a Markdown paragraph that holds only images (one per line, no blank
// line between them) into a row, so the text files stay simple.
// An image title  ![alt](file.jpg "Caption")  becomes a visible caption.
// Written for Astro's built-in Markdown processor (Sätteri), so nothing extra to install.
const isImg = (n) => n.type === 'element' && n.tagName === 'img';
const isVideo = (n) => n.type === 'raw' && /^\s*<video[\s>]/i.test(n.value) || (n.type === 'raw' && /^\s*<\/video>\s*$/i.test(n.value));
const isBlank = (n) => (n.type === 'text' && !n.value.trim()) || (n.type === 'element' && n.tagName === 'br');

export const imageRows = {
  name: 'image-rows',
  element: {
    filter: ['p'],
    visit(node) {
      const kids = node.children || [];
      if (!kids.some(isImg) || !kids.every((c) => isImg(c) || isVideo(c) || isBlank(c))) return;
      const items = [];
      for (const c of kids) {
        if (isImg(c)) {
          const { title, ...props } = c.properties || {};
          const img = { type: 'element', tagName: 'img', properties: props, children: [] };
          items.push({ type: 'element', tagName: 'figure', properties: {}, children: title
            ? [img, { type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: String(title) }] }]
            : [img] });
        } else if (isVideo(c)) {
          if (/^\s*<video/i.test(c.value)) items.push({ type: 'element', tagName: 'figure', properties: {}, children: [{ type: 'raw', value: c.value + (/<\/video>/i.test(c.value) ? '' : '</video>') }] });
        }
      }
      return { type: 'element', tagName: 'div', properties: { className: ['media-row'], dataCount: String(items.length) }, children: items };
    },
  },
};
