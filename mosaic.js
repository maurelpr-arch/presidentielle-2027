/* Mosaïque : aperçus des visuels de promotion. Les images JPG de partage/ n'existent pas encore : chaque visuel est une petite page HTML (partage/visuel-*.html)
   affichée en aperçu réduit (iframe mise à l'échelle, visuel entier visible, centré sur fond papier). Quand les JPG auront été exportés dans partage/, remplacer ces aperçus par les images. */
(function(){
  var MAP={
    "visuel-carre-1-la-question":["visuel-semainier-carre","Le semainier","carré",1080,1080,"Carré 1:1 · Instagram, Facebook, WhatsApp"],
    "visuel-carre-2-500-parrainages":["visuel-chronologie-carre","La chronologie","carré",1080,1080,"Carré 1:1 · Instagram, Facebook, WhatsApp"],
    "visuel-carre-3-les-dates":["visuel-cartes-portrait","Les cartes à retourner","portrait",1080,1350,"Portrait 4:5 · Instagram, Facebook"],
    "visuel-story-vertical":["visuel-story-vertical","Story verticale","vertical",1080,1920,"Vertical 9:16 · stories Instagram et Facebook, statut WhatsApp"],
    "visuel-facebook-paysage":["visuel-facebook-paysage","Publication Facebook","paysage",1200,630,"Paysage 1,9:1 · Facebook, LinkedIn"]
  };
  var X=["visuel-x-paysage","Le site sur X","paysage",1600,900,"Paysage 16:9 · X"];
  /* 30 nov. : la mosaïque passe de 9 à 6 cartes. Les cartes image Facebook et X prennent la 2e et la 3e place (à la place du semainier et de la chronologie, qui restent dans la fenêtre « Des visuels prêts à publier ») ; la story verticale n'a plus de carte. */
  var CARTE={"visuel-carre-1-la-question":MAP["visuel-facebook-paysage"],"visuel-carre-2-500-parrainages":X};
  Array.prototype.forEach.call(document.querySelectorAll("#partager li.mo-img"),function(li){
    var im=li.querySelector("img"), a=li.querySelector(".mo-dl"), kk=key(im?im.getAttribute("src"):(a?a.getAttribute("href"):""));
    if(kk==="visuel-story-vertical"||kk==="visuel-facebook-paysage") li.parentNode.removeChild(li);
  });
  function key(src){ var m=/partage\/([^\/?#]+)\.jpg/.exec(src||""); return m?m[1]:""; }
  function frame(v){
    var f=document.createElement("iframe"); f.className="pv"; f.src="partage/"+v[0]+".html"; f.title="Visuel « "+v[1]+" »";
    f.setAttribute("data-w",v[3]); f.setAttribute("data-h",v[4]); f.setAttribute("loading","lazy"); f.tabIndex=-1; f.setAttribute("scrolling","no");
    f.style.cssText="position:absolute;left:0;top:0;border:0;transform-origin:0 0;pointer-events:none;background:#E4E4DF";
    return f;
  }
  function fit(f){
    var p=f.parentNode, w=+f.getAttribute("data-w"), h=+f.getAttribute("data-h"), pw=p.clientWidth, ph=p.clientHeight; if(!pw||!ph) return;
    var sc=Math.min(pw/w,ph/h); f.style.width=w+"px"; f.style.height=h+"px";
    f.style.transform="translate("+((pw-w*sc)/2)+"px,"+((ph-h*sc)/2)+"px) scale("+sc+")";
  }
  function put(pic,v){
    pic.textContent=""; pic.style.background="#E4E4DF"; var f=frame(v); pic.appendChild(f);
    if(window.ResizeObserver){ new ResizeObserver(function(){ fit(f); }).observe(pic); }
    fit(f);
  }
  /* Cartes de la mosaïque */
  var cards=document.querySelectorAll("#partager li.mo-img"), last=null;
  Array.prototype.forEach.call(cards,function(li){
    var im=li.querySelector("img"), a=li.querySelector(".mo-dl"), kk=key(im?im.getAttribute("src"):(a?a.getAttribute("href"):"")), v=CARTE[kk]||MAP[kk];
    if(!v) return;
    put(li.querySelector(".mo-pic"),v);
    if(a){ a.removeAttribute("download"); a.href="partage/"+v[0]+".html"; a.target="_blank"; a.rel="noopener"; a.textContent=v[1]+" · Voir ↗"; }
    var k=li.querySelector(".mo-kick"); if(k) k.textContent="Visuel · "+v[2];
    last=li;
  });
  /* Liste détaillée (fenêtre « Des visuels prêts à publier ») */
  var items=document.querySelectorAll("#mo-visuels .visuels > li"), lastLi=null;
  Array.prototype.forEach.call(items,function(li){
    var im=li.querySelector("img"), v=MAP[key(im?im.getAttribute("src"):"")]; if(!v) return;
    var w=document.createElement("div"); w.className="pv-wrap"; w.style.cssText="position:relative;overflow:hidden;width:100%;aspect-ratio:"+v[3]+"/"+v[4]+";background:#E4E4DF";
    im.parentNode.replaceChild(w,im); put(w,v);
    var cap=li.querySelector(".cap"); if(cap){ cap.textContent=v[1]; var s=document.createElement("small"); s.textContent=v[5]; cap.appendChild(s); }
    var acts=li.querySelector(".acts"); if(acts){ acts.textContent=""; var b=document.createElement("a"); b.className="sbtn"; b.href="partage/"+v[0]+".html"; b.target="_blank"; b.rel="noopener"; b.textContent="Voir en grand"; acts.appendChild(b); }
    lastLi=li;
  });
  if(lastLi){
    var c2=lastLi.cloneNode(true), w2=c2.querySelector(".pv-wrap"), b2=c2.querySelector(".sbtn");
    lastLi.parentNode.insertBefore(c2,lastLi.nextSibling); w2.style.aspectRatio=X[3]+"/"+X[4]; put(w2,X);
    c2.querySelector(".cap").firstChild.nodeValue=X[1]; c2.querySelector(".cap small").textContent=X[5]; b2.href="partage/"+X[0]+".html";
  }
  /* Cartes texte remplies d'entrée de jeu (30 nov.) : le texte visible remplit la carte, « Lire la suite » ouvre le reste. */
  var TEXTES={
    "mo-concepteur":"Pierre Maurel, électeur français comme les autres, sans parti ni appartenance politique, habitant du 20e arrondissement de Paris. Consultant indépendant en communication et relations presse depuis 2011, il a conçu ce site pour aider chacun à s’y retrouver dans la présidentielle de 2027, sans parti pris.",
    "mo-partage":"Ce site est fait pour circuler : envoyez-le à vos proches, à votre famille, à vos collègues. Un clic suffit pour l’envoyer par WhatsApp, Facebook ou e-mail, copier le lien ou l’ouvrir dans une autre application. Pour Instagram, téléchargez un visuel et collez l’adresse du site dans votre bio ou votre story.",
    "mo-visuels":"Six visuels prêts à publier, à télécharger avec le lien du site : le semainier, la chronologie, les cartes à retourner, une story verticale, une publication Facebook et une image pour X. Instagram ne permet pas de partager un lien depuis un site : publiez le visuel dans l’application, puis collez l’adresse dans votre bio."
  };
  Object.keys(TEXTES).forEach(function(id){ var b=document.querySelector('.mo-more[data-open="'+id+'"]'), s=b&&b.parentNode.querySelector(".mo-sub"); if(s) s.textContent=TEXTES[id]; });
})();

/* Édito de la semaine en carte à retourner : si edito.json contient "suite" (liste de paragraphes), la carte reçoit un bouton « Lire la suite » qui ouvre le texte complet dans une fenêtre,
   comme les autres cartes. La carte est créée par agenda.js après le chargement de edito.json : on l'attend. */
(function(){
  if(!window.fetch||!document.createElement("dialog").showModal) return;
  fetch("edito.json",{cache:"no-cache"}).then(function(r){return r.json();}).then(function(j){
    if(!j||!j.suite||!j.suite.length) return;
    function attach(){
      var li=document.querySelector(".ag-edito"); if(!li) return false;
      if(li.querySelector(".mo-more")) return true;
      var b=document.createElement("button"); b.type="button"; b.className="mo-more"; b.textContent="Lire la suite";
      var sig=li.querySelector(".ag-edito-sig"); li.insertBefore(b,sig||null);
      var dlg=document.createElement("dialog"); dlg.className="mo-dialog"; dlg.setAttribute("aria-labelledby","ed-dt");
      var hd=document.createElement("div"); hd.className="mo-dh";
      var h=document.createElement("h2"); h.id="ed-dt"; h.textContent=j.titre||j.kick||"L’édito de la semaine";
      var x=document.createElement("button"); x.type="button"; x.className="mo-x"; x.textContent="Fermer";
      hd.appendChild(h); hd.appendChild(x);
      var bd=document.createElement("div"); bd.className="mo-db";
      [j.texte].concat(j.suite).forEach(function(t){ if(!t) return; var p=document.createElement("p"); p.textContent=t; bd.appendChild(p); });
      if(j.signe){ var s=document.createElement("p"); s.className="ag-edito-sig"; s.textContent=j.signe; bd.appendChild(s); }
      dlg.appendChild(hd); dlg.appendChild(bd); document.body.appendChild(dlg);
      b.addEventListener("click",function(){ dlg.showModal(); dlg.scrollTop=0; });
      x.addEventListener("click",function(){ dlg.close(); });
      dlg.addEventListener("click",function(e){ if(e.target===dlg) dlg.close(); });
      dlg.addEventListener("close",function(){ b.focus(); });
      return true;
    }
    if(attach()) return;
    var mo=new MutationObserver(function(){ if(attach()) mo.disconnect(); });
    mo.observe(document.body,{childList:true,subtree:true});
    setTimeout(function(){ mo.disconnect(); },15000);
  }).catch(function(){});
})();

/* Menu du haut : lien « La carte » (la carte des rendez-vous est construite par agenda.js, son titre porte l'id h-agmap), placé après « La semaine ». */
(function(){
  var first=document.querySelector(".tn-links li"); if(!first||document.querySelector('.tn-links a[href="#h-agmap"]')) return;
  var li=document.createElement("li"), a=document.createElement("a");
  a.href="#h-agmap"; a.textContent="La carte"; li.appendChild(a);
  first.parentNode.insertBefore(li,first.nextSibling);
})();

/* Bandeau défilant sous la barre noire (façon dépêches) : le texte de présentation du site défile doucement ; il se met en pause au survol
   et reste fixe (texte entier) si le visiteur a demandé moins d'animations. La phrase courte d'index.html sert de repli sans JavaScript. */
(function(){
  var p=document.querySelector("p.pitch"); if(!p) return;
  var TXT="L’Agenda Politique, c’est l’élection présidentielle de 2027 jour après jour, en un coup d’œil. L’agenda de la semaine : les réunions publiques des candidats, les séances du Parlement et une information internationale chaque jour. La carte : où se jouent les rendez-vous des candidats cette semaine. L’édito de la semaine. La chronologie de septembre 2026 à juin 2027 : dates clés, parrainages, deux tours de scrutin. Les cartes à retourner : candidats par courant politique, règles du vote, institutions, gouvernements. Actualisé chaque matin, avec ses sources, factuel et neutre : un site d’électeurs pour les électeurs.";
  p.textContent=""; p.className="pitch ticker"; p.setAttribute("aria-label",TXT);
  var lab=document.createElement("span"); lab.className="tk-label"; lab.setAttribute("aria-hidden","true"); lab.textContent="À découvrir :";
  var view=document.createElement("span"); view.className="tk-view"; view.setAttribute("aria-hidden","true");
  var tr=document.createElement("span"); tr.className="tk-track";
  for(var i=0;i<2;i++){ var s=document.createElement("span"); s.textContent=TXT; tr.appendChild(s); }
  view.appendChild(tr); p.appendChild(lab); p.appendChild(view);
  function speed(){ var w=tr.scrollWidth/2; tr.style.setProperty("--tkd",Math.max(40,Math.round(w/55))+"s"); }
  speed(); window.addEventListener("resize",speed);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(speed);
})();

/* Mosaïque : le bouton « Lire la suite » ouvre le contenu complet dans une fenêtre (les boutons de partage gardent leur fonctionnement). */
(function(){
  /* Carte « Le site » (colonne à droite de la carte) : le début du texte complet remplit la carte, « Lire la suite » ouvre le reste. */
  (function(){ var ob=document.querySelector('.mo-more[data-open="mo-edito"]'), full=document.getElementById("mo-edito"), p=full&&full.querySelector("p"), sub=ob&&ob.parentNode.querySelector(".mo-sub"); if(p&&sub) sub.textContent=p.textContent; })();
  var btns=document.querySelectorAll(".mo-more");
  Array.prototype.forEach.call(document.querySelectorAll("[data-goto]"),function(g){ g.addEventListener("click",function(){ var b=document.querySelector('.mo-more[data-open="'+g.getAttribute("data-goto")+'"]'); if(b) b.click(); }); });
  if(!btns.length||!document.createElement("dialog").showModal) return;
  var dlg=document.createElement("dialog");
  dlg.className="mo-dialog"; dlg.setAttribute("aria-labelledby","mo-dt");
  dlg.innerHTML='<div class="mo-dh"><h2 id="mo-dt"></h2><button type="button" class="mo-x">Fermer</button></div><div class="mo-db"></div>';
  document.body.appendChild(dlg);
  var titre=dlg.querySelector("#mo-dt"), corps=dlg.querySelector(".mo-db"), noeud=null, maison=null, ouvreur=null;
  function ouvrir(b){
    var n=document.getElementById(b.getAttribute("data-open")); if(!n) return;
    noeud=n; maison=n.parentNode; ouvreur=b;
    titre.textContent=b.getAttribute("data-title")||"";
    n.hidden=false; corps.appendChild(n);
    dlg.showModal(); dlg.scrollTop=0;
  }
  dlg.addEventListener("close",function(){
    if(noeud){ noeud.hidden=true; maison.appendChild(noeud); noeud=null; }
    if(ouvreur) ouvreur.focus();
  });
  dlg.querySelector(".mo-x").addEventListener("click",function(){ dlg.close(); });
  dlg.addEventListener("click",function(e){ if(e.target===dlg) dlg.close(); });
  Array.prototype.forEach.call(btns,function(b){ b.addEventListener("click",function(){ ouvrir(b); }); });
})();

/* Compte à rebours (30 nov.) : ligne fixe, jaune, dans la barre noire du haut ; calculée à l'ouverture de la page (jours restants, heure de Paris). */
(function(){
  var box=document.getElementById("majbox"); if(!box||box.querySelector(".cd")) return;
  function jours(a){ // nombre de jours entre aujourd'hui (Paris) et la date a "AAAA-MM-JJ"
    var j=new Intl.DateTimeFormat("fr-CA",{timeZone:"Europe/Paris"}).format(new Date()).split("-");
    return Math.round((Date.UTC(+a.slice(0,4),+a.slice(5,7)-1,+a.slice(8,10))-Date.UTC(+j[0],+j[1]-1,+j[2]))/864e5);
  }
  function mot(n){ return n===0?"aujourd’hui":(n===1?"demain":"dans "+n+" jours"); }
  var t1=jours("2027-04-18"), t2=jours("2027-03-12"), parts=[];
  if(t2>=0) parts.push("<b>Fin des parrainages</b> "+mot(t2)+" (12 mars, 18 h)");
  if(t1>=0) parts.push("<b>Premier tour</b> "+mot(t1)+" (18 avril)");
  if(!parts.length) return;
  var p=document.createElement("p"); p.className="cd"; p.innerHTML=parts.reverse().join(" · ");
  box.appendChild(p);
})();

/* Rangée « Ce qui a changé cette semaine » (30 nov.) : 3 ou 4 cartes au format des cartes à retourner (sans verso), alignées sous le semainier, avant la 1re rangée de cartes à retourner.
   1 à 2 cartes « Nouveau » + 1 à 2 cartes « À suivre » ; s'il n'y en a que 3, la 4e est une carte de promotion du site. Données : semaine.json. */
(function(){
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function srcs(e){ var a=e.src||(e.u?[{s:e.s,u:e.u}]:[]); if(!a.length) return ""; return "Source"+(a.length>1?"s":"")+" : "+a.map(function(x){ return '<a href="'+esc(x.u)+'" target="_blank" rel="noopener">'+esc(x.s||"lien")+"</a>"; }).join(" · "); }
  function carte(e,lib,accent){
    return '<article class="flip sem-flip" style="--a:'+accent+'"><div class="face front"><span class="fig">'+esc(e.d)+'</span><span class="figl">'+lib+'</span><span class="ft">'+esc(e.h||"")+'</span><span class="fteaser">'+esc(e.t)+'</span><span class="fhint">'+srcs(e)+'</span></div></article>';
  }
  fetch("semaine.json",{cache:"no-store"}).then(function(r){ return r.ok?r.json():null; }).then(function(d){
    if(!d) return;
    var n=(d.nouveau||[]).slice(0,2), s=(d.asuivre||[]).slice(0,2);
    if(!n.length&&!s.length) return;
    var h=n.map(function(e){ return carte(e,"Nouveau","#0B3D91"); }).concat(s.map(function(e){ return carte(e,"À suivre","#2F6FD0"); }));
    if(h.length<4) h.push('<article class="flip sem-flip is-dark" style="--a:#FFC20E;--al:#FFC20E"><div class="face front"><span class="fig">Chaque jour</span><span class="figl">le site se met à jour</span><span class="ft">Un site d’électeur, pour les électeurs</span><span class="fteaser">Agenda, carte, chronologie : tout est sourcé. Faites-le connaître autour de vous.</span><span class="fhint"><a href="#partager">Partager le site</a></span></div></article>');
    var sec=document.createElement("section"); sec.className="sem-bloc"; sec.setAttribute("aria-labelledby","h-sem");
    var t='<h2 class="section-h" id="h-sem">'+esc(d.titre||"Ce qui a changé cette semaine")+'</h2>';
    if(d.sous) t+='<p class="sub">'+esc(d.sous)+'</p>';
    sec.innerHTML=t+'<div class="flips flips-4">'+h.join("")+'</div>';
    var placed=false;
    function placer(){
      var b1=document.getElementById("h-fr1"); if(!b1||placed) return placed;
      var x=b1.closest("section")||b1; x.parentNode.insertBefore(sec,x); placed=true; return true;
    }
    if(!placer()){
      var mo=new MutationObserver(function(){ if(placer()) mo.disconnect(); });
      mo.observe(document.body,{childList:true,subtree:true});
      setTimeout(function(){ mo.disconnect(); if(!placed){ var ms=document.querySelector("section.mosaic"); if(ms) ms.parentNode.insertBefore(sec,ms); } },10000);
    }
  }).catch(function(){});
})();

/* Menu fixe (30 nov.) : quand le menu du haut sort de l'écran en défilant vers le bas, une barre fixe reprend les mêmes liens en haut de la fenêtre. Elle se range dès qu'on remonte. */
(function(){
  var nav=document.querySelector(".topnav"), ul=document.querySelector(".tn-links"), brand=document.querySelector(".brand"); if(!nav||!ul||!brand) return;
  var bar=document.createElement("nav"); bar.className="stickbar"; bar.setAttribute("aria-hidden","true");
  var c=ul.cloneNode(true); c.className="sb-links";
  Array.prototype.forEach.call(c.querySelectorAll("a"),function(a){ a.tabIndex=-1; });
  bar.appendChild(c); document.body.appendChild(bar);
  function place(){ var r=brand.getBoundingClientRect(); bar.style.paddingLeft=Math.max(12,r.left)+"px"; bar.style.paddingRight=Math.max(12,document.documentElement.clientWidth-r.right)+"px"; }
  function upd(){ bar.classList.toggle("on",nav.getBoundingClientRect().bottom<0); }
  place(); upd();
  window.addEventListener("scroll",upd,{passive:true}); window.addEventListener("resize",function(){ place(); upd(); });
})();

/* Deux cartes à retourner de plus (30 nov.), créées ici (sans toucher à app.js) avec le même gabarit et le même comportement que les autres :
   - « Où en sont les candidatures ? » : 4e carte de la rangée 2 (la carte « présidents » passe dans la colonne de droite) ; une seule source datée (LCP, 23 nov.) ;
   - « Pourquoi les chiffres ne sont pas les mêmes ? » : en tête de la colonne de droite ; compare les comptages des différentes sources.
   Les sources se contredisent sur les statuts : on n'affiche que des faits attribués, avec leur date. */
(function(){
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  var GRP=[
    ["Déclarés, attendus sur la ligne de départ",["Nathalie Arthaud","Jean-Luc Mélenchon","Fabien Roussel","Raphaël Glucksmann","Éric Zemmour","Marine Le Pen (en attente de la décision sur son pourvoi en cassation)","Dominique de Villepin (officialisé le 20 novembre)"]],
    ["Déclarés, présence jugée incertaine (bloc central et droite)",["Gabriel Attal","Édouard Philippe","Bruno Retailleau","David Lisnard"]],
    ["Ont exprimé leurs ambitions",["Marine Tondelier (vote des militants le 13 décembre)","Delphine Batho","Karim Bouamrane","Gilles Platret","Olivier Becht"]],
    ["Candidatures annoncées",["Nicolas Dupont-Aignan","Florian Philippot","François Asselineau","Selma Labib","Mira Markovic","Jean Lassalle","Francis Lalanne","Anasse Kazib"]],
    ["Personnalités de la société civile",["Natacha Polony","Teddy Riner"]],
    ["N’ont pas encore officialisé leur choix",["Xavier Bertrand (décision d’ici fin 2026)","François Hollande (attend janvier)","Thierry Breton","Élisabeth Borne","Bruno Le Maire","Christine Lagarde","Matthieu Pigasse"]],
    ["Autres personnalités annoncées",["Clara Egger","Antoine Mikolajczak","Juan Branco","Augustin Billetdoux","Joël Chevé","Christian Collovati","Sylvain Durif","Jean-François Legendre","Benoît Mathieu","Manolo Mlekuz","Erwan Rohou"]]
  ];
  function backStatuts(){
    var g=GRP.map(function(x){ return '<div class="cgroup"><h4><i></i>'+esc(x[0])+' <span>'+x[1].length+'</span></h4><div class="chips">'+x[1].map(function(n){ return '<div class="chip"><b>'+esc(n)+'</b></div>'; }).join("")+'</div></div>'; }).join("");
    return '<p>Le point selon <b>une seule source, datée</b> : LCP, article du 10 novembre 2026 mis à jour le 23 novembre. Le classement est celui de LCP, pas le nôtre.</p>'+g+
      '<p class="note" style="margin-top:12px">LCP ne signale aucun renoncement ou retrait. Notre chronologie mentionne en revanche le retrait de François Ruffin le 21 novembre : les sources divergent, à vérifier. Ce classement diffère de celui de Poligraph (32 candidatures, carte « Les courants politiques »). Source : <a href="https://lcp.fr/actualites/presidentielle-2027-la-liste-des-candidats-declares-et-potentiels-444932" target="_blank" rel="noopener">LCP</a>.</p>';
  }
  function backChiffres(){
    return '<p>Il n’existe pas de liste officielle avant la mi-mars 2027. Chaque média ou base de données compte à sa façon.</p>'+
      '<ul><li><b>25</b> candidats référencés : <a href="https://votons-2027.fr/candidats" target="_blank" rel="noopener">votons-2027.fr</a>, avec leur statut (déclaré ou pressenti).</li>'+
      '<li><b>26</b> « déjà déclarés » et une trentaine de prétendants : <a href="https://lcp.fr/actualites/presidentielle-2027-la-liste-des-candidats-declares-et-potentiels-444932" target="_blank" rel="noopener">LCP</a>, mis à jour le 23 novembre. Les noms cités, tous statuts confondus, sont plus nombreux (44 selon notre décompte).</li>'+
      '<li><b>32</b> candidatures annoncées : Poligraph, au 22 novembre. C’est le chiffre retenu par ce site.</li>'+
      '<li><b>38</b> candidatures : franceinfo, au 24 novembre.</li>'+
      '<li><b>51</b> personnalités suivies, avec cinq statuts possibles (déclarée, en primaire, pressentie, empêchée, renoncement) : <a href="https://www.data.gouv.fr/datasets/candidatures-a-lelection-presidentielle-2027-statuts-sources" target="_blank" rel="noopener">jeu de données 2027etmoi sur data.gouv.fr</a>, mis à jour le 20 novembre.</li></ul>'+
      '<p><b>Pourquoi l’écart ?</b></p><ul><li>Compter les seuls déclarés, ou aussi les pressentis et ceux qui attendent un vote interne ou une primaire.</li><li>Inclure ou non les petites candidatures et les personnalités de la société civile.</li><li>La date : des candidatures s’ajoutent, d’autres sont retirées.</li></ul>'+
      '<p class="note">Ce qui compte vraiment : les <b>500 parrainages</b> d’élus à réunir avant le 12 mars 2027, 18 h. Douze candidats y étaient parvenus en 2022.</p>';
  }
  var CARTES=[
    {id:"statuts",fig:"26",figl:"déjà déclarés, selon LCP",title:"Où en sont les candidatures ?",teaser:"Déclarés, ambitions exprimées, pas encore officialisés : le point selon une source datée.",accent:"#2F6FD0",back:backStatuts},
    {id:"chiffres",fig:"25 à 51",figl:"selon qui compte",title:"Pourquoi les chiffres ne sont pas les mêmes ?",teaser:"Cinq sources, cinq décomptes : ce que chacun compte et à quelle date.",accent:"#7A5C00",back:backChiffres}
  ];
  function creer(f){
    var el=document.createElement("article"); el.className="flip"; el.id="flip-"+f.id; el.style.setProperty("--a",f.accent);
    el.innerHTML='<div class="flip-inner"><div class="face front"><button type="button" class="front-btn" aria-expanded="false" aria-controls="back-'+f.id+'"><span class="fig">'+esc(f.fig)+'</span><span class="figl">'+esc(f.figl)+'</span><span class="ft">'+esc(f.title)+'</span><span class="fteaser">'+esc(f.teaser)+'</span><span class="fhint">Retourner la carte</span></button></div><div class="face back" id="back-'+f.id+'" role="region" aria-label="'+esc(f.title)+'"><div class="bh"><h3>'+esc(f.title)+'</h3><button type="button" class="close">Retour</button></div><div class="bb">'+f.back()+'</div></div></div>';
    var front=el.querySelector(".front"), back=el.querySelector(".back"), fb=el.querySelector(".front-btn"), cl=el.querySelector(".close");
    back.inert=true; back.setAttribute("aria-hidden","true");
    function set(open,quiet){
      if(open) Array.prototype.forEach.call(document.querySelectorAll(".flip.is-flipped"),function(o){ if(o!==el){ var c=o.querySelector(".close"); if(c) c.click(); } });
      el.classList.toggle("is-flipped",open); fb.setAttribute("aria-expanded",open?"true":"false");
      front.inert=open; back.inert=!open; front.setAttribute("aria-hidden",open?"true":"false"); back.setAttribute("aria-hidden",open?"false":"true");
      if(quiet) return;
      setTimeout(function(){ if(open){ try{ el.scrollIntoView({block:"nearest",behavior:"smooth"}); }catch(e){} cl.focus({preventScroll:true}); } else { fb.focus({preventScroll:true}); } },open?320:80);
    }
    fb.addEventListener("click",function(){ set(true); }); cl.addEventListener("click",function(){ set(false); });
    el.addEventListener("keydown",function(e){ if(e.key==="Escape"&&el.classList.contains("is-flipped")) set(false); });
    return el;
  }
  var done=false;
  function installer(force){
    if(done) return true;
    var box=document.getElementById("flips"), pres=document.getElementById("flip-presidents"), rang=document.getElementById("h-fr2");
    if(!box||!pres||(!rang&&!force)) return false;
    var a=creer(CARTES[0]), b=creer(CARTES[1]);
    if(rang&&pres.parentNode!==box){ pres.parentNode.insertBefore(a,pres); box.insertBefore(pres,box.firstChild); } /* rangée 2 : statuts à la place de « présidents » */
    else { box.insertBefore(a,box.firstChild); }
    box.insertBefore(b,box.firstChild);
    done=true; return true;
  }
  if(!installer(false)){
    var mo=new MutationObserver(function(){ if(installer(false)) mo.disconnect(); });
    mo.observe(document.body,{childList:true,subtree:true});
    setTimeout(function(){ mo.disconnect(); installer(true); },10000);
  }
})();
