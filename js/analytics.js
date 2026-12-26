/**
 * Loads GA4 only when NEXTREP_GA_MEASUREMENT_ID is a real G- ID.
 * Page views + standard referrer reporting. No advertising features enabled here.
 */
(function () {
  var id = window.NEXTREP_GA_MEASUREMENT_ID;
  if (typeof id !== "string") return;
  id = id.trim();
  if (!/^G-[A-Z0-9]+$/i.test(id)) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", id, {
    anonymize_ip: true,
    send_page_view: true
  });

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);
})();
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="testflight.apple.com"]');if(a&&window.gtag){window.gtag("event","testflight_click",{link_url:a.href,page_path:location.pathname});}});

/* NextReps continuity: same logo, menu order, breadcrumbs and footer on every page. */
(function(){
  var MENU=[['Home','/'],['Beginner Gym App','/beginner-gym-app/'],['Guides','/#guides'],['Support','/support/'],['Privacy','/privacy/'],['Join Beta','https://testflight.apple.com/join/G5X8vWtJ']];
  var path=window.location.pathname;
  function navHTML(cls){return '<nav class="'+cls+'" aria-label="Main">'+MENU.map(function(m){var cur=(m[1]===path)?' aria-current="page"':'';return '<a href="'+m[1]+'"'+cur+'>'+m[0]+'</a>';}).join('')+'</nav>';}
  function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn);else fn();}
  ready(function(){
    var style=document.createElement('style');
    style.textContent='.nav a[aria-current="page"]{color:#00e065;border-color:rgba(0,224,101,.45);background:rgba(0,224,101,.12)}.footer-nav{display:flex;flex-wrap:wrap;gap:.4rem 1.1rem;margin:1rem 0}.footer-brand{color:#fff;font-weight:900;font-size:1.25rem;letter-spacing:-.03em}.footer-tag{color:#a7b0aa;margin:.25rem 0 0}';
    document.head.appendChild(style);
    document.querySelectorAll('.site-header').forEach(function(h){
      h.innerHTML='<a class="brand" href="/" aria-label="NextReps home">NextReps</a>'+navHTML('nav');
    });
    if(path!=='/'){
      var copy=document.querySelector('.page-hero-copy,.hero-copy');
      var existing=document.querySelector('.crumbs,.breadcrumbs');
      var label=(document.querySelector('h1')||{}).textContent||document.title;
      label=label.trim().replace(/\s+/g,' '); if(label.length>64)label=label.slice(0,61)+'…';
      var crumbs='<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">›</span> <span aria-current="page">'+label.replace(/</g,'&lt;')+'</span></nav>';
      if(existing){existing.outerHTML=crumbs;}
      else if(copy){copy.insertAdjacentHTML('afterbegin',crumbs);}
    }
    var footers=document.querySelectorAll('footer');
    footers.forEach(function(f,i){
      if(i>0){f.remove();return;}
      f.className='site-footer';
      f.innerHTML='<div class="inner"><p class="footer-brand">NextReps</p><p class="footer-tag">Log it. Lift it. Next rep. A calm gym log for beginners.</p>'+navHTML('footer-nav')+'<p><a href="mailto:support@nextreps.app">support@nextreps.app</a> · <a href="https://www.instagram.com/nextrepss/">Instagram @nextrepss</a></p></div>';
    });
  });
})();
/* Homepage hero: clear TestFlight CTA + app tagline. */
(function(){function go(){
  if(window.location.pathname!=='/')return;
  var tag=document.querySelector('.brand-hero'); if(tag)tag.textContent='Log it. Lift it. Next rep.';
  var btns=document.querySelectorAll('.hero-copy a.button,.hero-copy a.btn');
  if(btns[0]){btns[0].textContent='Join the beta on TestFlight';btns[0].href='https://testflight.apple.com/join/G5X8vWtJ';}
  if(btns[1]){btns[1].textContent='Read the beginner guides';btns[1].href='#guides';btns[1].classList.add('button-ghost');}
} if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
/* Continuity v2: money pages use nav[aria-label=Primary] instead of .site-header. */
(function(){function go(){
  var MENU=[['Home','/'],['Beginner Gym App','/beginner-gym-app/'],['Guides','/#guides'],['Support','/support/'],['Privacy','/privacy/'],['Join Beta','https://testflight.apple.com/join/G5X8vWtJ']];
  var path=window.location.pathname;
  document.querySelectorAll('nav[aria-label="Primary"]').forEach(function(n){
    var wrap=document.createElement('div');wrap.className='site-header';
    wrap.innerHTML='<a class="brand" href="/" aria-label="NextReps home">NextReps</a><nav class="nav" aria-label="Main">'+MENU.map(function(m){return '<a href="'+m[1]+'"'+(m[1]===path?' aria-current="page"':'')+'>'+m[0]+'</a>';}).join('')+'</nav>';
    n.replaceWith(wrap);
  });
} if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
/* No email floating in header/hero; contact details stay in page body and footer. */

/* Cleanup old screens/sections: integrate, do not hide SEO. */(function(){var FOOT='<div><img src="/images/nextreps-logo.webp" alt=""><p>Log it. Lift it. Next Rep.</p></div><div><h3>EXPLORE</h3><a href="/">Home</a><a href="/beginner-gym-app/">Beginner Gym App</a><a href="/#guides">Guides</a><a href="/about/">About</a><a href="https://testflight.apple.com/join/G5X8vWtJ">Join Beta</a></div><div><h3>BEGINNER GUIDES</h3><a href="/first-gym-workout/">Your first gym visit</a><a href="/what-weight-should-i-start-with/">How to choose a starting weight</a><a href="/beginner-full-body/">Build a routine you can repeat</a><a href="/restart-gym-after-break/">When you miss a week</a><a href="/progressive-overload/">How to track your progress</a></div><div><h3>CONNECT</h3><a href="mailto:support@nextreps.app">support@nextreps.app</a><a href="https://www.instagram.com/nextrepss/">Instagram @nextrepss</a><a href="/privacy/">Privacy</a><a href="/support/">Support</a></div>';function go(){try{
/* one related block only */var hasKeep=false;document.querySelectorAll('main h2').forEach(function(h){if(/keep reading|related/i.test(h.textContent))hasKeep=true;});if(hasKeep)document.querySelectorAll('.fx-related').forEach(function(e){e.remove();});
/* old footer -> Fiesta footer */document.querySelectorAll('footer').forEach(function(f){if(/PRODUCT/.test(f.textContent)&&!/EXPLORE/.test(f.textContent)){f.className='fx-clean-footer';f.innerHTML=FOOT;}});
/* trim top nav to reference links (footer keeps the rest) */document.querySelectorAll('header nav a, .site-header nav a').forEach(function(a){if(/beginner gym app|support|privacy/i.test(a.textContent))a.remove();});
if(location.pathname==='/'){
/* remove duplicate old screenshot article */document.querySelectorAll('main article').forEach(function(ar){if(/See NextReps in action/.test(ar.textContent))ar.remove();});
/* integrate guides/pricing/FAQ before CTA, visible in new design */var art=document.querySelector('main article');var cta=null;document.querySelectorAll('h2').forEach(function(h){if(/A steadier start/.test(h.textContent))cta=h.closest('section')||h.parentElement;});if(art&&cta&&!art.classList.contains('fx-integrated')){art.classList.add('fx-integrated');cta.parentNode.insertBefore(art,cta);}
/* remove leftover empty old sections */document.querySelectorAll('main > section').forEach(function(s){if(!s.textContent.trim())s.remove();});
}}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,150);setTimeout(go,1100);setTimeout(go,2100);});else{setTimeout(go,150);setTimeout(go,1100);}})();

/* Real copied Fiesta image filenames. */(function(){var M={'nextreps-live-workout-capture.webp':'live-session-rest-screen.webp','nextreps-live-session-capture.webp':'live-session-rest-screen.webp','nextreps-lock-screen-capture.webp':'lock-screen-live-session.webp','nextreps-lock-screen-live-session.webp':'lock-screen-live-session.webp','nextreps-history-capture.webp':'nextreps-progress-capture.webp','nextreps-recap-capture.webp':'workout-streak-screen.webp'};function go(){document.querySelectorAll('img').forEach(function(im){var s=im.getAttribute('src')||'';Object.keys(M).forEach(function(k){if(s.indexOf(k)>-1)im.src='/images/'+M[k];});});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,120);setTimeout(go,1000);setTimeout(go,2000);});else{setTimeout(go,120);setTimeout(go,1000);}})();
/* Fiesta footer/nav (runs first, applies last): specific TestFlight + guide links. */
(function(){
function go(){
var TF='https://testflight.apple.com/join/G5X8vWtJ';
document.querySelectorAll('a[href*="testflight.apple.com"]').forEach(function(a){a.href=TF;});
document.querySelectorAll('a[href="/guides"],a[href="/guides/"]').forEach(function(a){a.href='/#guides';});
var nav=document.querySelector('.site-header .nav,header nav,nav');
if(nav){var about=nav.querySelector('a[href="/about/"]');var beta=nav.querySelector('a[href*="testflight.apple.com"]');if(about&&beta)nav.insertBefore(about,beta);}
var footer=document.querySelector('footer');if(!footer)return;
footer.querySelectorAll('p a[href="/about/"]').forEach(function(a){a.remove();});
var host=footer.querySelector('.footer-nav');
if(!host){host=document.createElement('nav');host.className='footer-nav';host.setAttribute('aria-label','Footer');(footer.querySelector('.inner')||footer).appendChild(host);}
host.innerHTML='<div><h3>Product</h3><a href="/beginner-gym-app/">Beginner Gym App</a><a href="/best-gym-apps-for-beginners/">Best Gym Apps for Beginners</a><a href="/nextreps-vs-hevy/">NextReps vs Hevy</a><a href="/nextreps-vs-strong/">NextReps vs Strong</a><a href="'+TF+'">Join Beta on TestFlight</a></div><div><h3>Guides</h3><a href="/#guides">All Beginner Guides</a><a href="/first-gym-workout/">Your First Gym Workout</a><a href="/beginner-full-body/">Beginner Full-Body Routine</a><a href="/gym-anxiety/">Gym Anxiety Guide</a><a href="/what-weight-should-i-start-with/">What Weight to Start With</a><a href="/stay-consistent/">Stay Consistent at the Gym</a><a href="/start-going-to-gym/">Start Going to the Gym</a></div><div><h3>Company</h3><a href="/about/">About</a><a href="/support/">Support</a><a href="/privacy/">Privacy</a></div>';
}
function later(){setTimeout(go,0);setTimeout(go,600);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();
})();
(function(){function go(){
  document.querySelectorAll('.site-header a[href^="mailto:"],.hero a[href^="mailto:"],.page-hero a[href^="mailto:"]').forEach(function(a){a.remove();});
  if(window.location.pathname==='/support/'){
    var lead=document.querySelector('.page-hero-copy .lead,.page-hero-copy .lede');
    if(lead)lead.textContent='Help with NextReps, the iOS beta, Premium, your account or your data. Please include your iPhone model, iOS version and what happened, but never send your password.';
  }
} if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
/* Audit fixes: one header, one footer, nothing after the footer, no old links. */
(function(){function go(){
  var MENU=[['Home','/'],['Beginner Gym App','/beginner-gym-app/'],['Guides','/#guides'],['Support','/support/'],['Privacy','/privacy/'],['Join Beta','https://testflight.apple.com/join/G5X8vWtJ']];
  var path=window.location.pathname;
  var headerHTML='<a class="brand" href="/" aria-label="NextReps home">NextReps</a><nav class="nav" aria-label="Main">'+MENU.map(function(m){return '<a href="'+m[1]+'"'+(m[1]===path?' aria-current="page"':'')+'>'+m[0]+'</a>';}).join('')+'</nav>';
  var headers=document.querySelectorAll('.site-header');
  if(!headers.length){
    var nav=document.querySelector('header nav,.hero nav,.page-hero nav,body>nav');
    if(nav){var w=document.createElement('div');w.className='site-header';w.innerHTML=headerHTML;nav.replaceWith(w);headers=document.querySelectorAll('.site-header');}
  }
  headers.forEach(function(h,i){if(i>0){h.remove();return;}h.innerHTML=headerHTML;});
  document.querySelectorAll('a[href*="forgetrainer"],a[href*="ForgeTrainer"]').forEach(function(a){a.href='/privacy/';if(/forgetrainer/i.test(a.textContent))a.textContent='Privacy policy';});
  var footers=document.querySelectorAll('footer');
  if(footers.length){
    var first=footers[0];
    var node=first.nextSibling;
    while(node){var next=node.nextSibling;if(node.nodeType===1&&!/^(SCRIPT|STYLE)$/.test(node.tagName)){first.parentNode.insertBefore(node,first);}node=next;}
    document.querySelectorAll('footer').forEach(function(f,i){if(i>0)f.remove();});
  }
  document.querySelectorAll('img').forEach(function(img){
    function fix(){if(img.naturalWidth===0&&img.src.indexOf('screenshot-starter')<0)img.src='/assets/screenshot-starter.jpg';}
    if(img.complete)fix();else img.addEventListener('error',fix);
  });
} if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
(function(){function go(){document.querySelectorAll('footer').forEach(function(f){var n=f.previousSibling;while(n&&n.nodeType===3){var p=n.previousSibling;if(/^[\s>]+$/.test(n.textContent))n.remove();n=p;}});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();

/* About page: add a sitewide internal link to the menu and footer. */
(function () {
  function addAboutLink() {
    var nav = document.querySelector('header nav, nav');
    if (nav && !nav.querySelector('a[href="/about/"]')) {
      var a = document.createElement('a');
      a.href = '/about/';
      a.textContent = 'About';
      if (window.location.pathname === '/about/') a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    }
    var footer = document.querySelector('footer');
    if (footer && !footer.querySelector('a[href="/about/"]')) {
      var host = footer.querySelector('p') || footer;
      host.appendChild(document.createTextNode(' \u00b7 '));
      var f = document.createElement('a');
      f.href = '/about/';
      f.textContent = 'About';
      host.appendChild(f);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addAboutLink);
  } else {
    addAboutLink();

(function(){function go(){document.querySelectorAll('footer').forEach(function(f){if(/product/i.test(f.textContent)&&!/explore/i.test(f.textContent)&&f.querySelector('.footer-nav')){var n=f.querySelector('.footer-nav');if(n)n.remove();}});}setTimeout(go,2500);})();
  }
})();
/* Fiesta footer/nav: specific TestFlight + guide links; SEO/copy untouched. */
(function(){
function go(){
var TF='https://testflight.apple.com/join/G5X8vWtJ';
document.querySelectorAll('a[href*="testflight.apple.com"]').forEach(function(a){a.href=TF;});
document.querySelectorAll('a[href="/guides"],a[href="/guides/"]').forEach(function(a){a.href='/#guides';});
var nav=document.querySelector('.site-header .nav,header nav,nav');
if(nav){
var about=nav.querySelector('a[href="/about/"]');
var beta=nav.querySelector('a[href*="testflight.apple.com"]');
if(about&&beta&&about!==beta)nav.insertBefore(about,beta);
}
var footer=document.querySelector('footer');
if(!footer)return;
footer.querySelectorAll('p a[href="/about/"]').forEach(function(a){a.remove();});
var host=footer.querySelector('.footer-nav');
if(!host){host=document.createElement('nav');host.className='footer-nav';host.setAttribute('aria-label','Footer');(footer.querySelector('.inner')||footer).appendChild(host);}
host.innerHTML=
'<div><h3>Product</h3>'+ 
'<a href="/beginner-gym-app/">Beginner Gym App</a>'+ 
'<a href="/best-gym-apps-for-beginners/">Best Gym Apps for Beginners</a>'+ 
'<a href="/nextreps-vs-hevy/">NextReps vs Hevy</a>'+ 
'<a href="/nextreps-vs-strong/">NextReps vs Strong</a>'+ 
'<a href="'+TF+'">Join Beta on TestFlight</a></div>'+ 
'<div><h3>Guides</h3>'+ 
'<a href="/#guides">All Beginner Guides</a>'+ 
'<a href="/first-gym-workout/">Your First Gym Workout</a>'+ 
'<a href="/beginner-full-body/">Beginner Full-Body Routine</a>'+ 
'<a href="/gym-anxiety/">Gym Anxiety Guide</a>'+ 
'<a href="/what-weight-should-i-start-with/">What Weight to Start With</a>'+ 
'<a href="/stay-consistent/">Stay Consistent at the Gym</a>'+ 
'<a href="/start-going-to-gym/">Start Going to the Gym</a></div>'+ 
'<div><h3>Company</h3>'+ 
'<a href="/about/">About</a>'+ 
'<a href="/support/">Support</a>'+ 
'<a href="/privacy/">Privacy</a></div>';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
/* Fiesta exact homepage clone; SEO metadata/schema/FAQ below untouched. */
(function(){
if(location.pathname!=='/')return;
function go(){
if(document.querySelector('.fx'))return;
document.body.classList.add('fx-home');
var TF='https://testflight.apple.com/join/G5X8vWtJ';
var d=document.createElement('div');d.className='fx';
d.innerHTML='<div class="fx-wrap"><header class="fx-head"><a class="fx-logo" href="/" aria-label="NextReps home">N</a><button class="fx-burger" aria-label="Open menu" aria-expanded="false">\u2630</button><nav class="fx-nav" aria-label="Main"><a href="/">Home</a><a href="/beginner-gym-app/">Beginner Gym App</a><a href="/#guides">Guides</a><a href="/about/">About</a><a class="fx-join" href="'+TF+'">Join Beta</a></nav></header>'+
'<section class="fx-hero"><div><h1>Your fitness journey starts here.</h1><p>NextReps is a beginner-friendly gym routine app that helps you know what to do, track your progress, and keep showing up.</p><a class="fx-btn" href="'+TF+'">Start with NextReps</a></div><img src="https://fleet-river-513.aifiesta.live/images/hero.webp" alt="NextReps app and beginner gym equipment"></section>'+
'<section class="fx-sec" id="guides"><h2>Start with three simple steps</h2><div class="fx-steps"><div class="fx-step"><b>01</b><h3>Pick a beginner routine</h3><p>Choose a full-body, upper/lower, or push/pull/legs split that matches your schedule and confidence level.</p></div><div class="fx-step"><b>02</b><h3>Follow guided sets</h3><p>See exercises, reps, rest times, and simple substitutions without needing to plan every workout from scratch.</p></div><div class="fx-step"><b>03</b><h3>Track and adjust</h3><p>Log weights, note how each session felt, and let small weekly increases build momentum over time.</p></div></div></section></div>'+
'<section class="fx-olive"><div class="fx-wrap"><img src="https://fleet-river-513.aifiesta.live/images/why-it-works.webp" alt="Beginner training with dumbbells"><div class="fx-olive-grid"><div><h2>Why it works</h2><p>Most beginners do not need a perfect program. They need a clear next workout, a way to remember what they lifted, and enough structure to come back next time. NextReps keeps the plan simple while still showing progress.</p></div><a class="fx-link" href="/beginner-gym-app/">See how the app works</a></div></div></section>'+
'<div class="fx-wrap"><section class="fx-routine"><div><h2>Build a routine you can repeat</h2><p>Start with manageable sessions, learn the main movement patterns, and add weight only when the reps feel controlled. The goal is not to win the first week; it is to still be training in week twelve.</p></div><img src="https://fleet-river-513.aifiesta.live/images/routine.webp" alt="NextReps routine screen"></section>'+
'<section class="fx-cta"><div><h2>Ready for your next workout?</h2><p>Join the beta or read a beginner guide before your first session.</p></div><div class="fx-btns"><a class="fx-btn" href="'+TF+'">Join Beta</a><a class="fx-btn-ghost" href="/first-gym-workout/">Browse guides</a></div></section></div>';
document.body.insertBefore(d,document.body.firstChild);
var b=d.querySelector('.fx-burger'),n=d.querySelector('.fx-nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'\u2715':'\u2630';});
var f=document.querySelector('footer');
if(f){f.className='fx';f.innerHTML='<div class="fx-wrap fx-foot"><div><a class="fx-logo" href="/" aria-label="NextReps home">N</a><p>A calm gym log for beginners.</p></div><div><h3>Product</h3><a href="/beginner-gym-app/">Beginner Gym App</a><a href="/best-gym-apps-for-beginners/">Best Gym Apps</a><a href="/nextreps-vs-hevy/">NextReps vs Hevy</a><a href="/nextreps-vs-strong/">NextReps vs Strong</a><a href="'+TF+'">Join Beta</a></div><div><h3>Guides</h3><a href="/first-gym-workout/">Your first gym visit</a><a href="/what-weight-should-i-start-with/">What weight should I start with?</a><a href="/beginner-full-body/">Beginner full-body routine</a><a href="/stay-consistent/">What if I miss a week?</a><a href="/progressive-overload/">How to track progress</a></div><div><h3>Company</h3><a href="/about/">About</a><a href="/support/">Support</a><a href="/privacy/">Privacy</a></div></div>';}
}
function later(){setTimeout(go,0);setTimeout(go,700);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();
})();
(function(){if(location.pathname!=='/')return;function c(){var f=document.querySelector('footer');if(f){var n=f.querySelector('.footer-nav');if(n)n.remove();}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(c,1200);});else setTimeout(c,1200);})();
/* Fiesta exact copy/images */
(function(){if(location.pathname!=='/')return;function x(){var fx=document.querySelector('.fx');if(!fx)return;var B='https://fleet-river-513.aifiesta.live/images/';function q(s){return fx.querySelector(s);}function qa(s){return fx.querySelectorAll(s);}
qa('.fx-logo').forEach(function(a){a.innerHTML='<img src="'+B+'logo-mark.png" alt="" style="width:26px;height:26px;display:block">';a.style.background='none';});
q('.fx-hero p').textContent='NextReps helps beginners follow a simple gym routine, log every set, and know what to do next \u2014 without the guesswork.';
q('.fx-hero img').src=B+'homepage-hero-black.webp';
q('.fx-sec h2').textContent='How it works';
var st=qa('.fx-step');var S=[['Follow a simple routine','Open a beginner-friendly plan and see the next exercise, sets, and reps without building a workout from scratch.'],['Log what you actually did','Record weight, reps, and effort in a few taps so every session is easy to review later.'],['Know what to do next','NextReps keeps your place in the routine and helps you progress gradually, one workout at a time.']];st.forEach(function(el,i){el.querySelector('h3').textContent=S[i][0];el.querySelector('p').textContent=S[i][1];});
q('.fx-olive img').src=B+'rest-timer-lock-screen.webp';q('.fx-olive h2').textContent='Keep the session in view.';q('.fx-olive p').textContent='Rest timers and Live Activities help you stay focused between sets, even when your phone is locked.';q('.fx-olive .fx-link').textContent='See the beginner gym app';
q('.fx-routine h2').textContent='Start with a routine, not a blank page.';q('.fx-routine p').textContent='Choose a simple plan, follow the next step, and adjust the weight as you get stronger. Your history stays ready for the next session.';q('.fx-routine img').src=B+'beginner-gym-routine-card.webp';
q('.fx-cta h2').textContent='A steadier start, one rep at a time.';q('.fx-cta p').textContent='Browse beginner guides or join the iOS beta when you are ready.';var btns=q('.fx-cta .fx-btns');btns.innerHTML='<a class="fx-btn-ghost" href="/first-gym-workout/">Browse guides</a><a class="fx-btn" href="https://testflight.apple.com/join/G5X8vWtJ">Join Beta</a>';
var f=document.querySelector('footer .fx-foot');if(f){f.children[0].querySelector('p').textContent='Beginner-friendly gym routines, set logging, and progress tracking for iOS.';f.children[1].innerHTML='<h3>Explore</h3><a href="/">Home</a><a href="/beginner-gym-app/">Beginner Gym App</a><a href="/#guides">Guides</a><a href="/about/">About</a><a href="https://testflight.apple.com/join/G5X8vWtJ">Join Beta</a>';f.children[2].querySelector('h3').textContent='Beginner guides';f.children[3].innerHTML='<h3>Connect</h3><a href="https://www.instagram.com/nextreps.app/">Instagram</a><a href="/support/">Support</a><a href="/privacy/">Privacy</a>';}
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(x,50);setTimeout(x,800);});else{setTimeout(x,50);setTimeout(x,800);}})();

(function(){var F='<div><img src="/images/nextreps-logo.webp" alt=""><p>Log it. Lift it. Next Rep.</p></div><div><h3>EXPLORE</h3><a href="/">Home</a><a href="/beginner-gym-app/">Beginner Gym App</a><a href="/#guides">Guides</a><a href="/about/">About</a><a href="https://testflight.apple.com/join/G5X8vWtJ">Join Beta</a></div><div><h3>BEGINNER GUIDES</h3><a href="/first-gym-workout/">Your first gym visit</a><a href="/what-weight-should-i-start-with/">How to choose a starting weight</a><a href="/beginner-full-body/">Build a routine you can repeat</a><a href="/restart-gym-after-break/">When you miss a week</a><a href="/progressive-overload/">How to track your progress</a></div><div><h3>CONNECT</h3><a href="mailto:support@nextreps.app">support@nextreps.app</a><a href="https://www.instagram.com/nextrepss/">Instagram @nextrepss</a><a href="/privacy/">Privacy</a><a href="/support/">Support</a></div>';function go(){document.querySelectorAll('footer').forEach(function(f){if(!/explore/i.test(f.textContent)){f.className='fx-clean-footer';f.innerHTML=F;}});}setTimeout(go,2600);setTimeout(go,3600);})();
/* Fiesta exact v2 */
(function(){if(location.pathname!=='/')return;function x(){var fx=document.querySelector('.fx');if(!fx)return;var B='https://fleet-river-513.aifiesta.live/images/';function q(s){return fx.querySelector(s);}
fx.querySelectorAll('.fx-logo').forEach(function(a){a.innerHTML='<img src="'+B+'nextreps-logo.webp" alt="NextReps" style="width:26px;height:26px;display:block">';});
q('.fx-hero p').textContent='Simple routines, clear guidance, and progress you can see\u2014made for people starting or restarting at the gym.';
q('.fx-sec h2').textContent='A session, one small step at a time.';
var S=[['Choose a starter routine','Open a familiar plan rather than deciding everything from scratch.'],['Log each set','Record the work you choose to do as you move through the session.'],['Review the recap','See what you logged, ready for the next time you come in.']];fx.querySelectorAll('.fx-step').forEach(function(el,i){el.querySelector('h3').textContent=S[i][0];el.querySelector('p').textContent=S[i][1];});
q('.fx-olive img').src=B+'lock-screen-live-activity.webp';q('.fx-olive p').textContent='A timed live session and lock-screen Live Activity help you keep your place while you work through a workout.';q('.fx-olive .fx-link').textContent='See how the app works';
q('.fx-routine p').textContent='Starter routines give you a simple place to begin. Choose one, follow along, and adjust as you learn what works for you.';q('.fx-routine img').src=B+'app-home-screen.webp';
q('.fx-cta h2').textContent='A steadier start, one session at a time.';q('.fx-cta p').textContent='';q('.fx-cta .fx-btn-ghost').textContent='Browse beginner guides';
var f=document.querySelector('footer .fx-foot');if(f){f.children[0].querySelector('p').textContent='Log it. Lift it. Next Rep.';var g=f.children[2];g.innerHTML='<h3>Beginner guides</h3><a href="/first-gym-workout/">Your first gym visit</a><a href="/what-weight-should-i-start-with/">How to choose a starting weight</a><a href="/beginner-full-body/">Build a routine you can repeat</a><a href="/stay-consistent/">When you miss a week</a><a href="/progressive-overload/">How to track your progress</a>';f.children[3].innerHTML='<h3>Connect</h3><a href="mailto:support@nextreps.app">support@nextreps.app</a><a href="https://www.instagram.com/nextrepss/">Instagram @nextrepss</a><a href="/privacy/">Privacy</a>';}
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(x,900);setTimeout(x,1600);});else{setTimeout(x,900);setTimeout(x,1600);}})();
/* Fiesta all routes + local images + related internal links */
(function(){var TF='https://testflight.apple.com/join/G5X8vWtJ';function head(){return '<div class="fx-wrap"><header class="fx-head"><a class="fx-logo" href="/" aria-label="NextReps home"><img src="/images/nextreps-logo.webp" alt="NextReps" style="width:26px;height:26px;display:block"></a><button class="fx-burger" aria-label="Open menu" aria-expanded="false">\u2630</button><nav class="fx-nav" aria-label="Main"><a href="/">Home</a><a href="/#guides">Guides</a><a href="/about/">About</a><a class="fx-join" href="'+TF+'">Join Beta</a></nav></header></div>';}
function foot(f){if(!f)return;f.className='fx';f.innerHTML='<div class="fx-wrap fx-foot"><div><a class="fx-logo" href="/" aria-label="NextReps home"><img src="/images/nextreps-logo.webp" alt="NextReps" style="width:26px;height:26px;display:block"></a><p>Log it. Lift it. Next Rep.</p></div><div><h3>Explore</h3><a href="/">Home</a><a href="/beginner-gym-app/">Beginner Gym App</a><a href="/#guides">Guides</a><a href="/about/">About</a><a href="'+TF+'">Join Beta</a></div><div><h3>Beginner guides</h3><a href="/first-gym-workout/">Your first gym visit</a><a href="/what-weight-should-i-start-with/">How to choose a starting weight</a><a href="/beginner-full-body/">Build a routine you can repeat</a><a href="/stay-consistent/">When you miss a week</a><a href="/progressive-overload/">How to track your progress</a></div><div><h3>Connect</h3><a href="mailto:support@nextreps.app">support@nextreps.app</a><a href="https://www.instagram.com/nextrepss/">Instagram @nextrepss</a><a href="/privacy/">Privacy</a></div></div>';}
function go(){
document.querySelectorAll('img[src*="fleet-river-513.aifiesta.live/images/"]').forEach(function(i){i.src='/images/'+i.src.split('/images/')[1];});
if(location.pathname==='/'){var fx=document.querySelector('.fx');if(fx&&!fx.querySelector('.fx-extra')){var cta=fx.querySelector('.fx-cta');var ex=document.createElement('div');ex.innerHTML='<section class="fx-extra fx-wrap"><img src="/images/nextreps-live-workout-capture.webp" alt="NextReps live workout"><h2>Your session stays with you.</h2><p>Follow along set by set, with rest timers and your place in the routine always in view.</p></section><section class="fx-extra fx-wrap"><img src="/images/nextreps-lock-screen-capture.webp" alt="NextReps lock screen"><h2>Your place stays visible.</h2><p>Live Activities keep the current exercise and rest timer on your lock screen.</p></section><section class="fx-extra fx-wrap"><img src="/images/nextreps-history-capture.webp" alt="NextReps history"><h2>Record what you did.</h2><p>Every set is saved to your history, ready to review before the next session.</p></section><section class="fx-extra fx-wrap"><img src="/images/nextreps-recap-capture.webp" alt="NextReps recap"><h2>Review the recap.</h2><p>See what you logged and how the session went, one workout at a time.</p></section><section class="fx-extra fx-wrap"><img src="/images/nextreps-routines-capture.webp" alt="NextReps routines"><h2>Start with a starter routine.</h2><p>Choose a simple plan and adjust as you learn what works for you.</p></section>';if(cta)cta.parentNode.insertBefore(ex,cta);}foot(document.querySelector('footer'));return;}
if(document.querySelector('.fx-route-head'))return;document.body.classList.add('fx-route');var d=document.createElement('div');d.className='fx fx-route-head';d.innerHTML=head();document.body.insertBefore(d,document.body.firstChild);var b=d.querySelector('.fx-burger'),n=d.querySelector('.fx-nav');b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'\u2715':'\u2630';});
if(!document.querySelector('.fx-related')){var r=document.createElement('nav');r.className='fx-related';r.setAttribute('aria-label','Related beginner guides');r.innerHTML='<h2>Related beginner guides</h2><a href="/beginner-gym-app/">Beginner gym app: know what to do next</a><a href="/first-gym-workout/">Your first gym workout</a><a href="/beginner-full-body/">Beginner full-body routine</a><a href="/what-weight-should-i-start-with/">What weight should I start with?</a><a href="/gym-anxiety/">Gym anxiety: a calmer first visit</a><a href="/best-gym-apps-for-beginners/">Best gym apps for beginners</a><a href="/nextreps-vs-hevy/">NextReps vs Hevy</a><a href="/nextreps-vs-strong/">NextReps vs Strong</a>';var f=document.querySelector('footer');if(f)f.parentNode.insertBefore(r,f);}
foot(document.querySelector('footer'));
}
function later(){setTimeout(go,100);setTimeout(go,900);setTimeout(go,1800);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();})();
