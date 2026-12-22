(function(){
var root=document.documentElement;root.classList.add('js');
var $=function(i){return document.getElementById(i)},page=document.body.getAttribute('data-page'),R={};
function el(t,a){var e=document.createElement(t);a=a||{};for(var x in a){var v=a[x];if(v===false||v==null)continue;if(x==='class')e.className=v;else if(x==='text')e.textContent=v;else if(x.slice(0,2)==='on')e.addEventListener(x.slice(2),v);else e.setAttribute(x,v===true?'':v)}
 for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c!=null&&c!==false)e.append(c)}return e}
function safe(u){return /^https:\/\//i.test(u||'')?u:null}
function list(x){return Array.isArray(x)?x:[]}
try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')root.setAttribute('data-theme',t)}catch(e){}
function toggleTheme(){var c=root.getAttribute('data-theme');var d=c==='dark'||(!c&&matchMedia('(prefers-color-scheme: dark)').matches);var n=d?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}}
var DEF={site:{email:'naz718shaik@gmail.com',linkedin:'https://www.linkedin.com/in/naziyashaik67',substack:'https://substack.com/@naz718',footer:'© 2026 Naziya Shaik. Bengaluru.'},
 home:{eyebrow:'Communications · Content · Events',headline_start:'I turn',words:['chaotic backstages','blank pages','rough drafts','tight schedules'],headline_end:'into polished experiences.',lede:'English undergraduate in Bengaluru. I moderate panels, write for LinkedIn and run the stage, so the show starts on time and the message lands.',marquee:['Panel moderation','LinkedIn content','Event production','Public speaking','Podcasting','Hospitality','Research','Copywriting'],stats:[]},
 pages:{about:{title:'About',lede:'Who I am, what I do, and where to find me when I’m not working.'},work:{title:'Work',lede:'Writing, public speaking, research and media, and leadership.'},projects:{title:'Projects',lede:'Things I’ve made and am still making.'},credentials:{title:'Credentials',lede:'Education, courses and certificates.'},services:{title:'My services',lede:'How I can help.'},contact:{title:'Let’s talk',lede:'Questions, collaborations or just a hello.'}}};
function merge(D){D.site=Object.assign({},DEF.site,D.site);D.home=Object.assign({},DEF.home,D.home);D.pages=D.pages||{};
 Object.keys(DEF.pages).forEach(function(k){D.pages[k]=Object.assign({},DEF.pages[k],D.pages[k])});
 if(!list(D.home.words).length)D.home.words=DEF.home.words;if(!list(D.home.marquee).length)D.home.marquee=DEF.home.marquee;return D}
function catLabel(c){return c==='art'?'Art & Design':c.charAt(0).toUpperCase()+c.slice(1)}
function descs(t){var d=el('div',{class:'desc'});String(t||'').split(/\n+/).forEach(function(x){if(x.trim())d.append(el('p',{text:x.trim()}))});return d}
function openLb(a,i,alt){var d=$('lb');if(!d){d=el('dialog',{id:'lb','aria-label':'Photo viewer'});document.body.append(d);d.addEventListener('click',function(e){if(e.target===d)d.close()});d.addEventListener('keydown',function(e){if(a.length>1&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){i=(i+(e.key==='ArrowRight'?1:a.length-1))%a.length;draw()}})}
 function draw(){var n=a.length>1;d.replaceChildren(el('div',{class:'lbx'},el('button',{class:'lbc',type:'button','aria-label':'Close',onclick:function(){d.close()}},'✕'),n?el('button',{class:'lbp',type:'button','aria-label':'Previous photo',onclick:function(){i=(i+a.length-1)%a.length;draw()}},'‹'):null,el('img',{src:a[i],alt:alt||''}),n?el('button',{class:'lbq',type:'button','aria-label':'Next photo',onclick:function(){i=(i+1)%a.length;draw()}},'›'):null))}
 draw();d.showModal()}
