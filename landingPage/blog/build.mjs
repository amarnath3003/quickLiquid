import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import MarkdownIt from 'markdown-it';

const origin = 'https://quickliquid.vercel.app';
const editorialCover = '/blog-art/featured-navbar.webp';
const markdown = new MarkdownIt();
const escape = markdown.utils.escapeHtml;
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const require = createRequire(import.meta.url);
const fonts = {
  'outfit.woff2': '@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2',
  'fraunces.woff2': '@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2',
  'fraunces-italic.woff2': '@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2',
};
const groups = [
  { id: 'tutorials', label: 'Tutorials', filter: 'Tutorials', featured: 'spring-tab-indicator' },
  { id: 'browser', label: 'Browser and accessibility', filter: 'Browser support', featured: 'liquid-glass-browser-support' },
  { id: 'optics', label: 'Optics and performance', filter: 'Optics & performance', featured: 'svg-displacement-liquid-glass' },
];
const exampleFiles = ['Navbar.tsx', 'navbar.css'];
const readExample = (file) => read(`../../examples/react-navbar/src/${file}`);

function layout({ title, description, path, article, body, script }) {
  const canonical = origin + path;
  const image = `${origin}${article?.cover ?? editorialCover}`;
  const articleData = article && JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    mainEntityOfPage: canonical,
    image,
    author: { '@type': 'Organization', name: 'QuickLiquid', url: origin },
  }).replaceAll('<', '\\u003c');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)} | QuickLiquid</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${canonical}">
  <link rel="describedby" href="/llms.txt" type="text/plain">
  ${article ? `<link rel="alternate" href="${path}index.md" type="text/markdown">` : ''}
  <link rel="icon" href="/glass-mark.svg" type="image/svg+xml">
  <meta name="theme-color" content="#f8f9fc">
  <script>${read('../src/blog/theme.js')}</script>
  <link rel="preload" href="/blog/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/blog.css">
  <meta property="og:title" content="${escape(title)} | QuickLiquid">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:type" content="${article ? 'article' : 'website'}">
  <meta property="og:image" content="${image}">
  ${articleData ? `<script type="application/ld+json">${articleData}</script>` : ''}
</head>
<body>
  <a class="blog-skip" href="#main">Skip to content</a>
  <header class="blog-header">
    <div class="blog-header-inner blog-width">
      <div class="blog-lockup">
        <a class="blog-brand" href="/"><img src="/glass-mark.svg" width="27" height="27" alt="">QuickLiquid</a>
        <a class="blog-section-link" href="/blog/"${article ? '' : ' aria-current="page"'}>Blog</a>
      </div>
      <nav aria-label="Main navigation">
        <a href="/docs/">Docs</a>
        <a href="/playground/">Playground</a>
      </nav>
      <div class="blog-theme" role="group" aria-label="Color theme" data-blog-theme-switch hidden>
        <button type="button" data-theme-choice="light" aria-pressed="false">Light</button>
        <button type="button" data-theme-choice="dark" aria-pressed="false">Dark</button>
      </div>
    </div>
  </header>
  ${body}
  <footer class="blog-footer blog-width">
    <a class="blog-brand" href="/"><img src="/glass-mark.svg" width="23" height="23" alt="">QuickLiquid</a>
    <nav aria-label="Footer navigation"><a href="/docs/">Docs</a><a href="https://github.com/amarnath3003/quickLiquid">GitHub</a><a href="https://www.npmjs.com/package/quick-liquid">npm</a></nav>
  </footer>
  <script type="module" src="${script}"></script>
