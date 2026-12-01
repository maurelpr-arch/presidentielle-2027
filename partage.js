/* Partage : copie du lien, partage natif du téléphone (Instagram, Messages, etc.), partage d'un visuel.
   Les boutons WhatsApp, Facebook et E-mail sont de simples liens : ils marchent même sans ce script. */
(function(){
  var URL_SITE="https://maurelpr-arch.github.io/presidentielle-2027/";
  var TEXTE="Qui sera le prochain président ou la prochaine présidente de la République en 2027 ? Un site d’électeurs pour les électeurs, factuel et neutre.";
  var status=document.getElementById("share-status");
  function dire(m){ if(!status)return; status.textContent=m; clearTimeout(dire.t); dire.t=setTimeout(function(){status.textContent="";},4000); }

  /* Copier le lien */
  var copy=document.getElementById("copy-link"), champ=document.getElementById("share-url");
  function copier(){
    function ok(){ dire("Lien copié. Vous pouvez le coller où vous voulez."); }
    function repli(){
      try{ champ.focus(); champ.select(); champ.setSelectionRange(0,999); document.execCommand("copy")?ok():dire("Sélectionnez le lien puis copiez-le."); }
      catch(e){ dire("Sélectionnez le lien puis copiez-le."); }
    }
    if(navigator.clipboard&&window.isSecureContext){ navigator.clipboard.writeText(URL_SITE).then(ok,repli); } else repli();
  }
  if(copy) copy.addEventListener("click",copier);
  var copy2=document.getElementById("copy-link-2"); if(copy2) copy2.addEventListener("click",copier);
  if(champ) champ.addEventListener("focus",function(){champ.select();});

  /* Partage natif (surtout sur téléphone) : propose Instagram, Messages, Telegram, etc. */
  var nat=document.getElementById("native-share");
  if(nat&&navigator.share){
    nat.hidden=false;
    nat.addEventListener("click",function(){
      navigator.share({title:"Présidentielle 2027 : un site d’électeurs pour les électeurs",text:TEXTE,url:URL_SITE}).catch(function(){});
    });
  }

  /* Visuels : cache ceux qui ne se chargent pas, propose « Partager » si le téléphone sait envoyer une image */
  var items=document.querySelectorAll(".visuels li");
  Array.prototype.forEach.call(items,function(li){
    var img=li.querySelector("img");
    if(img) img.addEventListener("error",function(){ li.style.display="none"; });
    var b=li.querySelector("[data-share-img]");
    if(!b) return;
    b.hidden=true;
    if(!(navigator.share&&navigator.canShare&&window.fetch)) return;
    b.hidden=false;
    b.addEventListener("click",function(){
      var src=b.getAttribute("data-share-img");
      fetch(src).then(function(r){return r.blob();}).then(function(blob){
        var f=new File([blob],src.split("/").pop(),{type:blob.type||"image/jpeg"});
        if(navigator.canShare({files:[f]})) return navigator.share({files:[f],text:TEXTE+" "+URL_SITE});
        dire("Ce téléphone ne peut pas partager l’image directement : utilisez « Télécharger ».");
      }).catch(function(){});
    });
  });
})();

/* « Dans le rétro » : charge le carrousel des slogans de présidentielles (retro.js, retro.json, retro.css). */
(function(){ var s=document.createElement("script"); s.src="retro.js"; s.defer=true; document.body.appendChild(s); })();

/* Pied de page : le macaron du bandeau noir du haut (anneau, A et pastille jaunes ; mêmes règles CSS que .maj-macaron) remplace le « ? » couronné. */
(function(){
  var mk=document.querySelector(".brand-mark"), old=document.querySelector("footer.foot .foot-logo");
  if(!mk||!old) return;
  var c=mk.cloneNode(true);
  c.setAttribute("class","foot-logo maj-macaron");
  c.removeAttribute("role"); c.removeAttribute("aria-label"); c.setAttribute("aria-hidden","true"); c.setAttribute("focusable","false");
  old.parentNode.replaceChild(c,old);
})();

/* Compte à rebours graphique (1er déc., soir), dans la barre noire du haut : d'abord la fin des parrainages, ensuite le premier tour.
   Chaque échéance : le nombre de jours en grand (jaune), son libellé et sa date avec l'année, et une jauge du temps écoulé depuis le 1er septembre 2026
   (début de la chronologie du site). Calculé à l'ouverture de la page (heure de Paris). Ce script passe avant mosaic.js, dont l'ancien compte à rebours
   (ligne de texte) ne s'exécute plus dès qu'un élément .cd existe. */
(function(){
  var box=document.getElementById("majbox"); if(!box||box.querySelector(".cd")) return;
  var DEBUT=Date.UTC(2026,8,1);
  var j=new Intl.DateTimeFormat("fr-CA",{timeZone:"Europe/Paris"}).format(new Date()).split("-");
  var auj=Date.UTC(+j[0],+j[1]-1,+j[2]);
  var ECH=[{d:Date.UTC(2027,2,12),t:"Fin des parrainages",q:"12 mars 2027, 18 h"},{d:Date.UTC(2027,3,18),t:"Premier tour",q:"18 avril 2027"}];
  var h="";
  ECH.forEach(function(e){
    var n=Math.round((e.d-auj)/864e5); if(n<0) return;
    var part=Math.max(0,Math.min(100,Math.round((auj-DEBUT)/(e.d-DEBUT)*100)));
    var grand=n===0?"Aujourd’hui":(n===1?"Demain":String(n));
    h+='<div class="cd-t"><div class="cd-n"><b>'+grand+'</b>'+(n>1?'<span>jours</span>':'')+'</div><div class="cd-l"><strong>'+e.t+'</strong><span>'+e.q+'</span></div>'+
       '<i class="cd-bar" role="img" aria-label="'+part+' % du temps écoulé depuis le 1er septembre 2026"><u style="width:'+part+'%"></u></i></div>';
  });
  if(!h) return;
  var st=document.createElement("style");
  st.textContent='html body header.top>#majbox .cd{grid-column:2;display:flex;flex-wrap:wrap;gap:12px 32px;margin:8px 0 0;color:#fff}'+
    'html body header.top>#majbox .cd .cd-t{flex:1 1 250px;min-width:0;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:14px;align-items:center}'+
    'html body header.top>#majbox .cd .cd-n{display:flex;align-items:baseline;gap:6px;color:#FFC20E}'+
    'html body header.top>#majbox .cd .cd-n b{font:600 46px/1 var(--display,Georgia,serif);letter-spacing:-.01em}'+
    'html body header.top>#majbox .cd .cd-n span{font:700 12px/1 var(--body,sans-serif);letter-spacing:.1em;text-transform:uppercase}'+
    'html body header.top>#majbox .cd .cd-l strong{display:block;font:700 15px/1.25 var(--body,sans-serif);color:#fff}'+
    'html body header.top>#majbox .cd .cd-l span{display:block;font:400 14px/1.3 var(--body,sans-serif);color:rgba(255,255,255,.82)}'+
    'html body header.top>#majbox .cd .cd-bar{grid-column:1/-1;display:block;height:6px;margin-top:8px;border-radius:3px;background:rgba(255,255,255,.25);overflow:hidden}'+
    'html body header.top>#majbox .cd .cd-bar u{display:block;height:100%;background:#FFC20E;text-decoration:none}';
  document.head.appendChild(st);
  var p=document.createElement("div"); p.className="cd"; p.innerHTML=h;
  box.appendChild(p);
})();
