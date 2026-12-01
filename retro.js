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
    var ps=(e.paras||[]).map(function(p){ return '<p>'+esc(p)+'</p>'; });
    var edito='<aside class="rt-edito"><span class="rt-kick">'+esc(e.kick||"")+'</span><h3>'+esc(e.titre||"")+'</h3>'+(ps[0]||"")+
      (ps.length>1?'<div class="rt-more" id="rt-more" hidden>'+ps.slice(1).join("")+'</div><button type="button" class="rt-lire" id="rt-lire" aria-expanded="false" aria-controls="rt-more">Lire la suite</button>':'')+
      '<p class="rt-sig">'+esc(e.signe||"")+'</p></aside>';
    var car='<div class="rt-car"><div class="rt-ctl"><span class="rt-count" id="rt-count" aria-live="polite"></span>'+
      '<button type="button" class="rt-btn" id="rt-prev" aria-label="Élection plus récente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'+
      '<button type="button" class="rt-btn" id="rt-next" aria-label="Élection plus ancienne"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>'+
      '<div class="rt-track" id="rt-track" tabindex="0" role="region" aria-label="Slogans des présidentielles, de 2022 à 1965">'+(d.cartes||[]).map(carte).join("")+'</div></div>';
    var note='<p class="rt-note">'+esc(d.note||"")+(d.archive?' <a href="'+esc(d.archive.u)+'" target="_blank" rel="noopener">'+esc(d.archive.t)+'</a>.':'')+'</p>';
    sec.innerHTML='<h2 class="section-h" id="h-retro">'+esc(d.titre||"Dans le rétro")+'</h2><p class="sub">'+esc(d.sous||"")+'</p><div class="rt-grid"><div class="rt-left">'+edito+'<div id="rt-cloud"></div></div>'+car+'</div>'+note;
    var ms=document.querySelector("section.mosaic");
    if(ms&&ms.parentNode) ms.parentNode.insertBefore(sec,ms); else (document.querySelector(".wrap")||document.body).appendChild(sec);

    var lire=sec.querySelector("#rt-lire"), plus=sec.querySelector("#rt-more");
    if(lire&&plus) lire.addEventListener("click",function(){
      var ouvert=plus.hidden; plus.hidden=!ouvert; lire.setAttribute("aria-expanded",ouvert?"true":"false"); lire.textContent=ouvert?"Réduire":"Lire la suite";
    });
    nuage(sec.querySelector("#rt-cloud"),d);
    /* Menu : « Le rétro » juste après « Dates clés » (barre du haut et barre fixe) */
    document.querySelectorAll("nav.topnav,nav.stickbar").forEach(function(n){
      var a=n.querySelector('a[href="#h-keys"]'); if(!a||n.querySelector('a[href="#h-retro"]')) return;
      var li=a.parentElement, c=li.cloneNode(true), l=c.querySelector("a"); l.setAttribute("href","#h-retro"); l.textContent="Le rétro";
      li.parentNode.insertBefore(c,li.nextSibling);
    });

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

  /* Nuage de mots : les mots des slogans relevés, taille selon le nombre de fois où le mot revient (mots outils exclus). Placement en spirale, sans chevauchement. */
  var OUTILS="le la les l de des du d un une et en à a au aux pour que qui c est ce ces cette se s n sur par dans ne pas ou où ni y il elle on nous vous ça sans".split(" ");
  function frequences(d){
    var cpt={}, total=0;
    (d.cartes||[]).forEach(function(c){
      [c.une].concat(c.autres||[]).forEach(function(a){
        if(!a||!a.s) return; total++;
        a.s.toLowerCase().split(/[^a-zàâäçéèêëîïôöùûüÿœæ]+/).forEach(function(m){
          if(m.length<2||OUTILS.indexOf(m)>-1) return;
          cpt[m]=(cpt[m]||0)+1;
        });
      });
    });
    var liste=Object.keys(cpt).map(function(m){ return {m:m.charAt(0).toUpperCase()+m.slice(1),n:cpt[m]}; });
    liste.sort(function(a,b){ return b.n-a.n||a.m.localeCompare(b.m,"fr"); });
    return {liste:liste,total:total};
  }
  function nuage(cont,d){
    if(!cont) return;
    var f=frequences(d); if(!f.liste.length) return;
    var tous=f.liste.length; f.liste=f.liste.slice(0,30);
    var top=f.liste[0];
    cont.innerHTML='<section class="rt-cloud" aria-labelledby="h-nuage"><span class="rt-kick">Le nuage de mots</span><h3 id="h-nuage">Les mots qui reviennent</h3>'+
      '<p>Plus un mot est grand, plus il revient. '+f.liste.length+' mots sur '+tous+', relevés dans '+f.total+' slogans de 1965 à 2022 : « '+esc(top.m)+' » revient '+top.n+' fois.</p><div class="rt-svg"></div></section>';
    var zone=cont.querySelector(".rt-svg"), derniere=0, cv=document.createElement("canvas").getContext("2d");
    var BLANC="#FFFFFF";
    function dessiner(){
      var W=Math.round(zone.clientWidth||cont.clientWidth||700); if(W<200||W===derniere) return; derniere=W;
      var H=Math.round(Math.max(300,Math.min(W*0.85,520))), k=Math.max(.75,Math.min(1.3,W/460)), res;
      for(var essai=0;essai<8;essai++){
        res=placer(W,H,k); if(res.rate===0) break; k*=.92;
      }
      var tspans=res.pose.map(function(p,i){
        return '<text x="'+p.x.toFixed(1)+'" y="'+p.y.toFixed(1)+'" font-size="'+p.s.toFixed(1)+'" fill="'+BLANC+'">'+esc(p.m)+'</text>';
      }).join("");
      var lab=f.liste.slice(0,8).map(function(x){ return x.m+" ("+x.n+")"; }).join(", ");
      zone.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Nuage des mots les plus fréquents des slogans : '+esc(lab)+'">'+tspans+'</svg>';
    }
    function alea(m){ var h=7; for(var i=0;i<m.length;i++) h=(h*31+m.charCodeAt(i))%9973; return (h%1000)/1000; }
    function placer(W,H,k){
      var nmax=top.n, pose=[], boites=[], rate=0;
      f.liste.forEach(function(x){
        var s=(nmax>1?(16+44*Math.pow((x.n-1)/(nmax-1),0.6)):26)*k;
        cv.font="600 "+s+"px Newsreader, Georgia, serif";
        var w=cv.measureText(x.m).width+12, h=s+8, ok=false, a0=alea(x.m)*6.2832;
        for(var t=0;t<3200&&!ok;t+=1){
          var ang=a0+t*.33, ray=(x.n===nmax?0:10)+t*.5;
          var cx=W/2+ray*Math.cos(ang)*1.5, cy=H/2+ray*Math.sin(ang);
          var bx=cx-w/2, by=cy-h/2;
          if(bx<0||by<0||bx+w>W||by+h>H) continue;
          var libre=true;
          for(var i=0;i<boites.length;i++){ var b=boites[i]; if(bx<b.x+b.w&&bx+w>b.x&&by<b.y+b.h&&by+h>b.y){ libre=false; break; } }
          if(libre){ boites.push({x:bx,y:by,w:w,h:h}); pose.push({m:x.m,s:s,x:bx+6,y:by+4+s*.78}); ok=true; }
        }
        if(!ok) rate++;
      });
      return {pose:pose,rate:rate};
    }
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(dessiner);
    var tm; window.addEventListener("resize",function(){ clearTimeout(tm); tm=setTimeout(dessiner,200); });
  }

  /* Finitions (1er déc. 2026) : les deux dernières cartes noires de la colonne redeviennent grises, avec une couleur ; « À propos… » devient un grand titre. */
  function finitions(){
    var cols={"flip-2022":"#2F6FD0","flip-referendums":"#0F6B63"};
    Object.keys(cols).forEach(function(id){ var f=document.getElementById(id); if(f){ f.classList.remove("is-dark"); f.style.setProperty("--a",cols[id]); f.style.removeProperty("--al"); } });
    var h=document.getElementById("h-mosaic");
    if(h&&!h.dataset.ok){ h.dataset.ok="1"; h.className="section-h"; h.textContent="À propos…"; }
  }
  finitions(); window.addEventListener("load",finitions); setTimeout(finitions,1500);

  fetch("retro.json",{cache:"no-store"}).then(function(r){ return r.ok?r.json():null; }).then(function(d){ if(d) build(d); }).catch(function(){});
})();