</body>
</html>`;
}

const articlePath = (article) => `/blog/${article.slug}/`;

function articleCard(article, cover, heading = 'h3') {
  return `<a class="blog-card${cover ? ' blog-card--illustrated' : ''}" href="${articlePath(article)}">
    ${cover ? `<img src="${cover}" alt="" width="700" height="320" loading="lazy" decoding="async">` : ''}
    <div class="blog-card-copy">
      <${heading}>${escape(article.title)}</${heading}>
      <p>${escape(article.description)}</p>
      <span class="blog-card-arrow" aria-hidden="true">→</span>
    </div>
  </a>`;
}

function blogIndex(articles, script) {
  const [featured] = articles;
  return layout({
    title: 'Liquid Glass Blog',
    description: 'Practical QuickLiquid tutorials, browser guidance, and engineering notes on real refraction and spring motion.',
    path: '/blog/',
    script,
    body: `<main id="main" class="blog-index blog-width">
      <div class="blog-masthead">
        <h1>The QuickLiquid <em>Journal</em></h1>
        <p>Tutorials and engineering notes for building Liquid Glass interfaces on the web.</p>
      </div>
      <section class="blog-featured" aria-labelledby="featured-title">
        <div class="blog-featured-copy">
          <p class="blog-kicker">Featured tutorial</p>
          <h2 id="featured-title">${escape(featured.title)}</h2>
          <p>${escape(featured.description)}</p>
          <a class="blog-featured-link" href="${articlePath(featured)}">Read the tutorial <span aria-hidden="true">→</span></a>
        </div>
        <img class="blog-featured-art" src="${editorialCover}" width="1400" height="934" alt="" fetchpriority="high">
      </section>
      <section class="blog-library" id="blog-library" aria-labelledby="blog-library-title">
        <div class="blog-library-header">
          <h2 id="blog-library-title">Browse articles</h2>
          <div class="blog-filters" role="group" aria-label="Filter by topic" data-blog-filters hidden>
            <button type="button" data-topic-choice="all" aria-pressed="true" aria-controls="blog-library">All topics</button>
            ${groups.map((group) => `<button type="button" data-topic-choice="${group.id}" aria-pressed="false" aria-controls="blog-library">${escape(group.filter)}</button>`).join('')}
          </div>
        </div>
        ${groups.map((group) => {
          const entries = articles.filter((article) => article.group === group.label);
          const lead = entries.find((article) => article.slug === group.featured) ?? entries[0];
          if (!lead) return '';
          return `<section class="blog-group" data-topic="${group.id}" aria-labelledby="group-${group.id}">
            <div class="blog-group-header"><h3 id="group-${group.id}">${escape(group.label)}</h3><span>${entries.length} articles</span></div>
            <div class="blog-group-layout">
              ${articleCard(lead, `/blog-art/${group.id}.webp`, 'h4')}
              <ul class="blog-cards">${entries.filter((article) => article !== lead).map((article) => `<li>${articleCard(article, undefined, 'h4')}</li>`).join('')}</ul>
            </div>
          </section>`;
        }).join('')}
      </section>
    </main>`,
  });
}

function renderArticle(content) {
  const environment = {};
  const tokens = markdown.parse(content, environment);
  const headings = [];
  for (const [index, token] of tokens.entries()) {
    if (token.type !== 'heading_open' || token.tag !== 'h2') continue;
    const title = tokens[index + 1].content.replaceAll('`', '');
    const base = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const id = base && !headings.some((heading) => heading.id === base) ? base : `section-${headings.length + 1}`;
    token.attrSet('id', id);
    headings.push({ id, title });
  }
  return { html: markdown.renderer.render(tokens, markdown.options, environment), headings };
}

