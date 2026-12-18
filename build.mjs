// Static site generator. Run with Node.js, no npm install needed.
import { readFileSync as read, writeFileSync as write, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {logo,drawings} from './art.mjs';
import {icon} from './icons.mjs';
import {preview} from './cv.mjs';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const p = JSON.parse(read('profile.json','utf8'));
const base = new URL(p.site).href;
for(const asset of [p.portrait,p.cv,'assets/inter.woff2','assets/newsreader.woff2']){
  if(!statSync('dist/'+asset).size) throw Error('Missing asset '+asset);
}
preview('dist/'+p.cv);
const escape = s => String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const link = url => `href="${escape(url)}" target="_blank" rel="noopener noreferrer"`;
const pair = ([en,zh], format=escape) => `<span class="en" lang="en">${format(en)}</span><span class="zh" lang="zh-Hans">${format(zh)}</span>`;
const copy = t => pair(t, s => escape(s).replace(/\[([^\]]+)\]\((\w+)\)/g, (_,label,key)=>{
  if(!/^https:\/\//.test(p[key]))throw Error('Unknown URL '+key);
  return `<a ${link(p[key])}>${label}</a>`;
}));
const nav = {
  home:['Home','首页'],research:['Research','研究'],projects:['Projects','项目'],
  teaching:['Teaching','教学'],cv:['CV','简历']
};
const title = ['Enze Zhao | Mathematics at CUHK','赵恩泽 | 香港中文大学数学系'];
const description = ['Enze Zhao is a Ph.D. student in mathematics at The Chinese University of Hong Kong. Research interests include inverse problems, numerical PDEs and scientific machine learning.','赵恩泽，香港中文大学数学系博士研究生。研究兴趣包括反问题、偏微分方程数值解、科学机器学习与计算成像。'];
const localLabel=(en,zh)=>`aria-label="${escape(en)}" data-en="${escape(en)}" data-zh="${escape(zh)}"`;
const cvLink = (inner, cls='') => `<a class="${cls}" href="${escape(p.cv)}" data-cv aria-haspopup="dialog">${inner}</a>`;
const social = `<a href="mailto:${escape(p.email)}">${icon('email')}${escape(p.email)}</a>
  <a ${link(p.github)}>${icon('github')}GitHub</a>
  <a ${link(p.linkedin)}>${icon('linkedin')}LinkedIn</a>`;
const interest = (v,i) => `<div class="topic">
      ${drawings[v.graphic]}
      <h3><button type="button" aria-expanded="false" aria-controls="more-${i}" class="topic-toggle">${pair(v.title)}${icon('plus')}</button></h3>
      <p>${pair(v.summary)}</p>
      <p class="extended" id="more-${i}" hidden>${pair(v.detail)}</p>
    </div>`;
function entry(v) {
  return `<article class="entry">
    <div class="when"><div>${pair(v.date)}</div><div>${pair(v.kind)}</div></div>
    <div class="entry-main">
      <h3>${pair(v.title || v.course)}</h3>
      <p class="context">${pair(v.context)}</p>
      <p>${pair(v.summary)}</p>
      ${v.link?`<a class="resource" ${link(v.link)}>${icon(v.link.includes('github.com')?'github':'file')}${pair(v.label)}</a>`:''}
    </div>
  </article>`;
}
const brand=`<a class="brand" href="#home" aria-label="Enze Zhao · 赵恩泽">${logo()}<span>Enze Zhao</span></a>`;
const html=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title[0]}</title>
  <meta name="description" content="${description[0]}">
  <meta name="author" content="${escape(p.name[0])}">
  <meta name="color-scheme" content="light dark">
  <link rel="canonical" href="${base}">
  <link rel="icon" href="assets/mark.svg" type="image/svg+xml">
  <link rel="preload" href="assets/newsreader.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/inter.woff2" as="font" type="font/woff2" crossorigin>
  <meta property="og:title" content="${title[0]}">
  <meta property="og:description" content="${description[0]}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${base}">
  <meta property="og:image" content="${new URL(p.portrait,base).href}">
  <meta property="og:image:alt" content="Enze Zhao at the Golden Gate Bridge">
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:p.name[0],alternateName:p.name[1],url:base,image:new URL(p.portrait,base).href,affiliation:{'@type':'CollegeOrUniversity',name:p.university[0]},jobTitle:p.position[0],sameAs:[p.github,p.linkedin]}).replaceAll('<','\\u003c')}</script>
  <script>
    try {
      if(localStorage.getItem('ez-language')==='zh')document.documentElement.lang='zh-Hans';
      if(localStorage.getItem('ez-theme')==='dark')document.documentElement.dataset.theme='dark';
    } catch {}
  </script>
  <link href="style.css" rel="stylesheet">
  <script src="site.js" defer></script>
  <script src="wave.js" defer></script>
