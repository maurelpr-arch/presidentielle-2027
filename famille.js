/* Famille de sites de Pierre Maurel : sceau, menu des trois sites, carte « Qui fait ce site ? ».
   Ajouté après le reste de la page ; ne modifie ni les données ni les autres scripts. */
(function(){
  "use strict";
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}

  /* 1. Bandeau : sceau à gauche, menu des trois sites à droite */
  var header=document.querySelector("header.top");
  if(header&&!document.querySelector(".famille-bar")){
    var bar=el("div","famille-bar");
    var seal=el("a","seal");seal.href="https://lattrape-reves.com/";seal.setAttribute("aria-label","Pierre Maurel, citizen développeur : voir L’attrape-rêves");
    var img=document.createElement("img");img.src="sceau-pierre-maurel.svg";img.alt="Sceau Pierre Maurel, citizen développeur";img.width=84;img.height=84;
    img.onerror=function(){seal.remove()};
    seal.appendChild(img);
    var nav=el("nav","famille-nav");nav.setAttribute("aria-label","Les sites de Pierre Maurel");
    var a1=el("a",null,"L’attrape-rêves");a1.href="https://lattrape-reves.com/";
    var a2=el("a",null,"L’Agenda Politique");a2.href="./";a2.setAttribute("aria-current","page");
    var a3=el("span","bientot","Sooon! · bientôt");
    nav.appendChild(a1);nav.appendChild(a2);nav.appendChild(a3);
    bar.appendChild(seal);bar.appendChild(nav);
    header.insertBefore(bar,header.firstChild);
  }

  /* 2. Carte à retourner « Qui fait ce site ? », avant le pied de page */
  var foot=document.querySelector("footer.foot");
  if(foot&&!document.querySelector(".signature")){
    var wrap=el("section","signature");wrap.setAttribute("aria-label","Qui fait ce site ?");
    var card=el("button","sig-card");card.type="button";
    card.setAttribute("aria-label","Qui fait ce site ? Retourner la carte");

    var front=el("div","sig-face");
    var ph=document.createElement("img");ph.className="sig-photo";ph.src="photomaton-signature.png";
    ph.alt="Photomaton : deux portraits de Pierre Maurel en noir et blanc, un autre déchiré, et le symbole de Claude";
    ph.onerror=function(){ph.remove()};
    var txt=el("div","sig-txt");
    txt.appendChild(el("div","sig-k","Qui fait ce site ?"));
    txt.appendChild(el("p","sig-t","Pierre Maurel, en dyade avec Claude"));
    txt.appendChild(el("div","sig-s","Citizen développeur"));
    txt.appendChild(el("span","sig-go","RETOURNER →"));
    front.appendChild(ph);front.appendChild(txt);

    var back=el("div","sig-face");back.hidden=true;
    var bt=el("div","sig-txt");
    bt.appendChild(el("div","sig-k","L’Agenda Politique · comment on travaille ensemble"));
    var p=el("p","sig-p");
    function b(t){var x=document.createElement("b");x.textContent=t;return x}
    p.appendChild(document.createTextNode("L’Agenda Politique est un site d’électeur pour les électeurs. "));
    p.appendChild(b("Pierre"));
    p.appendChild(document.createTextNode(" choisit ce qui compte, fixe un ton neutre et factuel, et valide chaque mise en ligne. "));
    p.appendChild(b("Claude"));
    p.appendChild(document.createTextNode(", l’assistant d’intelligence artificielle d’Anthropic, écrit le code, cherche les dates et les sources, et prépare la mise à jour de chaque matin. Pierre relit et tranche. Chaque information renvoie à sa source : à vous de vérifier."));
    bt.appendChild(p);
    bt.appendChild(el("span","sig-go","← RETOURNER"));
    back.appendChild(bt);

    card.appendChild(front);card.appendChild(back);
    card.addEventListener("click",function(){
      var f=!front.hidden;front.hidden=f;back.hidden=!f;
      card.setAttribute("aria-label",f?"Qui fait ce site ? Retourner la carte":"Retourner la carte");
    });
    wrap.appendChild(card);
    foot.parentNode.insertBefore(wrap,foot);
  }
})();
