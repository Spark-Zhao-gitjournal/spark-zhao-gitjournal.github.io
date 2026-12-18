'use strict';
(() => {
  const root=document.documentElement;
  const get=id=>document.getElementById(id);
  const menu=get('menu'), nav=get('nav'), cv=get('cv'), pages=get('cv-pages');
  const enTitle=document.title, desc=document.querySelector('meta[name="description"]'), enDesc=desc.content;
  const photo=document.querySelector('.portrait img'), altEn=photo.alt;
  const links=Array.from(nav.querySelectorAll('a[href^="#"]'));
  const sections=links.map(a=>document.querySelector(a.hash));

  function save(key,value){try{localStorage.setItem(key,value)}catch{}}
  function translate(){
    const zh=root.lang==='zh-Hans';
    document.title=zh?document.body.dataset.titleZh:enTitle;
    desc.content=zh?document.body.dataset.descriptionZh:enDesc;
    photo.alt=zh?photo.dataset.zhAlt:altEn;
    for(const el of document.querySelectorAll('[data-en]')){
      const label=zh?el.dataset.zh:el.dataset.en;
      el.setAttribute('aria-label',label);
      if(el.tagName==='BUTTON')el.title=label;
    }
    document.dispatchEvent(new Event('languagechange'));
    updateNav();
  }
  get('language').addEventListener('click',()=>{
    const active=document.querySelector('nav a[aria-current]');
    const atTop=scrollY<10;
    const atAnchor=active && Math.abs(document.querySelector(active.hash).getBoundingClientRect().top-document.querySelector('header').offsetHeight)<6;
    root.lang=root.lang==='en'?'zh-Hans':'en';
    save('ez-language',root.lang==='en'?'en':'zh');
    translate();
    if(atAnchor&&!atTop)document.querySelector(active.hash).scrollIntoView({behavior:'instant'});
  });
  const theme=get('theme');
  theme.setAttribute('aria-pressed',String(root.dataset.theme==='dark'));
  theme.addEventListener('click',()=>{
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
    save('ez-theme',root.dataset.theme);
    theme.setAttribute('aria-pressed',String(root.dataset.theme==='dark'));
    document.dispatchEvent(new Event('themechange'));
  });

  function toggleMenu(open){
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
  }
  menu.addEventListener('click',()=>toggleMenu(!nav.classList.contains('open')));
  document.addEventListener('click',e=>{
    if(!menu.contains(e.target)&&!get('language').contains(e.target)&&!theme.contains(e.target))toggleMenu(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
  });
  document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggleMenu(false)});
  document.querySelector('header').addEventListener('keydown',e=>{
    if(e.key==='Tab'&&!e.shiftKey&&e.target===menu&&menu.getAttribute('aria-expanded')==='true'){
      e.preventDefault();links[0].focus();
    }
  });
  matchMedia('(max-width:51rem)').addEventListener('change',()=>toggleMenu(false));
  function updateNav(){
    const pos=document.querySelector('header').offsetHeight+Math.min(155,innerHeight*.23);
    let current=0;
    sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<=pos)current=i});
    if(scrollY>0&&scrollY+innerHeight>=root.scrollHeight-3)current=links.length-1;
    links.forEach((a,i)=>{
      if(i===current){if(!a.hasAttribute('aria-current'))a.setAttribute('aria-current','location')}
      else a.removeAttribute('aria-current');
    });
  }
  let scheduled=false;
  const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{updateNav();scheduled=false})}};
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  addEventListener('pageshow',schedule);
  document.querySelectorAll('.topic-toggle').forEach(button=>{
    button.addEventListener('click',()=>{
      const open=button.getAttribute('aria-expanded')==='true';
      get(button.getAttribute('aria-controls')).hidden=open;
      button.setAttribute('aria-expanded',String(!open));
      schedule();
    });
  });
  const zoom=get('zoom');
  function showCvPages(){
    if(!cv.open||!window.enzeCvPages||pages.childElementCount)return;
    const imgs=window.enzeCvPages.map(({src,width,height},i)=>{
      const img=new Image(width,height);
      img.alt=root.lang==='en'?'Enze Zhao, CV page '+(i+1):'赵恩泽的简历，第 '+(i+1)+' 页';
      img.src=src;
      return img;
    });
    pages.replaceChildren(...imgs);
    zoom.disabled=false;
    pages.scrollTo(0,0);
  }
  function zoomCv(){
    if(zoom.disabled)return;
    const scale=pages.scrollTop/(pages.scrollHeight||1);
    const enlarged=pages.classList.toggle('enlarged');
    zoom.setAttribute('aria-pressed',String(enlarged));
    pages.scrollTo(0,Math.round(pages.scrollHeight*scale));
  }
  zoom.addEventListener('click',zoomCv);
  pages.addEventListener('click',e=>{if(e.target.tagName==='IMG')zoomCv()});
  document.querySelectorAll('[data-cv]').forEach(a=>{
    a.addEventListener('click',event=>{
      if(!cv.showModal||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      cv.showModal();
      zoom.disabled=true;
      if(window.enzeCvPages)showCvPages();
      else if(!get('preview-source')){
        const script=document.createElement('script');
        script.id='preview-source';
        script.src='assets/cv-preview.js';
        script.onload=showCvPages;
        script.onerror=()=>script.remove();
        document.head.append(script);
      }
      document.dispatchEvent(new Event('dialogchange'));
    });
  });
  get('dismiss').addEventListener('click',()=>cv.close());
  cv.addEventListener('click',e=>{
    if(e.target!==cv)return;
    const b=cv.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)cv.close();
  });
  cv.addEventListener('close',()=>{
    pages.replaceChildren();
    pages.classList.remove('enlarged');
    zoom.setAttribute('aria-pressed','false');
    document.dispatchEvent(new Event('dialogchange'));
    if(menu.offsetWidth && !nav.offsetWidth)menu.focus({preventScroll:true});
  });
  translate();
})();
