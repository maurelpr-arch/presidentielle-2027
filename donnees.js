/* Données qui changent : chronologie, dates clés, candidats, Assemblée, sources.
   Fichier modifié par la mise à jour quotidienne. Le reste du site est dans app.js. */
var META={
  assemblyDate:"25 novembre 2026",
  candDate:"16 décembre",
  candSource:"Poligraph au 16 décembre 2026 (les décomptes varient selon les sources)"
};
var TAGS={cand:["Candidature","#A4401F"],inst:["Institutionnel","#0B3D91"],parti:["Primaire / parti","#5B3F8C"],parr:["Parrainages","#0F6B63"],scrutin:["Scrutin","#9B1C1C"],leg:["Dissolution / législatives","#7A5C00"]};
var M=function(l){return {t:"m",label:l}};
var E=function(date,k,title,detail,o){return {t:"e",date:date,k:k,title:title,detail:detail,major:!!(o&&o.major),re:!!(o&&o.re)}};
var EVENTS=[
M("Septembre 2026"),
E("6 sept.","cand","Fabien Roussel (PCF)","Sa candidature est validée par le Parti communiste français.",{re:1}),
E("17 sept.","cand","Éric Zemmour (Reconquête)","Deuxième candidature à la présidentielle, après les 7 % de 2022.",{re:1}),
E("19 sept.","cand","Nicolas Dupont-Aignan (Debout la France)","Déclaration de candidature.",{re:1}),
E("24 sept.","leg","Macron écarte une nouvelle dissolution","Le chef de l’État estime qu’une dissolution à sept mois du scrutin bloquerait le prochain président. Des conseillers l’avaient évoquée dans la presse."),
E("24 sept.","cand","Olivier Becht (sans étiquette)","Annonce de candidature.",{re:1}),
M("Octobre 2026"),
E("5 oct.","parti","Primaire « Choisir 2027 » : clôture des inscriptions","Vote électronique réservé aux inscrits au 5 octobre (PS, Place publique, GRS)."),
E("8 oct.","cand","Gilles Platret (divers droite)","Lancement à Chalon-sur-Saône ; d’autres sources le classent encore parmi les pressentis.",{re:1}),
E("11 oct.","parti","Raphaël Glucksmann désigné par la primaire de la gauche sociale-démocrate","Il l’emporte dès le premier tour avec 66,17 %, devant Olivier Faure (14,46 %) et Ségolène Royal (7,62 %). Emmanuel Maurel et Jérôme Guedj sont autour de 6 %.",{major:1}),
E("14 oct.","cand","Natacha Polony","Annonce de candidature.",{re:1}),
M("Novembre 2026"),
E("7 nov.","cand","Jean-Luc Mélenchon : meeting du Bourget","Sa quatrième candidature consécutive avait été confirmée fin mai.",{re:1}),
E("9 nov.","cand","Teddy Riner (sans étiquette)","Annonce de candidature.",{re:1}),
E("12 nov.","parti","Retailleau propose une primaire les 31 janvier et 7 février","Il écrit à Édouard Philippe, Gabriel Attal et David Lisnard. Philippe reste opposé à toute primaire ; Attal estime qu’elle s’impose.",{re:1}),
E("17 nov.","parti","Droite et centre : accord de principe sur une primaire en janvier","Entre Bruno Retailleau (LR) et Gabriel Attal (Renaissance). Pas de date précise à ce stade.",{re:1}),
E("18 nov.","cand","Édouard Philippe présente son programme","Le candidat d’Horizons, soutenu par Gérald Darmanin depuis le 30 août."),
E("20 nov.","cand","Dominique de Villepin","Candidature selon Poligraph ; une autre source le décrit encore comme pressenti.",{re:1}),
E("21 nov.","cand","François Ruffin se retire","Il renonce à se présenter."),
E("22–24 nov.","cand","Entre 32 et 38 candidatures annoncées","32 selon Poligraph (22 nov.), 38 selon franceinfo (24 nov.). Seules celles qui réunissent 500 parrainages iront au bout : 12 candidats en 2022."),
E("30 nov.","parti","Droite et centre : dîner autour de Gérard Larcher","Le président du Sénat réunit Gabriel Attal, Édouard Philippe, David Lisnard et Bruno Retailleau. Aucun accord annoncé sur le mode de départage.",{re:1}),
E("30 nov.","parti","Les Écologistes : Marine Tondelier annonce un accord avec LFI","Le texte prévoit un soutien à Jean-Luc Mélenchon. Il doit être approuvé par les adhérents du 10 au 13 décembre.",{major:1}),
M("Décembre 2026"),
E("2 déc.","parti","Gabriel Attal fixe à Noël le choix d’un mode de départage","En présentant 74 engagements, il continue de plaider pour une primaire et reste candidat.",{re:1}),
E("2 déc.","cand","Teddy Riner dément un retrait","Après des rumeurs, il affirme maintenir sa candidature."),
E("3 déc.","cand","Karim Bouamrane se retire","Le maire PS de Saint-Ouen renonce à sa candidature et soutient Raphaël Glucksmann."),
E("4 déc.","inst","Bruno Retailleau saisit le Conseil constitutionnel sur les dates du scrutin","Il demande d’avancer d’une semaine les deux tours, aux 11 et 25 avril, au lieu des 18 avril et 2 mai."),
E("5 déc.","cand","Jean-Luc Mélenchon : meeting au Havre","Rendez-vous annoncé aux Docks Océane.",{re:1}),
E("6 déc.","parti","Droite et centre : un débat proposé le 12 janvier","Philippe, Attal et Retailleau acceptent l’appel de 187 parlementaires à débattre devant eux. David Lisnard réserve sa réponse et réclame d’abord une primaire."),
E("6 déc.","cand","Fabien Roussel : meeting à Avion","Premier grand meeting annoncé dans le Pas-de-Calais."),
E("6 déc.","cand","Raphaël Glucksmann : meeting de lancement de campagne","Rendez-vous annoncé à Paris, porte de la Villette.",{re:1}),
E("8 déc.","inst","Budget de la Sécurité sociale : 49.3 et motions de censure","Sébastien Lecornu engage la responsabilité du gouvernement. Les groupes LFI et socialiste déposent chacun une motion de censure, examinée le 11 décembre ; le RN annonce qu’il ne les votera pas."),
E("9 déc.","inst","Dates de la présidentielle : nouvelles consultations","Emmanuel Macron demande au ministre de l’Intérieur, Laurent Nuñez, de consulter candidats et partis pour dégager un consensus. Les dates restent à ce stade le 18 avril et le 2 mai ; le calendrier alternatif est le 11 et le 25 avril. Décision attendue fin janvier ou début février, selon Laurent Nuñez.",{major:1}),
E("10 déc.","inst","Décret : parrainages en ligne et procurations","Publié au Journal officiel, il permet aux élus de transmettre leur parrainage par voie électronique à partir du 1er janvier 2027. La demande de procuration devra être faite au plus tard le vendredi précédant chaque tour, à minuit.",{major:1}),
E("10 déc.","inst","Marine Le Pen : la Cour de cassation annonce son calendrier","Condamnée en appel le 7 juillet à 15 mois ferme d’inéligibilité, déjà purgés, elle reste candidate. Si aucune question constitutionnelle n’est transmise le 16 décembre, son pourvoi serait examiné le 4 mars, avec une décision début avril ; sinon, l’audience pourrait se tenir début juin 2027.",{major:1}),
E("11 déc.","inst","Budget : motions de censure rejetées, nouveaux 49.3","Les deux motions sur le budget de la Sécurité sociale recueillent 125 et 172 voix, sur 288 requises. Le gouvernement engage de nouveau sa responsabilité, sur la suite de ce budget et sur les recettes du budget de l’État. Le RN annonce qu’il renonce à censurer le gouvernement sur les recettes."),
E("12 déc.","cand","Natacha Polony : premier meeting de campagne","La candidate de Nous sommes la France a réuni ses soutiens à Paris, dans le 12e arrondissement.",{re:1}),
E("13 déc.","parti","Les Écologistes approuvent l’accord avec LFI, Marine Tondelier se retire","Les adhérents valident l’accord à 67 %, avec 75 % de participation. La secrétaire nationale retire sa candidature et son parti soutient Jean-Luc Mélenchon.",{major:1}),
E("13 déc.","cand","David Lisnard : grand meeting près de Lyon","Le candidat de Nouvelle Énergie a présenté ses propositions à Eurexpo."),
E("13 déc.","inst","Dates de la présidentielle : les partis convoqués","Laurent Nuñez recevra les formations politiques le 15 décembre, pour une nouvelle consultation sur les dates du scrutin."),
E("14 déc.","inst","Budgets 2027 : quatre motions de censure rejetées","Aucune n’atteint les 288 voix requises ; le RN ne les a pas votées. Le Premier ministre engage ensuite de nouveau la responsabilité du gouvernement, sur les dépenses du budget de l’État."),
E("14 déc.","parti","Gabriel Attal prend acte de l’absence de primaire","Dans un entretien au Figaro, il juge que la primaire de la droite et du centre n’aura pas lieu, faute d’accord d’Édouard Philippe. Il maintient sa candidature."),
E("12–16 déc.","cand","Marine Le Pen attendue à Mayotte puis à La Réunion","Visite annoncée à Mayotte les 12 et 13, puis à La Réunion du 14 au 16.",{re:1}),
E("15 déc.","inst","Dates du scrutin : les partis divisés","Reçus par le ministre de l’Intérieur, les partis sont en majorité prêts à avancer d’une semaine, aux 11 et 25 avril ; LFI s’y oppose. Les dates restent pour l’instant les 18 avril et 2 mai.",{re:1}),
E("16 déc.","inst","Marine Le Pen : la Cour de cassation refuse de saisir le Conseil constitutionnel","Les questions prioritaires de constitutionnalité ne sont pas transmises. Son pourvoi sera examiné le 4 mars 2027, avec une décision environ un mois plus tard. Elle reste candidate.",{major:1}),
E("16 déc.","inst","Budgets 2027 : quatre motions de censure rejetées, derniers 49.3","Les budgets de l’État et de la Sécurité sociale sont considérés comme adoptés en nouvelle lecture. Le Premier ministre engage ensuite la responsabilité du gouvernement en lecture définitive."),
E("18 déc.","inst","Budgets 2027 : adoption définitive","Les quatre dernières motions de censure de la gauche sont rejetées, le RN ne les ayant pas votées. Les budgets de l’État et de la Sécurité sociale sont définitivement adoptés, après sept recours au 49.3 en moins de deux semaines.",{major:1}),
E("18 déc.","cand","Bernard Cazeneuve apporte son soutien à Raphaël Glucksmann","Lors d’une conférence de presse commune à Paris, il dit vouloir aider le candidat PS-Place publique. Ce soutien dépend du programme complet, attendu fin janvier. Le statut de sa propre candidature reste à confirmer.",{re:1}),
E("20 déc.","cand","Matthieu Pigasse renonce à se présenter","L’ancien dirigeant du Monde dit vouloir une coalition de la gauche autour de Jean-Luc Mélenchon.",{re:1}),
E("20 déc.","inst","Dates du scrutin : décision attendue « dans les jours qui viennent »","Selon Ouest-France, le ministre de l’Intérieur, Laurent Nuñez, annonce une décision prochaine. Les dates restent à ce jour les 18 avril et 2 mai.",{re:1}),
E("21 déc.","cand","Édouard Philippe : réunion publique à Colmar","Rendez-vous dans le cadre de son « Grand tour », à la salle des Familles, avec questions de la salle.",{re:1}),
E("22 déc.","cand","Bruno Retailleau : « À vous la parole » à Belfort et Reichstett","Deux rendez-vous publics du candidat Les Républicains, à midi dans le Territoire de Belfort et à 18 h 30 dans le Bas-Rhin.",{re:1}),
E("22 déc.","cand","Raphaël Glucksmann à Marseille","Visite de la cité de La Paternelle avec Amine Kessaci, qui soutient sa candidature.",{re:1}),
{t:"today"},
E("Déc. – fév.","cand","Décision attendue de François Hollande","Elle a été repoussée : décembre selon une source, fin janvier ou début février selon une autre.",{re:1}),
M("Janvier 2027"),
E("Janvier","parti","Primaire à droite et au centre : peu probable","Prévue par l’accord de principe du 17 novembre, avec des dates proposées par Retailleau (31 janvier et 7 février). Le 14 décembre, Gabriel Attal a pris acte qu’elle n’aurait pas lieu ; Édouard Philippe refuse d’y participer."),
E("9 janv.","cand","Jean-Luc Mélenchon : meeting près de Montpellier","Annoncé à la Sud de France Arena, à Pérols.",{re:1}),
E("12 janv.","parti","Débat envisagé entre candidats de la droite et du centre","Devant les 187 parlementaires signataires de l’appel. Format et participants encore à fixer."),
E("14 janv.","cand","Édouard Philippe : réunion publique à Arras","Rendez-vous annoncé par le candidat à l’issue de sa réunion dans le Nord ; la date du 14 janvier est donnée par l’AFP.",{re:1}),
M("Février 2027"),
E("7 fév. au plus tard","inst","Décret de convocation des électeurs","Publié au moins dix semaines avant le premier tour. Il ouvre la période de recueil des parrainages.",{major:1}),
M("Mars 2027"),
E("4 mars","inst","Marine Le Pen : examen du pourvoi en cassation","Date confirmée après le refus, le 16 décembre, de saisir le Conseil constitutionnel. Décision environ quatre semaines plus tard."),
E("12 mars · 18 h","parr","Fin des 500 parrainages","Dernier jour de réception au Conseil constitutionnel : 500 présentations d’élus, un seul candidat par élu, envoi par courrier ou, à partir du 1er janvier 2027, par voie électronique (copie du formulaire signé). Les déclarations de patrimoine et d’intérêts sont dues le même jour.",{major:1}),
E("12 mars","inst","Dernier jour pour s’inscrire sur les listes électorales","En ligne ou en mairie. Des cas particuliers permettent de s’inscrire jusqu’au dixième jour avant le premier tour."),
E("16 mars","inst","Liste officielle des candidats","Publication prévue au Journal officiel par le Conseil constitutionnel ; la limite légale est le 26 mars."),
M("Avril 2027"),
E("5 avril","scrutin","Début de la campagne officielle","Deux semaines avant le premier tour."),
E("16 avril","scrutin","Fin de la campagne du premier tour","À minuit, la veille du scrutin pour la métropole."),
E("17 avril","scrutin","Vote en outre-mer (samedi)","Guadeloupe, Martinique, Guyane, Saint-Pierre-et-Miquelon, Saint-Barthélemy, Saint-Martin, Polynésie française."),
E("18 avril","scrutin","PREMIER TOUR","Bureaux ouverts de 8 h à 19 h, jusqu’à 20 h sur décision préfectorale.",{major:1}),
E("19 avril","scrutin","Campagne officielle du second tour","Elle dure deux semaines."),
M("Mai 2027"),
E("1er mai","scrutin","Vote en outre-mer (samedi)","Mêmes territoires qu’au premier tour."),
E("2 mai","scrutin","SECOND TOUR","Les deux candidats arrivés en tête s’affrontent.",{major:1}),
E("12 mai au plus tard","inst","Proclamation des résultats","Par le Conseil constitutionnel."),
E("13–14 mai","inst","Fin du mandat de Macron, prise de fonctions du nouveau président","Toute l’Europe donne le 13 mai, Maire info le 14 mai, jour anniversaire de l’entrée en fonctions de 2017.",{major:1}),
E("Dès le 14 mai","leg","Le nouveau président peut dissoudre l’Assemblée","Article 12 : après consultation du Premier ministre et des présidents des deux assemblées. Élections 20 à 40 jours après la dissolution.",{major:1}),
M("Juin 2027"),
E("4–25 juin","leg","Législatives anticipées, seulement en cas de dissolution","Si la dissolution tombe le 15 mai, le scrutin aurait lieu entre le 4 et le 25 juin ; premier tour possible les dimanches 6, 13 ou 20 juin.",{major:1})
];

