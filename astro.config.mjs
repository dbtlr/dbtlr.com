import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Shiki theme for article code blocks: ink on near-black inside the plum
// toolbar. Keywords mint, strings and values peach, comments muted italic.
const dbtlrTheme = {
  name: 'dbtlr',
  type: 'dark',
  colors: {
    'editor.background': '#101116',
    'editor.foreground': '#e1e3e9',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: '#a59db5', fontStyle: 'italic' },
    },
    {
      scope: [
        'keyword',
        'keyword.control',
        'keyword.operator.new',
        'keyword.operator.expression',
        'storage.type',
        'storage.modifier',
      ],
      settings: { foreground: '#a7ead6' },
    },
    {
      scope: [
        'string',
        'constant.numeric',
        'constant.language',
        'constant.character',
        'support.constant',
      ],
      settings: { foreground: '#ffb593' },
    },
    {
      // Bare shell arguments read as plain text; only quoted strings are peach.
      scope: ['string.unquoted.argument.shell', 'constant.other.option'],
      settings: { foreground: '#e1e3e9' },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'entity.name.tag.yaml',
        'entity.name.command.shell',
      ],
      settings: { foreground: '#fff6e9' },
    },
  ],
};

const LANG_LABELS = {
  ts: 'TypeScript',
  typescript: 'TypeScript',
  js: 'JavaScript',
  javascript: 'JavaScript',
  json: 'JSON',
  yaml: 'YAML',
  yml: 'YAML',
  rust: 'Rust',
  rs: 'Rust',
  sh: 'Shell',
  bash: 'Shell',
  shell: 'Shell',
  zsh: 'Shell',
  console: 'Shell',
  // Plain text blocks show no language label.
  text: '',
  plaintext: '',
  txt: '',
};

// Short shell examples wrap at spaces on phones instead of scrolling sideways.
const WRAPPED_LANGS = new Set(['sh', 'bash', 'shell', 'zsh', 'console']);

// Wraps every fenced code block in the article chrome:
// <figure class="code"><div class="code-bar">file · lang · Copy</div><pre>…</pre></figure>
// The filename comes from the fence meta: ```ts title="retry.ts"
// src/scripts/copy.js drives the Copy button.
function codeChrome() {
  return {
    name: 'dbtlr-code-chrome',
    root(root) {
      const meta = this.options.meta?.__raw ?? '';
      const title = meta.match(/title="([^"]*)"/)?.[1];
      const lang = this.options.lang ?? '';
      const label = LANG_LABELS[lang] ?? lang;

      const text = (value) => ({ type: 'text', value });
      const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });

      const bar = el('div', { className: ['code-bar'] }, [
        ...(title ? [el('span', { className: ['code-file'] }, [text(title)])] : []),
        ...(label ? [el('span', { className: ['code-lang'] }, [text(label)])] : []),
        el('button', { className: ['code-copy'], type: 'button', ariaLive: 'polite' }, [text('Copy')]),
      ]);

      const figure = { className: ['code'], ...(WRAPPED_LANGS.has(lang) ? { dataWrap: '' } : {}) };
      root.children = [el('figure', figure, [bar, ...root.children])];
    },
  };
}

export default defineConfig({
  site: 'https://dbtlr.com',
  redirects: { '/projects/artifacts/': '/projects/muninn/' },
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      theme: dbtlrTheme,
      transformers: [codeChrome()],
    },
  },
});
