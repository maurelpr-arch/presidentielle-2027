/* Repères de défilement.
   - « Faire défiler » : visible en haut de page, disparaît dès qu'on descend ; un clic mène aux deux colonnes.
   - « Plus de cartes » : visible tant que la colonne de droite n'est pas arrivée en bas.
   - Ordre des cartes à retourner : les plus importantes en haut, les plus secondaires en bas. */
(function(){
  "use strict";

  /* Ordre des cartes (identifiants de app.js). Les cartes sont rangées deux par deux ; l'ordre alterne les couleurs
     et les types d'information (chiffres, dates, institutions…) pour que deux cartes voisines ne se ressemblent pas.
     Une carte absente de cette liste (ajoutée plus tard dans app.js) reste à la fin, dans son ordre d'origine.
       1re ligne : candidatures · électeurs      2e : parrainages · 18 avril      3e : FAQ · présidents
       4e : gouvernements · législatives          5e : Assemblée · élection         6e : loi · résultats 2022
       7e : histoire · cohabitations              8e : référendums · Ve République  9e : 49.3 · Conseil constitutionnel
       10e : mandat présidentiel · motion de censure */
  var ORDRE=["candidats","electeurs","parrainages","dates","faq","presidents","gouvernements","legislatives",
             "assemblee","election","loi","2022","histoire","cohabitations","referendums","republique",
             "493","cc","president","motion"];
  var flipsBox=document.getElementById("flips");
  if(flipsBox){
    ORDRE.forEach(function(id){
      var carte=document.getElementById("flip-"+id);
      if(carte&&carte.parentNode===flipsBox)flipsBox.appendChild(carte);
    });
    /* les cartes non listées passent après les cartes classées, sans changer leur ordre relatif */
    Array.prototype.slice.call(flipsBox.children).forEach(function(c){
      var id=(c.id||"").replace(/^flip-/,"");
      if(c.id&&ORDRE.indexOf(id)===-1)flipsBox.appendChild(c);
    });
  }

  /* 30 nov. : les 8 premières cartes quittent la colonne de droite pour deux rangées de 4, insérées dans la page :
     la 1re juste après « L'agenda politique de la semaine » (avant la carte des rendez-vous), la 2e juste après la carte (avant la mosaïque).
     Les 12 autres restent dans la colonne qui défile. Quelques cartes ont un recto noir (texte en couleur et en blanc) : liste NOIRES, à ajuster ici.
     Le verso reste sur fond papier (contenu long : tableaux, cercles). */
  var RANG1=["candidats","electeurs","gouvernements","parrainages"], RANG2=["dates","legislatives","faq","presidents"];
  /* Rectos noirs : même modèle que la carte de l'édito (fond noir, filet du haut, chiffre et libellé en jaune, reste en blanc), même jaune. */
  var JAUNE="#FFC20E";
  var NOIRES={candidats:JAUNE,legislatives:JAUNE,"2022":JAUNE,referendums:JAUNE};
  Object.keys(NOIRES).forEach(function(id){
    var c=document.getElementById("flip-"+id);
    if(c){ c.classList.add("is-dark"); c.style.setProperty("--al",NOIRES[id]); }
  });
  function bloc(idT,titre,sous,ids){
    var sec=document.createElement("section"); sec.className="fr-bloc"; sec.setAttribute("aria-labelledby",idT);
    var h=document.createElement("h2"); h.className="section-h"; h.id=idT; h.textContent=titre;
    var p=document.createElement("p"); p.className="sub"; p.textContent=sous;
    var g=document.createElement("div"); g.className="flips flips-4";
    sec.appendChild(h); sec.appendChild(p); sec.appendChild(g);
    ids.forEach(function(id){ var c=document.getElementById("flip-"+id); if(c) g.appendChild(c); });
    return sec;
  }
  if(flipsBox){
    var b1=bloc("h-fr1","Cartes à retourner","Cliquez sur une carte pour la retourner : les candidats, les électeurs, les gouvernements et les parrainages.",RANG1);
    var b2=bloc("h-fr2","Cartes à retourner, la suite","Cliquez sur une carte pour la retourner : les dates du scrutin, les législatives, la FAQ de l’électeur et l’état des candidatures.",RANG2);
    var placed=false;
    var placer=function(){
      var m=document.querySelector("header.top .ag-map"); if(!m||placed) return !!placed;
      m.parentNode.insertBefore(b1,m); m.parentNode.insertBefore(b2,m.nextSibling); placed=true; return true;
    };
    if(!placer()){
      var mo=new MutationObserver(function(){ if(placer()) mo.disconnect(); });
      mo.observe(document.body,{childList:true,subtree:true});
      setTimeout(function(){
        mo.disconnect();
        if(!placed){ var ms=document.querySelector("section.mosaic"); if(ms){ ms.parentNode.insertBefore(b1,ms); ms.parentNode.insertBefore(b2,ms); placed=true; } }
      },10000);
    }
  }

  var cue=document.getElementById("scrollcue");
  var right=document.querySelector(".col-right");
  var more=document.getElementById("more");

  function updateCue(){
    if(!cue)return;
    var hide=window.scrollY>80;
    cue.classList.toggle("is-hidden",hide);
    cue.tabIndex=hide?-1:0;
    cue.setAttribute("aria-hidden",hide?"true":"false");
  }
  if(cue){
    cue.addEventListener("click",function(){
      var target=document.querySelector(".layout");
      var top=target?target.getBoundingClientRect().top+window.scrollY-12:window.innerHeight;
      window.scrollTo({top:top,behavior:"smooth"});
    });
    window.addEventListener("scroll",updateCue,{passive:true});
    updateCue();
  }

  function updateMore(){
    if(!right||!more)return;
    var scrollable=right.scrollHeight>right.clientHeight+8;
    var atEnd=right.scrollTop+right.clientHeight>=right.scrollHeight-12;
    more.classList.toggle("is-hidden",!scrollable||atEnd);
  }
  if(right&&more){
    right.addEventListener("scroll",updateMore,{passive:true});
    window.addEventListener("resize",updateMore);
    if(window.ResizeObserver){
      var ro=new ResizeObserver(updateMore);
      ro.observe(right);
      var flips=document.getElementById("flips");
      if(flips)ro.observe(flips);
    }
    updateMore();
    setTimeout(updateMore,600);
  }
})();