var KEYS=[["12 mars","Fin des parrainages, 18 h","#0F6B63"],["18 avril","Premier tour (dates en consultation)","#9B1C1C"],["2 mai","Second tour (dates en consultation)","#9B1C1C"],["13–14 mai","Passation de pouvoir","#0B3D91"],["4–25 juin","Législatives, si dissolution","#7A5C00"]];
var PRE=[["François Asselineau","UPR, 31 août 2023"],["Marine Le Pen","RN, lancée en 2023, confirmée le 7 juil. 2026 avec Jordan Bardella"],["Delphine Batho","Génération écologie, nov. 2025"],["Nathalie Arthaud","Lutte ouvrière, 8 déc. 2025"],["David Lisnard","Nouvelle Énergie, 31 mars ou 21 oct. 2026 selon les sources"],["Bruno Retailleau","LR, désigné mi-avril 2026"],["Florian Philippot","Les Patriotes, 9 mai 2026"],["Gabriel Attal","Renaissance, mai 2026"],["Jean-Luc Mélenchon","LFI, confirmé fin mai 2026"],["Bernard Cazeneuve","La Convention, 16 juil. 2026"],["Xavier Bertrand","Nous France, 26 août 2026"],["Édouard Philippe","Horizons, soutenu par Darmanin depuis le 30 août"]];
var ASSEMBLY=[
 {name:"GDR",full:"Gauche démocrate et républicaine",v:17,color:"#7F1D1D"},
 {name:"LFI-NFP",full:"La France insoumise - Nouveau Front populaire",v:70,color:"#D9381E"},
 {name:"EcoS",full:"Écologiste et social",v:39,color:"#2F9E5B"},
 {name:"SOC",full:"Socialistes et apparentés",v:67,color:"#F08CA0"},
 {name:"LIOT",full:"Libertés, indépendants, outre-mer et territoires",v:24,color:"#7FA39B"},
 {name:"EPR",full:"Ensemble pour la République",v:90,color:"#F2B90F"},
 {name:"Dem",full:"Les Démocrates",v:37,color:"#F28C28"},
 {name:"HOR",full:"Horizons & indépendants",v:35,color:"#7DB7EA"},
 {name:"DR",full:"Droite républicaine",v:46,color:"#2F6FD0"},
 {name:"UDR",full:"Union des droites pour la République",v:17,color:"#7C5CC4"},
 {name:"RN",full:"Rassemblement national",v:121,color:"#1B2B52"},
 {name:"Non-inscrits",full:"Députés sans groupe",v:11,color:"#A8A39A"},
 {name:"Sièges vacants",full:"Sièges sans député",v:3,color:"#DAD6CC"}
];

