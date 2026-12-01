/* « Dans le rétro » (1er déc. 2026) : carrousel des campagnes présidentielles (slogans, de 2022 à 1965) + édito.
   Données : retro.json. Les affiches ne sont pas reproduites (droits) : chaque carte renvoie vers une source qui les montre. Style : retro.css. */
(function(){
  "use strict";
  function esc(s){ return String(s).replace(/« /g,"« ").replace(/ »/g," »").replace(/[&<>"]/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  var NB=" ";
  var lk=document.createElement("link"); lk.rel="stylesheet"; lk.href="retro.css"; document.head.appendChild(lk);

  function ligne(a){
    return '<li><b>'+esc(a.c)+(a.n?' <i>('+esc(a.n)+')</i>':'')+'</b> <span class="rt-s">«'+NB+esc(a.s)+NB+'»</span>'+(a.v?' <em class="rt-v">à vérifier</em>':'')+'</li>';
  }
  function carte(c){
    var h='<article class="rt-card" aria-label="Présidentielle '+esc(c.an)+'">';
    h+='<div class="rt-aff"><span class="rt-an">'+esc(c.an)+'</span><p class="rt-slo">«'+NB+esc(c.une.s)+NB+'»</p><span class="rt-who">'+esc(c.une.c)+(c.une.n?' · '+esc(c.une.n):'')+'</span></div>';
    h+='<div class="rt-body"><p class="rt-elu">'+esc(c.elu)+'</p>';
    if(c.autres&&c.autres.length) h+='<ul class="rt-list">'+c.autres.map(ligne).join("")+'</ul>';
    h+='<p class="rt-ctx">'+esc(c.contexte)+'</p>';
    if(c.image) h+='<p class="rt-img"><b>Sur l’affiche.</b> '+esc(c.image)+'</p>';
    if(c.liens&&c.liens.length) h+='<p class="rt-src">À voir : '+c.liens.map(function(l){ return '<a href="'+esc(l.u)+'" target="_blank" rel="noopener">'+esc(l.t)+'</a>'; }).join(" · ")+'</p>';
    return h+'</div></article>';
  }

  function build(d){
    var sec=document.createElement("section"); sec.className="retro"; sec.id="retro"; sec.setAttribute("aria-labelledby","h-retro");
    var e=d.edito||{};
    var edito='<aside class="rt-edito"><span class="rt-kick">'+esc(e.kick||"")+'</span><h3>'+esc(e.titre||"")+'</h3>'+(e.paras||[]).map(function(p){ return '<p>'+esc(p)+'</p>'; }).join("")+'<p class="rt-sig">'+esc(e.signe||"")+'</p></aside>';
    var car='<div class="rt-car"><div class="rt-ctl"><span class="rt-count" id="rt-count" aria-live="polite"></span>'+
      '<button type="button" class="rt-btn" id="rt-prev" aria-label="Élection plus récente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'+
      '<button type="button" class="rt-btn" id="rt-next" aria-label="Élection plus ancienne"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>'+
      '<div class="rt-track" id="rt-track" tabindex="0" role="region" aria-label="Slogans des présidentielles, de 2022 à 1965">'+(d.cartes||[]).map(carte).join("")+'</div></div>';
    var note='<p class="rt-note">'+esc(d.note||"")+(d.archive?' <a href="'+esc(d.archive.u)+'" target="_blank" rel="noopener">'+esc(d.archive.t)+'</a>.':'')+'</p>';
    sec.innerHTML='<h2 class="section-h" id="h-retro">'+esc(d.titre||"Dans le rétro")+'</h2><p class="sub">'+esc(d.sous||"")+'</p><div class="rt-grid">'+edito+car+'</div>'+note;
    var ms=document.querySelector("section.mosaic");
    if(ms&&ms.parentNode) ms.parentNode.insertBefore(sec,ms); else (document.querySelector(".wrap")||document.body).appendChild(sec);

    var tr=sec.querySelector("#rt-track"), pv=sec.querySelector("#rt-prev"), nx=sec.querySelector("#rt-next"), ct=sec.querySelector("#rt-count");
    var cards=Array.prototype.slice.call(tr.children);
    var calme=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function pas(){ var c=cards[0]; return c?c.getBoundingClientRect().width+16:300; }
    function maj(){
      var i=Math.min(cards.length-1,Math.round(tr.scrollLeft/pas()));
      var fin=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4;
      if(fin) i=cards.length-1;
      ct.textContent=cards.length?(cards[i].querySelector(".rt-an").textContent+" · "+(i+1)+" sur "+cards.length):"";
      nx.setAttribute("aria-disabled",fin?"true":"false"); pv.setAttribute("aria-disabled",tr.scrollLeft<=4?"true":"false");
    }
    pv.addEventListener("click",function(){ tr.scrollBy({left:-pas(),behavior:calme?"auto":"smooth"}); });
    nx.addEventListener("click",function(){ tr.scrollBy({left:pas(),behavior:calme?"auto":"smooth"}); });
    tr.addEventListener("scroll",maj,{passive:true});
    window.addEventListener("resize",maj);
    maj();
  }

  fetch("retro.json",{cache:"no-store"}).then(function(r){ return r.ok?r.json():null; }).then(function(d){ if(d) build(d); }).catch(function(){});
})();
