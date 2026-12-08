const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const collection = 'research-and-perspectives.html';
const base = 'https://emilreynolds-blip.github.io/Emil-Reynolds-Portfolio/';
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const papers = JSON.parse(fs.readFileSync(path.join(root, 'publications.json'), 'utf8'));
const slugs = new Set();
for (const paper of papers) {
  for (const field of ['slug','title','date','summary','abstract','document']) {
    if (typeof paper[field] !== 'string' || !paper[field].trim()) throw Error(`Missing ${field}`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(paper.slug) || slugs.has(paper.slug)) throw Error('Invalid or duplicate slug');
  slugs.add(paper.slug);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(paper.date) || new Date(paper.date).toISOString().slice(0,10) !== paper.date) throw Error('Invalid date');
  if (!Array.isArray(paper.topics) || !paper.topics.length || !Array.isArray(paper.takeaways) || !paper.takeaways.length) throw Error('Missing topics or takeaways');
  if (path.basename(paper.document) !== paper.document) throw Error('Document name must not contain a directory');
  for (const extension of ['pdf','docx']) {
    if (!fs.existsSync(path.join(root,'documents',`${paper.document}.${extension}`))) throw Error(`Missing ${paper.document}.${extension}`);
  }
}
papers.sort((a,b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
const displayDate = date => new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(`${date}T00:00:00Z`));
const url = (paper, extension) => `documents/${encodeURIComponent(paper.document)}.${extension}`;
const pageName = paper => `paper-${paper.slug}.html`;
const topics = paper => `<div class="paper-topics">${paper.topics.map(topic => `<span>${esc(topic)}</span>`).join('')}</div>`;
const card = (paper, allFormats = false) => `<article class="paper-card" data-paper-topics="${esc(JSON.stringify(paper.topics))}">
<time class="paper-date" datetime="${paper.date}">${displayDate(paper.date)}</time>
${topics(paper)}<h3><a href="${pageName(paper)}">${esc(paper.title)}</a></h3>
<p>${esc(paper.summary)}</p><div class="paper-actions"><a href="${pageName(paper)}">Read White Paper</a><a href="${url(paper,'pdf')}" target="_blank" rel="noopener noreferrer" aria-label="Read ${esc(paper.title)} PDF">PDF</a>${allFormats ? `<a href="${url(paper,'docx')}" download aria-label="Download ${esc(paper.title)} Word document">Word</a>` : ''}</div></article>`;
let home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
home = home.replace(/<a href="papers\.html">Papers<\/a>/, `<a href="${collection}">Research</a>`);
if (!home.includes('href="publications.css?v=20261207"')) home = home.replace('</head>', '<link rel="stylesheet" href="publications.css?v=20261207">\n</head>');
const homeSection = `<!-- Research And Perspectives Start -->
<section class="section publications-section" id="research-perspectives" aria-labelledby="research-perspectives-title"><span id="organizational-work" aria-hidden="true"></span><div class="container">
<div class="section-heading"><div><div class="eyebrow">LATEST WHITE PAPERS</div><h2 id="research-perspectives-title">Research And Perspectives<span class="publications-subtitle">(New Papers)</span></h2></div><p>Original white papers on leadership, organizational development, technology, and innovation. Explore the latest work and the ideas behind it.</p></div>
<div class="paper-grid">${papers.slice(0,3).map(paper => card(paper)).join('\n')}</div>
<div class="publication-footer"><a class="button" href="${collection}">View All Research And Perspectives</a><p>Proprietary white papers. © 2026 Emil S. Reynolds. All rights reserved.</p></div>
</div></section>
<!-- Research And Perspectives End -->`;
if (home.includes('<!-- Research And Perspectives Start -->')) {
  home = home.replace(/<!-- Research And Perspectives Start -->[\s\S]*?<!-- Research And Perspectives End -->/, homeSection);
} else {
  const section = /<section class="section" id="organizational-work"[\s\S]*?<\/section>/;
  if (!section.test(home)) throw Error('Homepage publication section not found');
  home = home.replace(section, homeSection);
}
fs.writeFileSync(path.join(root, 'index.html'), home);
const header = home.match(/<header>[\s\S]*?<\/header>/)[0].replace(/href="#/g, 'href="index.html#');
const footer = `<footer class="container"><a href="index.html">Emil S. Reynolds</a><a href="${collection}">Research And Perspectives (New Papers)</a><a href="papers.html">All White Paper Collections</a><a href="https://www.linkedin.com/in/emil-reynolds" target="_blank" rel="noopener noreferrer">LinkedIn</a></footer>`;
const rights = `<aside class="rights-notice" aria-label="Intellectual property notice"><strong>Proprietary And Copyrighted</strong><p>© 2026 Emil S. Reynolds. All rights reserved. These original white papers are proprietary and protected by copyright. Viewing or downloading does not grant permission to reproduce, distribute, or commercially reuse them. These papers present independent research and practitioner proposals.</p><a href="intellectual-property.html">Intellectual Property And Use</a></aside>`;
const layout = (title, description, filename, content, extraScript = '') => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(description)}"><title>${esc(title)} | Emil S. Reynolds</title><link rel="canonical" href="${base}${filename}"><link rel="stylesheet" href="styles.css?v=20261202bio"><link rel="stylesheet" href="publications.css?v=20261207"></head>
<body class="publications-page"><a class="skip" href="#main">Skip To Content</a>${header}<main id="main">${content}</main>${rights}${footer}<script src="script.js?v=20261201" defer></script>${extraScript}</body></html>\n`;
const allTopics = ['All Topics', ...new Set(papers.flatMap(paper => paper.topics))];
const archiveLinks = `<div class="paper-archives"><div><h2>Explore The Existing Collections</h2><p>Research And Perspectives brings new writing together in one place. The original technology papers, current updates, and organizational development collection remain available.</p></div><div><a href="papers.html#technology">Technology And Experimentation</a><a href="organizational-development.html">Organizational Management, Development And Change</a><a href="papers.html">All White Paper Collections</a></div></div>`;
const collectionContent = `<section class="page-intro container"><a class="back-link" href="index.html#research-perspectives">Return To The Portfolio</a><div class="eyebrow">ORIGINAL RESEARCH / ONGOING PERSPECTIVES</div><h1>Research And Perspectives<span class="publications-subtitle">(New Papers)</span></h1><p class="lead">White papers connecting leadership, organizational development, technology, and practical innovation. Browse the latest writing, explore key ideas, and read each paper in full.</p></section>
<section class="paper-library" aria-labelledby="latest-papers-title"><div class="container"><h2 id="latest-papers-title" style="font-size:30px;margin:0 0 24px">Latest White Papers</h2><div class="paper-filter-bar"><div class="paper-filters" role="group" aria-label="Filter White Papers By Topic" data-paper-filters>${allTopics.map((topic,index) => `<button type="button" data-paper-filter="${esc(topic)}" aria-pressed="${index === 0}">${esc(topic)}</button>`).join('')}</div><p class="paper-count" role="status" aria-live="polite" data-paper-count>${papers.length} White Papers</p></div><div class="paper-grid">${papers.map(paper => card(paper,true)).join('\n')}</div>${archiveLinks}</div></section>`;
fs.writeFileSync(path.join(root, collection), layout('Research And Perspectives (New Papers)','The latest white papers by Emil S. Reynolds on leadership, organizational development, technology, and innovation.',collection,collectionContent,'<script src="publications.js?v=20261207" defer></script>'));
for (const paper of papers) {
  const related = papers.filter(item => item.slug !== paper.slug).slice(0,2);
  const content = `<article><section class="page-intro container"><a class="back-link" href="${collection}">All Research And Perspectives</a><div class="eyebrow">WHITE PAPER</div><h1>${esc(paper.title)}</h1><p class="lead">${esc(paper.summary)}</p><div class="paper-meta"><span>Emil S. Reynolds</span><time datetime="${paper.date}">${displayDate(paper.date)}</time><span>PDF And Word</span></div></section>
<section class="paper-library"><div class="container paper-article-layout"><div class="paper-reading">${topics(paper)}<h2>Abstract</h2><p>${esc(paper.abstract)}</p><h2>Key Takeaways</h2><ul>${paper.takeaways.map(item => `<li>${esc(item)}</li>`).join('')}</ul><p class="paper-notice">This page summarizes the full white paper. The PDF and Word editions contain the complete analysis, proposed framework, and references. Proposed methods are practitioner recommendations rather than claims of validated results or official endorsement.</p><div class="related-links">${related.map(item => `<a href="${pageName(item)}">${esc(item.title)}</a>`).join('')}</div></div><aside class="paper-downloads" aria-labelledby="download-title"><h2 id="download-title">Read The Full Paper</h2><a class="button" href="${url(paper,'pdf')}" target="_blank" rel="noopener noreferrer">Read PDF</a><a class="paper-word" href="${url(paper,'docx')}" download>Download Word</a><p>Proprietary white paper.<br>© 2026 Emil S. Reynolds.<br>All rights reserved.</p><p><a href="${pageName(paper)}">Permanent Link To This Paper</a></p></aside></div></section></article>`;
  fs.writeFileSync(path.join(root,pageName(paper)), layout(paper.title,paper.summary,pageName(paper),content));
}
let archive = fs.readFileSync(path.join(root,'papers.html'),'utf8');
if (!archive.includes('class="wrap new-paper-link"')) {
  archive = archive.replace('<nav class="wrap collection-nav"', `<p class="wrap new-paper-link"><a href="${collection}">Research And Perspectives (New Papers)</a></p><nav class="wrap collection-nav"`);
  archive = archive.replace('</style>', '.new-paper-link{font-size:16px;margin:0 auto 24px}.new-paper-link a{color:#8ec8f4;text-underline-offset:5px}</style>');
}
if (!archive.includes('class="wrap new-paper-link"')) throw Error('Paper collection navigation not found');
fs.writeFileSync(path.join(root,'papers.html'),archive);
console.log(`Updated homepage, collection, and ${papers.length} paper pages. Papers sorted newest first.`);