var COURANTS=[
 {k:"xg",name:"Extrême gauche",color:"#7F1D1D"},
 {k:"gr",name:"Gauche radicale",color:"#D9381E"},
 {k:"sd",name:"Gauche sociale-démocrate",color:"#F08CA0"},
 {k:"ec",name:"Écologistes",color:"#2F9E5B"},
 {k:"ce",name:"Centre",color:"#F2B90F"},
 {k:"dr",name:"Droite",color:"#2F6FD0"},
 {k:"so",name:"Droite souverainiste",color:"#7C5CC4"},
 {k:"xd",name:"Extrême droite",color:"#1B2B52"},
 {k:"dv",name:"Sans étiquette, divers, autres",color:"#A8A39A"}
];

var CANDS=[
 ["Nathalie Arthaud","Lutte ouvrière","xg"],["Anasse Kazib","Révolution permanente","xg"],["Selma Labib","NPA-Révolutionnaires","xg"],
 ["Jean-Luc Mélenchon","La France insoumise","gr"],["Fabien Roussel","Parti communiste français","gr"],
 ["Raphaël Glucksmann","Place publique","sd"],["Bernard Cazeneuve","La Convention","sd"],
 ["Delphine Batho","Génération écologie","ec"],
 ["Gabriel Attal","Renaissance","ce"],["Édouard Philippe","Horizons","ce"],["Olivier Becht","Sans étiquette","ce"],
 ["Bruno Retailleau","Les Républicains","dr"],["Xavier Bertrand","Nous France","dr"],["David Lisnard","Nouvelle Énergie","dr"],
 ["Nicolas Dupont-Aignan","Debout la France","so"],["Florian Philippot","Les Patriotes","so"],["François Asselineau","UPR","so"],
 ["Marine Le Pen","Rassemblement national","xd"],["Éric Zemmour","Reconquête","xd"],
 ["Dominique de Villepin","La France humaniste","dv"],["Natacha Polony","Nous sommes la France","dv"],["Teddy Riner","Sans étiquette","dv"],["Juan Branco","Les Ruches","dv"],["Clara Egger","Solution démocratique","dv"],["Mira Markovic","Parti animaliste","dv"],["Antoine Mikolajczak","Équinoxe","dv"],["Joël Chevé","La France Adulte","dv"],["Emmanuel Dubuisson","Étiquette non indiquée","dv"],["Rémi Revillon d’Apreval","Étiquette non indiquée","dv"],
 ["Gilles Platret","Divers droite","dr"],["Augustin Billetdoux","Étiquette non indiquée","dv"],["Christian Collovati","Étiquette non indiquée","dv"],["Sylvain Durif","Étiquette non indiquée","dv"],["Francis Lalanne","France Libre","dv"],["Jean-François Legendre","À nous maintenant","dv"],["Benoît Mathieu","Étiquette non indiquée","dv"],["Manolo Mlekuz","Trajectoire","dv"],["Erwan Rohou","MMEI","dv"],["Serge Tinland","Étiquette non indiquée","dv"]
];