</head>
<body data-title-zh="${title[1]}" data-description-zh="${description[1]}">
<a class="skip" href="#main">${pair(['Skip to content','跳至正文'])}</a>
<header>
  <div class="wrap header-row">
    ${brand}
    <nav id="nav" ${localLabel('Main navigation','主导航')}>
      ${Object.entries(nav).map(([id,label])=>id==='cv'?cvLink(icon('file')+pair(label),'nav-cv'):`<a href="#${id}"${id==='home'?' aria-current="location"':''}>${pair(label)}</a>`).join('\n      ')}
    </nav>
    <div class="options">
      <button id="language" type="button" ${localLabel('切换到中文','Switch to English')}>${icon('translate')}<span class="en" lang="zh-Hans">中文</span><span class="zh" lang="en">EN</span></button>
      <span class="divider" aria-hidden="true"></span>
      <button id="theme" class="round" type="button" ${localLabel('Dark mode','深色模式')} aria-pressed="false">${icon('moon')}${icon('sun')}</button>
      <button id="menu" class="round" type="button" aria-controls="nav" aria-expanded="false" ${localLabel('Navigation menu','导航菜单')}>${icon('menu')}${icon('close')}</button>
    </div>
  </div>
</header>
<main id="main">
  <section class="hero" id="home" aria-labelledby="name">
    <div class="waves" aria-hidden="true"><canvas id="wave"></canvas></div>
    <div class="wrap hero-layout">
      <div class="intro">
        <div class="identity">
          <h1 id="name"><span lang="en">${escape(p.name[0])}</span><span lang="zh-Hans">${escape(p.name[1])}</span></h1>
          <p class="position">${pair(p.position)}</p>
          <a class="uni" ${link(p.department)}>${pair(p.university)}</a>
        </div>
        <div class="bio">${p.intro.map(t=>`<p>${copy(t)}</p>`).join('\n          ')}</div>
        <div class="contact">${social}</div>
      </div>
      <div class="portrait"><img src="${escape(p.portrait)}" width="1280" height="1706" alt="Enze Zhao at the Golden Gate Bridge" data-zh-alt="金门大桥前的赵恩泽" fetchpriority="high"></div>
      <div class="wave-control">
        <span aria-hidden="true"><i>u</i><sub>tt</sub> = <i>c</i>² Δ<i>u</i></span>
        <button type="button" class="round" id="motion" ${localLabel('Pause wave animation','暂停波动动画')}>${icon('pause')}${icon('play')}</button>
      </div>
    </div>
  </section>
  <section id="research" class="block wrap" aria-labelledby="research-title">
    <h2 id="research-title">${pair(['Research interests','研究兴趣'])}</h2>
    <div class="topics">${p.interests.map(interest).join('\n    ')}</div>
    ${p.publications.length?`<h2 class="subhead">${pair(['Publications','论文'])}</h2>${p.publications.map(entry).join('')}`:''}
  </section>
  <section id="projects" class="block wrap" aria-labelledby="projects-title">
    <h2 id="projects-title">${pair(['Selected projects','精选项目'])}</h2>
    ${p.projects.map(entry).join('\n    ')}
  </section>
  <section id="teaching" class="block wrap" aria-labelledby="teaching-title">
    <h2 id="teaching-title">${pair(nav.teaching)}</h2>
    ${p.teaching.map(entry).join('\n    ')}
  </section>
</main>
<footer><div class="wrap foot">
  <span>© 2026 Enze Zhao</span>
  <div class="foot-actions">${cvLink(icon('file')+pair(['View CV','查看简历']))}
  <a class="return" href="#home">${pair(['Back to top','回到顶部'])}</a></div>
</div></footer>
<dialog id="cv" aria-labelledby="cv-title">
  <div class="cv-header">
    <h2 id="cv-title">${pair(['Curriculum vitae','个人简历'])}</h2>
    <div class="cv-actions">
      <button class="zoom" type="button" aria-pressed="false" id="zoom" ${localLabel('Zoom CV','放大简历')}>${icon('zoom')}</button>
      <a href="${escape(p.cv)}" target="_blank" rel="noopener">${pair(['Open PDF','打开 PDF'])}</a>
      <a href="${escape(p.cv)}" download="Enze-Zhao-CV.pdf">${icon('download')}${pair(['Download','下载'])}</a>
      <button type="button" id="dismiss" class="round" ${localLabel('Close CV','关闭简历')} autofocus>${icon('close')}</button>
    </div>
  </div>
  <div id="cv-pages" tabindex="0" role="region" ${localLabel('CV preview','简历预览')}></div>
  <div class="cv-fallback"><p>${pair(['Enze Zhao · Curriculum vitae (PDF)','赵恩泽 · 个人简历（PDF）'])}</p><a href="${escape(p.cv)}" target="_blank" rel="noopener">${pair(['View original PDF','查看原版 PDF'])}</a></div>
</dialog>
</body>
</html>`;
write('dist/index.html',html);
write('dist/assets/mark.svg',logo('#14857d'));
write('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}</loc></url></urlset>`);
write('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${base}sitemap.xml\n`);
console.log('Generated index.html, mark.svg, robots.txt and sitemap.xml');