function blogArticle(article, articles, script) {
  const related = articles.filter((other) => other.group === article.group && other !== article).slice(0, 3);
  const featured = article === articles[0];
  const group = groups.find(({ label }) => label === article.group);
  const { html, headings } = renderArticle(article.content);

  return layout({
    ...article,
    article: { cover: featured ? editorialCover : `/blog-art/${group.id}.webp` },
    script,
    path: articlePath(article),
    body: `<main id="main" class="blog-reading blog-width">
      <article>
        <header class="blog-article-header">
          <a href="/blog/" class="blog-back"><span aria-hidden="true">←</span> All articles</a>
          <a href="/blog/#group-${group.id}" class="blog-kicker blog-article-topic">${escape(article.group)}</a>
          <h1>${escape(article.title)}</h1>
          <p>${escape(article.description)}</p>
        </header>
        <div class="blog-article-layout">
          ${headings.length ? `<nav class="blog-contents" aria-label="On this page">
            <p>On this page</p>
            <ul>${headings.map(({ id, title }) => `<li><a href="#${id}">${escape(title)}</a></li>`).join('')}</ul>
          </nav>` : ''}
          <div class="blog-article-body">
            ${featured ? `<figure class="blog-demo"><div data-navbar-demo><div class="blog-demo-stage">
              <nav aria-label="Example navigation"><a href="/#components">Components</a><a href="/playground/">Playground</a><a href="/docs/">Docs</a></nav>
            </div></div><figcaption>Live React navbar over the playground coast image.</figcaption></figure>` : ''}
            <div class="blog-prose">${html}</div>
          </div>
        </div>
      </article>
      <aside class="blog-related" aria-labelledby="related-heading">
        <h2 id="related-heading">Related articles</h2>
        <ul class="blog-cards">${related.map((other) => `<li>${articleCard(other)}</li>`).join('')}</ul>
      </aside>
    </main>`,
  });
}

function blogRoutes(script) {
  const articles = JSON.parse(read('articles.json')).map((article) => ({
    ...article,
    content: read(`articles/${article.slug}.md`)
      .replace('{{navbar-tsx}}', () => readExample('Navbar.tsx').trim())
      .replace('{{navbar-css}}', () => readExample('navbar.css').trim()),
  }));
  const pages = new Map([
    ['/blog/', blogIndex(articles, script)],
    ...articles.map((article) => [articlePath(article), blogArticle(article, articles, script)]),
  ]);
  const paths = ['/', '/docs/', '/playground/', ...pages.keys()];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}
</urlset>\n`;

  return new Map([
    ...pages,
    ...articles.map((article) => [`${articlePath(article)}index.md`, `# ${article.title}\n\n${article.content}`]),
    ['/sitemap.xml', sitemap],
    ...exampleFiles.map((file) => [`/blog/examples/react-navbar/${file}`, readExample(file)]),
    ...Object.entries(fonts).map(([file, source]) => [`/blog/fonts/${file}`, readFileSync(require.resolve(source))]),
  ]);
}

export function quickLiquidBlog() {
  return {
    name: 'quickliquid-blog',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const path = request.url?.split('?')[0];
        if (path !== '/sitemap.xml' && path !== '/blog' && !path?.startsWith('/blog/')) return next();
        try {
          const routes = blogRoutes('/src/blog/client.tsx');
          const route = routes.has(path) ? path : `${path}/`;
          const content = routes.get(route);
          if (content === undefined) return next();
          if (route.endsWith('/')) {
            response.setHeader('Content-Type', 'text/html; charset=utf-8');
            return response.end(await server.transformIndexHtml(route, content));
          }
          const types = { xml: 'application/xml', woff2: 'font/woff2', md: 'text/markdown; charset=utf-8' };
          response.setHeader('Content-Type', types[route.split('.').pop()] ?? 'text/plain; charset=utf-8');
          response.end(content);
        } catch (error) {
          next(error);
        }
      });
    },
    generateBundle(_, bundle) {
      const client = Object.values(bundle).find((entry) => entry.type === 'chunk' && entry.isEntry && entry.name === 'blog');
      if (!client) this.error('Missing the QuickLiquid blog client entry.');
      for (const [route, source] of blogRoutes(`/${client.fileName}`)) {
        const fileName = route.slice(1) + (route.endsWith('/') ? 'index.html' : '');
        this.emitFile({ type: 'asset', fileName, source });
      }
    },
  };
}