var SRC=[["Retailleau, rendez-vous « À vous la parole » du 22 décembre","https://www.avecretailleau.fr/direct"],["Le Petit Élyséen, le tour de France des candidats","https://lepetitelyseen.fr/terrain"],["Ouest-France, présidentielle 2027 : décision sur les dates « dans les jours qui viennent »","https://www.ouest-france.fr/elections/presidentielle/"],["AFP via Boursedirect, Édouard Philippe dans le Nord, meeting à Arras le 14 janvier","https://www.boursedirect.fr/fr/actualites/categorie/politique/presidentielle-dans-le-nord-edouard-philippe-deroule-sa-campagne-sans-renverser-la-table-afp-a7dad6e4e3375c44fdd42876d78fff0a3b083f49"],["Newsminimalist, réunion publique d’Édouard Philippe à Colmar","https://www.newsminimalist.com/articles/edouard-philippe-to-hold-colmar-meeting-december-21-as-bruno-retailleau-cancels-visit-8c76d818"],["Ouest-France, budgets 2027 définitivement adoptés le 18 décembre","https://www.ouest-france.fr/economie/budget-collectivites-etat/les-ultimes-motions-de-censures-contre-le-gouvernement-rejetees-a-lassemblee-le-budget-2027-est-desormais-definitivement-adopte-ddebbe10-fb00-11f1-a606-fb5dc38b9a4b"],["Ouest-France, Bernard Cazeneuve auprès de Raphaël Glucksmann","https://www.ouest-france.fr/elections/presidentielle/direct-presidentielle-2027-je-suis-la-pour-vous-aider-dit-bernard-cazeneuve-a-raphael-glucksmann-4cddbe4a-1755-4e1c-977a-b703602b34c5"],["Yahoo Actualités, la Cour de cassation rejette la QPC de Marine Le Pen","https://fr.news.yahoo.com/france-cour-cassation-rejette-qpc-203833271.html"],["Ouest-France, derniers 49.3 sur les budgets 2027","https://www.ouest-france.fr/elections/presidentielle/direct-sebastien-lecornu-active-les-deux-derniers-49-3-pour-faire-adopter-les-budgets-2027-216683b4-b696-4ce9-a63a-5e3e639aa2a6"],["Boursorama, audience de Marine Le Pen à la Cour de cassation","https://www.boursorama.com/actualite-economique/actualites/premiere-audience-mercredi-pour-marine-le-pen-devant-la-cour-de-cassation-692f74a2b3d44246d10fb6c25b74598d"],["RTL (via Headtopics), dates du scrutin après la réunion du 15 décembre","https://fr.headtopics.com/news/presidentielle-2027-une-majorite-de-partis-souhaite-90768852"],["Euronews, positions des partis sur les dates","https://fr.euronews.com/2026/12/15/presidentielle-2027-pourquoi-les-dates-de-lelection-pourraient-etre-avancees"],["Banque des Territoires, décret sur les parrainages et procurations","https://www.banquedesterritoires.fr/elections-un-decret-met-fin-la-possibilite-detablir-une-procuration-au-dernier-moment"],["Maire info, décret du 9 décembre","https://www.maire-info.com/article.php?id=31383"],["France 24, quatre motions de censure rejetées le 14 décembre","https://www.france24.com/fr/france/20261214-budget-2027-s%C3%A9bastien-lecornu-affronte-quatre-nouvelles-motions-de-censure-lundi"],["Assemblée nationale, ordre du jour (feuille verte)","https://www.assemblee-nationale.fr/dyn/static/seance/feuille-verte.pdf"],["Public Sénat, les Écologistes approuvent l’accord avec LFI","https://www.publicsenat.fr/actualites/politique/presidentielle-67-des-adherents-ecologistes-approuvent-la-coalition-avec-lfi-et-jean-luc-melenchon"],["Ouest-France, consultation des partis sur les dates le 15 décembre","https://www.ouest-france.fr/elections/presidentielle/direct-presidentielle-2027-les-ecologistes-approuvent-a-67-l-accord-de-coalition-avec-lfi-marine-tondelier-retire-sa-candidature-77d13b28-c0b5-4904-8eae-f12ad2e07d25"],["Boursorama (Reuters), meeting de David Lisnard à Lyon","https://www.boursorama.com/actualite-economique/actualites/france-en-meeting-a-lyon-lisnard-entend-liberer-la-france-reelle-8c0b7609108fa838978a4091f8f27ce1"],["Echos Plus, le RN renonce à censurer sur les recettes","https://echosplus.com/2026/12/12/budget-2027-le-rn-renonce-a-censurer-lecornu-apres-des-concessions-sur-la-fiscalite-des-retraites/"],["franceinfo, premier meeting de Natacha Polony","https://www.franceinfo.fr/elections/direct-emmanuel-macron-attendu-samedi-en-guadeloupe-pour-inaugurer-un-centre-hospitalier-universitaire_8326398.html"],["LCP, calendrier de la Cour de cassation pour Marine Le Pen","https://lcp.fr/actualites/proces-du-rn-marine-le-pen-pourrait-etre-fixee-sur-son-pourvoi-debut-avril-selon-la-cour"],["LCP, motions de censure rejetées le 11 décembre","https://lcp.fr/actualites/budget-de-la-securite-sociale-les-motions-de-censure-de-gauche-rejetees-par-l-assemblee"],["LibnaNews, quatre motions de censure le 14 décembre","https://libnanews.com/budgets-2027-quatre-motions-de-censure-examinees-lundi/"],["LCP, motions de censure sur le budget de la Sécurité sociale","https://lcp.fr/actualites/motions-de-censure-sur-le-budget-de-la-secu-date-d-examen-conditions-pour-renverser-le"],["Public Sénat, débat proposé le 12 janvier","https://www.publicsenat.fr/actualites/politique/debat-entre-les-candidats-de-la-droite-et-du-centre-vers-un-ticket-lisnard-retailleau"],["franceinfo, décision sur les dates fin janvier ou début février","https://www.franceinfo.fr/elections/direct-presidentielle-2027-l-ecologiste-marine-tondelier-se-dit-fiere-de-l-alliance-avec-lfi_8321136.html"],["Mélenchon 2027, agenda de campagne","https://melenchon2027.fr/agenda-de-campagne/"],["franceinfo, consultations sur les dates de la présidentielle","https://www.franceinfo.fr/elections/emmanuel-macron-a-demande-au-ministre-de-l-interieur-de-nouvelles-consultations-sur-les-dates-de-la-presidentielle_8321592.html"],["Le Club des juristes, saisine du Conseil constitutionnel par Bruno Retailleau","https://www.leclubdesjuristes.com/en-bref/dates-des-elections-presidentielles-bruno-retailleau-saisit-le-conseil-constitutionnel-18873/"],["Imaz Press, visite de Marine Le Pen à Mayotte et à La Réunion","https://imazpress.com/selection-de-la-redaction/presidentielle-marine-le-pen-candidate-rn-extreme-droite-en-visite-a-la-reunion-et-a-mayotte"],["Public Sénat, retrait de Karim Bouamrane","https://www.publicsenat.fr/actualites/politique/presidentielle-2027-karim-bouamrane-retire-sa-candidature-et-rallie-raphael-glucksmann"],["Orange Actu (L’Express), accord Écologistes-LFI","https://actu.orange.fr/politique/presidentielle-2027-vie-republique-et-compromis-sur-l-ukraine-que-contient-l-accord-entre-les-ecologistes-et-lfi-l-express-via-6medias-CNT000002u8US5.html"],["LCP, Gabriel Attal et la primaire","https://lcp.fr/actualites/jusqu-a-noel-pour-decider-gabriel-attal-fixe-une-echeance-pour-la-primaire-et-donne"],["Conseil constitutionnel (info.gouv.fr)","https://www.info.gouv.fr/actualite/conseil-constitutionnel-tout-comprendre-sur-linstitution-des-sages"],["Vie-publique, motion de censure","https://www.vie-publique.fr/fiches/19523-quest-ce-quune-motion-de-censure-lassemblee-nationale"],["Sénat","https://www.senat.fr/role.html"],["Élysée, rôle du président","https://www.elysee.fr/la-presidence/le-role-du-president"],["Insee, corps électoral 2026","https://www.insee.fr/fr/statistiques/8888278"],["Service-Public, pièces d’identité","https://www.service-public.gouv.fr/particuliers/vosdroits/f1361"],["info.gouv.fr, comment voter","https://www.info.gouv.fr/actualite/comment-voter-a-la-presidentielle-2027"],["Vie-publique, référendums","https://www.vie-publique.fr/fiches/23970-les-referendums-de-la-ve-republique-et-leurs-resultats"],["Vie-publique, Constitution","https://www.vie-publique.fr/fiches/institutions-de-la-republique"],["info.gouv.fr","https://www.info.gouv.fr/actualite/election-presidentielle-2027"],["Service-Public","https://www.service-public.gouv.fr/particuliers/actualites/A15053"],["Toute l’Europe","https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/"],["Maire info","https://www.maire-info.com/election-presidentielle/parrainage-candidats-election-presidentielle-amf-demande-anonymat-article-31036"],["LCP","https://lcp.fr/actualites/presidentielle-2027-la-liste-des-candidats-declares-et-potentiels-444932"],["Public Sénat","https://www.publicsenat.fr/actualites/politique/nouvelle-dissolution-avant-la-presidentielle-2027-une-instrumentalisation-de-la-constitution-que-rien-ninterdit"],["Lyon Mag, meeting de David Lisnard","https://www.lyonmag.com/article/154666/presidentielle-2027-david-lisnard-prepare-un-grand-meeting-a-lyon"],["Poligraph","https://poligraph.fr/elections/presidentielle-2027/candidats"],["Parlementeur","https://parlementeur.fr/assemblee/"],["Assemblée nationale","https://www2.assemblee-nationale.fr/17/les-groupes-politiques/modifications-a-la-composition-des-groupes/2026"],["LCP, Gabriel Attal prend acte de l’absence de primaire","https://lcp.fr/actualites/presidentielle-gabriel-attal-prend-acte-que-la-primaire-n-aura-pas-lieu-et-maintient-sa"],["Wikipédia, gouvernements de la Ve République","https://fr.wikipedia.org/wiki/Liste_des_gouvernements_de_la_France"]];