function media(o){var a=list(o.imgs).filter(Boolean);if(!a.length)return null;return el('button',{class:'media',type:'button','aria-label':'View photos: '+(o.title||''),onclick:function(){openLb(a,0,o.title)}},el('img',{src:a[0],alt:o.title||'',loading:'lazy'}),a.length>1?el('span',{class:'count',text:'+'+(a.length-1)}):null)}
function card(o,tag,meta,mm){var u=safe(o.link);return el('article',{class:'card rv'},mm===undefined?media(o):mm,el('div',{class:'cbody'},tag?el('span',{class:'tag',text:tag}):null,el('h3',{},u?el('a',{href:u,target:'_blank',rel:'noopener',text:o.title+' ↗'}):o.title),meta?el('p',{class:'meta',text:meta}):null,descs(o.desc)))}
function pagehead(k,D){var p=D.pages[k];return el('div',{class:'wrap pagehead rv'},el('h1',{class:'paw',text:p.title}),el('p',{class:'lede',text:p.lede}))}
function sec(){var s=el('section',{class:'wrap sec rv'});for(var i=0;i<arguments.length;i++)if(arguments[i])s.append(arguments[i]);return s}
function chips(items,onpick){var box=el('div',{class:'chips',role:'group','aria-label':'Filter'});items.forEach(function(c,i){box.append(el('button',{class:'chip',type:'button','aria-pressed':String(i===0),onclick:function(e){box.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed','false')});e.currentTarget.setAttribute('aria-pressed','true');onpick(c[0])}},c[1]))});return box}

function chrome(D){var links=[['index.html','Home','home'],['about.html','About','about'],['work.html','Work','work'],['projects.html','Projects','projects'],['credentials.html','Credentials','credentials']];
 if(list(D.services).length)links.push(['services.html','Services','services']);links.push(['contact.html','Contact','contact']);
 var nav=el('nav',{id:'nav','aria-label':'Primary'});links.forEach(function(l){nav.append(el('a',{class:'paw'+(l[2]===page?' on':''),href:l[0],text:l[1],'aria-current':l[2]===page?'page':null}))});
 var mb=el('button',{id:'menu',class:'iconbtn',type:'button','aria-label':'Menu','aria-expanded':'false',onclick:function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',String(o))}},'☰');
 $('hdr').append(el('div',{class:'wrap bar'},el('a',{class:'logo',href:'index.html',text:'Naziya Shaik'}),nav,el('div',{class:'tools2'},el('button',{id:'theme',class:'iconbtn',type:'button','aria-label':'Switch colour theme',onclick:toggleTheme},'◐'),mb)));
 var f=el('div',{class:'wrap fbar'},el('p',{text:D.site.footer}),el('p',{},el('a',{href:'mailto:'+D.site.email,text:'Email'}),safe(D.site.linkedin)?el('a',{href:D.site.linkedin,target:'_blank',rel:'noopener',text:'LinkedIn'}):null,safe(D.site.substack)?el('a',{href:D.site.substack,target:'_blank',rel:'noopener',text:'Substack'}):null,el('a',{href:'privacy.html',text:'Privacy'}),el('a',{href:'terms.html',text:'Terms & copyright'})));
 $('ftr').append(f);
 if(D.site.goatcounter&&/^[a-z0-9-]+$/i.test(D.site.goatcounter)&&location.hostname!=='localhost'){var g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.setAttribute('data-goatcounter','https://'+D.site.goatcounter+'.goatcounter.com/count');document.head.append(g)}
 var h=$('hdr');function sc(){h.classList.toggle('scrolled',window.scrollY>8)}sc();window.addEventListener('scroll',sc,{passive:true})}

R.home=function(D){var H=D.home,m=$('main'),words=H.words,wi=0;
 var sw=el('button',{class:'swap',type:'button','aria-live':'polite','aria-label':'Change the phrase'},el('span',{id:'swapText',text:words[0]}));
 sw.addEventListener('click',function(){sw.classList.add('fade');setTimeout(function(){wi=(wi+1)%words.length;$('swapText').textContent=words[wi];sw.classList.remove('fade')},180)});
 var pool=[];list(D.work).concat(list(D.projects)).forEach(function(x){list(x.imgs).forEach(function(i){if(i&&pool.indexOf(i)<0)pool.push(i)})});
 var pick=list(H.hero_images).filter(Boolean).slice(0,3);if(!pick.length)pick=pool.length>=3?[pool[0],pool[Math.floor(pool.length/3)],pool[Math.floor(2*pool.length/3)]]:pool.slice(0,3);
 var col=el('div',{class:'collage','aria-hidden':'true'});pick.forEach(function(s,i){col.append(el('img',{class:'c'+(i+1),src:s,alt:'',loading:i?'lazy':'eager'}))});
 m.append(el('section',{class:'wrap hero'},el('div',{class:'rv'},el('p',{class:'eyebrow',text:H.eyebrow}),el('h1',{},H.headline_start+' ',sw,' '+H.headline_end),el('p',{class:'hint',text:'Tap the underlined words to see what else I turn.'}),el('p',{class:'lede',text:H.lede}),el('div',{class:'btns'},el('a',{class:'btn primary',href:'work.html',text:'See my work'}),el('a',{class:'btn ghost',href:'contact.html',text:'Get in touch'}))),pick.length?col:null));
 var tr=el('div',{class:'track'});[0,1].forEach(function(){list(H.marquee).forEach(function(w){tr.append(el('span',{text:w}),el('i',{text:'✦'}))})});m.append(el('div',{class:'wrap mqw'},el('div',{class:'marquee','aria-hidden':'true'},tr)));
 var st=list(H.stats).filter(function(s){return s&&s.value});if(st.length){var g=el('div',{class:'stats'});st.forEach(function(s){g.append(el('div',{class:'stat'},el('b',{text:s.value}),el('span',{text:s.label||''})))});m.append(sec(g))}
 var feat=list(D.work).filter(function(w){return w.featured}).slice(0,3);list(D.work).forEach(function(w){if(feat.length<3&&feat.indexOf(w)<0&&list(w.imgs).length)feat.push(w)});
 if(feat.length){var cg=el('div',{class:'cards'});feat.forEach(function(w){cg.append(card(w,w.cat,w.meta))});m.append(sec(el('div',{class:'rowhead'},el('h2',{class:'h2',text:'Selected work'}),el('a',{class:'more',href:'work.html',text:'All work →'})),cg))}
 var tl=el('div',{class:'tiles'});[['About','about.html','Who I am and what I do beyond work.'],['Work','work.html','Writing, speaking, research and leadership.'],['Projects','projects.html','Things I’ve made and am making.'],['Credentials','credentials.html','Education, courses and certificates.']].forEach(function(t){tl.append(el('a',{class:'tile',href:t[1]},el('h3',{text:t[0]}),el('p',{text:t[2]})))});
 m.append(sec(el('h2',{class:'h2',text:'Explore'}),tl));
 m.append(sec(el('div',{class:'cta'},el('h2',{text:'Let’s talk.'}),el('a',{class:'btn',href:'contact.html',text:'Get in touch'}))))};

R.about=function(D){var m=$('main');m.append(pagehead('about',D));var p=el('div',{class:'prose'});list(D.about).forEach(function(x){p.append(el('p',{text:x}))});m.append(sec(p));
 var g=el('div',{class:'skills'});list(D.skills).forEach(function(s){var u=el('ul',{});list(s.items).forEach(function(i){u.append(el('li',{text:i}))});g.append(el('div',{},el('h3',{text:s.title}),u))});m.append(sec(el('h2',{class:'h2',text:'Skills'}),g));
 var cg=el('div',{class:'cards'});list(D.interests).forEach(function(x){cg.append(card(x,null,null))});
 m.append(sec(el('h2',{class:'h2',text:'Beyond work'}),el('p',{class:'lede',text:'Not picking up? Last seen at the pottery wheel, the stables, the oven or the runway. Check here first.'}),cg))};

R.work=function(D){var m=$('main');m.append(pagehead('work',D));var WC=['Writing','Public Speaking','Research and Media','Leadership'],cg=el('div',{class:'cards'}),cur='all';
 function draw(){cg.replaceChildren();list(D.work).forEach(function(w){if(cur==='all'||w.cat===cur)cg.append(card(w,w.cat,w.meta))});revealAll()}
 m.append(sec(chips([['all','All']].concat(WC.map(function(c){return[c,c]})),function(c){cur=c;draw()}),cg));draw()};

R.projects=function(D){var m=$('main'),cats=[];list(D.projects).forEach(function(p){if(p.cat&&cats.indexOf(p.cat)<0)cats.push(p.cat)});var cg=el('div',{class:'cards'}),cur='all';
 function draw(){cg.replaceChildren();list(D.projects).forEach(function(p){if(cur==='all'||p.cat===cur)cg.append(card(p,p.cat?catLabel(p.cat):null,null))});revealAll()}
 m.append(pagehead('projects',D));m.append(sec(cats.length?chips([['all','All']].concat(cats.map(function(c){return[c,catLabel(c)]})),function(c){cur=c;draw()}):null,cg));draw()};

R.credentials=function(D){var m=$('main');m.append(pagehead('credentials',D));var groups=['Education','Coursera','Certificates and awards'];list(D.creds).forEach(function(c){if(groups.indexOf(c.group)<0)groups.push(c.group)});
 var s=el('section',{class:'wrap sec'});groups.forEach(function(gr){var items=list(D.creds).filter(function(c){return c.group===gr});if(!items.length)return;var g=el('div',{class:'cards'});
  items.forEach(function(c){var f=c.img||'',pdf=/\.pdf$/i.test(f),mm=null;if(f&&!pdf)mm=media({imgs:[f],title:c.title});
   var cd=card({title:c.title,desc:c.desc,link:c.link},null,null,mm);if(pdf)cd.querySelector('.cbody').append(el('p',{},el('a',{href:f,target:'_blank',rel:'noopener',text:'Open certificate (PDF) ↗'})));g.append(cd)});
  s.append(el('h2',{class:'sub',text:gr}),g)});m.append(s)};

R.services=function(D){var m=$('main');m.append(pagehead('services',D));var sv=list(D.services),g=el('div',{class:'cards'});
 if(!sv.length)m.append(sec(el('p',{class:'empty',text:'Services will appear here soon.'})));else{sv.forEach(function(x){g.append(card(x,null,null,null))});m.append(sec(g))}};

R.contact=function(D){var S=D.site;$('contactTop').append(pagehead('contact',D));
 var i=$('contactInfo');i.append(el('p',{class:'row'},el('a',{class:'big',href:'mailto:'+S.email,text:S.email}),el('button',{class:'btn ghost',id:'copy',type:'button',onclick:function(){var s=$('copied');function ok(){s.textContent='Email copied.';setTimeout(function(){s.textContent=''},2200)}function f(){s.textContent='Copy failed. Select the address.'}try{navigator.clipboard.writeText(S.email).then(ok,f)}catch(e){f()}}},'Copy email'),el('span',{id:'copied',role:'status'})));
 var l=el('p',{});if(safe(S.linkedin))l.append(el('a',{href:S.linkedin,target:'_blank',rel:'noopener',text:'LinkedIn'}));if(safe(S.substack)){if(l.firstChild)l.append(' · ');l.append(el('a',{href:S.substack,target:'_blank',rel:'noopener',text:'Substack'}))}i.append(l);
 if(/[?&]sent=1/.test(location.search)){var f=$('cform');if(f)f.replaceWith(el('p',{class:'lede',text:'Thank you. Your message has been sent.'}))}};

function revealAll(){var els=document.querySelectorAll('.rv:not(.in)');if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});els.forEach(function(x){io.observe(x)})}else els.forEach(function(x){x.classList.add('in')})}
fetch('content.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(D){D=merge(D);chrome(D);if(R[page])R[page](D);revealAll()}).catch(function(){var m=$('main');if(m)m.append(el('p',{class:'wrap',text:'The page content could not be loaded. Please refresh.'}))});
})();
