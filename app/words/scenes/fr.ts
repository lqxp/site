import type { SceneWords } from './en'

/*
 * Tous les textes des dessins qui bougent, en haut de six pages du manuel.
 *
 * Tu peux tout changer ici : la phrase, les prénoms, les titres, les textes.
 * Les nombres suivent seuls. Entre accolades, le site met la valeur :
 *   {ana} {leo}      les prénoms ci-dessous ; {de:ana} donne « d’Ana » ou « de Marie »
 *   {count}          « Douze signes, douze octets », compté dans la phrase
 *   {text} {around} {zeros} {signature} {envelope}   les tailles, en octets
 * Dans une étiquette du dessin, **deux étoiles** mettent en gras.
 * Chaque moment s’écrit : [titre, texte, description pour qui ne voit pas le dessin].
 */
export default {
  /** La phrase de la bulle, avant que le lecteur écrive la sienne. 1 024 octets au plus. */
  sentence: 'On se voit ?',
  time: '14:31',
  names: { ana: 'Ana', leo: 'Léo' },

  /** Les nombres écrits en lettres ; au-delà, en chiffres. */
  numbers: ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'],
  signs: ['{n} signe', '{n} signes'],
  bytes: ['{n} octet', '{n} octets'],
  wide: 'Un accent ou un emoji en prend plusieurs.',

  skip: 'Aller au texte',

  /** Page « Le trajet d’un message ». */
  message: {
    moments: [
      ['{ana} écrit à {leo}.', 'Suis la phrase jusqu’au bout. Pour l’instant, elle n’existe en clair que sur l’appareil {de:ana}.', 'Une grande bulle de message au bord droit de l’écran {de:ana} : « {sentence} ».'],
      ['{count}.', 'Un octet est un nombre de 0 à 255, écrit ici avec deux caractères. Ton « {first} » devient {firstBytes}.{wide}', 'La bulle s’est ouverte en carrés, un par octet : {hex}.'],
      ['MLS les rend illisibles.', 'Chaque octet en devient un autre. La clé vient de la discussion et ne sert que pour ce message. Ici, c’est une démonstration : ton navigateur chiffre avec le même algorithme et une clé tirée au hasard.', 'Les mêmes carrés ont changé de couleur et de valeur.'],
      ['L’appareil {de:ana} signe.', 'La signature est bien plus longue que la phrase. Grâce à elle, {leo} saura que le message vient {de:ana} et que personne n’y a touché.', 'Vus de plus loin, ces carrés sont un petit groupe dans des rangées de 64. {around} octets les entourent, {signature} octets de signature les suivent.'],
      ['Toujours {envelope} octets.', 'Des zéros remplissent la place qui reste. Un « ok » et un texte de mille lettres finissent à la même taille.', 'Le carré de 64 sur 64 est complet : {text} de texte, {around} autour, {signature} de signature, {zeros} zéros, {seals} pour les deux sceaux.'],
      ['Plus rien ne dépasse.', 'Un second chiffrement recouvre tout : la phrase, la signature, les zéros et le numéro de la discussion. De l’extérieur, il reste un bloc.', 'Les couleurs ont disparu. Il reste un bloc plein, d’une seule couleur.'],
      ['Un jeton paie l’envoi.', 'Le Guichet l’a signé d’avance, sans voir son numéro : il ne pourra pas le reconnaître. L’étiquette dit où ranger le bloc. Aucun nom, ni sur l’un ni sur l’autre.', 'Le bloc voyage avec une étiquette de {label} octets, au-dessus, et un jeton de {token} octets, au-dessous.'],
      ['La Poste range un bloc de plus.', 'Voilà ce que voit le serveur : des blocs de même taille, sous des étiquettes qui changent à chaque heure. Il ne peut pas les lire. Il les garde sept jours au plus.', 'Des centaines de blocs identiques, une rangée par heure. Celui {de:ana} est parmi eux, à 14 h ; rien ne le distingue.'],
      ['{leo} demande des étiquettes.', 'Jamais un nom. Il reçoit parfois le bloc d’une autre discussion. Son appareil contrôle le code de chaque étiquette et ne garde que ce qui est à lui.', 'Trois blocs sont arrivés chez {leo}. Une seule étiquette porte le bon code, celle du milieu.'],
      ['Son appareil l’ouvre.', 'Il retire l’enveloppe, contrôle la signature {de:ana} et déchiffre. Les couleurs reviennent, puis tout ce qui n’est pas la phrase s’en va.', 'Le bloc a retrouvé ses couleurs : le texte, ce qui l’entoure, la signature, les zéros et les sceaux.'],
      ['{leo} lit la phrase.', 'La même, au même octet près. Entre les deux appareils, le serveur n’a eu qu’un bloc parmi les autres.', 'La même bulle, « {sentence} », au bord gauche de l’écran {de:leo}.'],
    ],
    /** Ce que lit un lecteur d’écran sur la bulle, et le signe discret au-dessous. */
    field: 'La phrase de la bulle. Écris la tienne.',
    change: 'Écris ta phrase dans la bulle.',
    hour: '{h} h',
    top: '**{text}** la phrase, **{around}** autour',
    end: '**{seals}** pour deux sceaux',
    signature: 'signature',
    zeros: 'zéros',
    label: '**{label}** étiquette',
    token: '**{token}** jeton',
  },

  /** Page « Vérifier un ami ». Les huit mots viennent des clés du dessin (app/scenes/model.js) : ils ne se changent pas ici. */
  verify: {
    moments: [
      ['Deux clés, une discussion.', '{ana} et {leo} ont chacun la leur. Elle dit qui écrit, et tient en 32 octets.', 'Deux blocs de 32 carrés, un octet dans chaque carré : la clé {de:ana} et celle {de:leo}.'],
      ['Chaque clé donne quatre mots.', 'Personne ne se lit 64 octets au téléphone. L’application en calcule donc une empreinte, puis quatre mots anglais par clé.', 'Les deux blocs sont devenus huit barres, un mot sur chacune : {anaWords}, puis {leoWords}.'],
      ['{leo} voit les mêmes.', 'Son appareil fait le même calcul avec les deux mêmes clés. L’ordre ne dépend pas de celui qui regarde.', 'Deux colonnes, celle {de:ana} et celle {de:leo}, avec les huit mêmes mots.'],
      ['Lisez-les à voix haute.', 'Au téléphone ou face à face, là où vous vous reconnaissez. Un message écrit ne suffit pas.', 'Rang après rang, les deux colonnes se rejoignent : le mot est le même des deux côtés.'],
      ['Quelqu’un est entre vous.', 'Un lien intercepté, et cette personne a donné sa propre clé à chacun. Tout est chiffré, mais avec elle.', 'Une bande rouge sépare les colonnes. Elle a remplacé quatre mots de chaque côté par les siens : {betweenWords}.'],
      ['Les mots la trahissent.', 'Sa clé donne d’autres mots. {ana} lit « {anaFirst} », {leo} lit « {betweenFirst} » : arrêtez-vous là.', 'Les deux colonnes ne sont plus en face : aucun rang ne porte le même mot.'],
      ['Huit mots pareils : personne entre vous.', 'Marque alors ton ami comme vérifié. Si sa clé change un jour, l’application te prévient.', 'La bande rouge est partie. Les huit mots forment de nouveau un seul mur.'],
    ],
  },

  /** Page « Les groupes ». */
  group: {
    moments: [
      ['Seize appareils, une clé.', 'En bas, une case par appareil. En haut, la clé du groupe. Entre les deux, chaque clé sert à toutes les cases qu’elle couvre.', 'Un mur de cinq rangées. En bas, seize cases. Chaque rangée au-dessus en compte deux fois moins, jusqu’à une seule, large comme le mur.'],
      ['Chacun connaît sa colonne.', 'Un appareil a sa propre clé et toutes celles au-dessus de lui, pas celles des autres. En voici cinq pour {leo}.', 'Cinq cases sont allumées : celle {de:leo} et les quatre au-dessus d’elle.'],
      ['{leo} s’en va.', 'Les cinq clés qu’il connaît ne doivent plus servir. Sa place reste vide, et les cases au-dessus aussi.', 'La colonne {de:leo} est vide. Ses cinq anciennes clés sont posées sous le mur.'],
      ['{ana} refait sa colonne.', 'Cinq clés neuves, tirées sur son appareil. La dernière, tout en haut, est celle du groupe. Tout le groupe doit la recevoir, sauf {leo}.', 'La colonne {de:ana} a changé de couleur, de bas en haut.'],
      ['Six envois pour quatorze appareils.', 'Chaque envoi est chiffré pour une branche entière : quatre appareils, deux ou un seul. Aucun ne l’est pour une clé que {leo} connaît.', 'Six cases ont une autre couleur : deux couvrent quatre appareils, deux en couvrent deux, deux un seul.'],
      ['{leo} n’a que l’ancienne.', 'Il garde ce qu’il a déjà lu. Mais aucune de ses cinq clés n’ouvre un message écrit après son départ.', 'Tout le mur a pris la nouvelle couleur, sauf la place vide {de:leo}. Ses cinq clés, au-dessous, ont gardé l’ancienne.'],
    ],
    old: 'Ce que {leo} garde',
  },

  /** Page « Ce que garde le serveur ». */
  stored: {
    moments: [
      ['Un envoi, trois traces.', 'Le serveur range l’enveloppe chiffrée. Il note aussi le numéro de l’envoi et celui du jeton, pour refuser les doublons.', 'Trois rubans, de longueurs différentes. Au début de chacun, une brique d’une autre couleur que ses voisines : les traces d’un même envoi.'],
      ['{hours} heures plus tard.', 'Le numéro de l’envoi est effacé. Il ne servait qu’à refuser un envoi arrivé deux fois.', 'Cette brique est tombée au bout du ruban le plus court.'],
      ['Au troisième jour.', 'Le numéro du jeton est effacé à son tour. Il ne disait pas qui l’avait dépensé.', 'Celle du deuxième ruban est tombée aussi. Il n’en reste qu’une.'],
      ['Sept jours, pas plus.', 'L’enveloppe est jetée, même si personne n’est venu la chercher.', 'Elle a quitté le ruban le plus long aussi.'],
      ['Une semaine de silence.', 'Si plus personne n’écrit, ces rubans se vident. Seule exception : si l’opérateur fait des copies de secours, elles sont chiffrées et effacées après 30 jours.', 'Les trois rubans sont vides. Au-dessous, une barre pleine est restée : le compte.'],
      ['Ton compte reste.', 'Jusqu’à ce que tu le supprimes, ou 180 jours sans connexion. Il ne contient ni tes contacts, ni tes groupes, ni tes messages.', 'La barre du compte occupe tout l’écran, avec ce qu’elle contient.'],
    ],
    envelope: 'L’enveloppe',
    token: 'Le numéro du jeton',
    deposit: 'Le numéro de l’envoi',
    week: '{week} jours',
    days: '{days} jours',
    hours: '{hours} h',
    account: 'Ton compte',
    fields: ['Empreinte de l’identifiant', 'Données de connexion', 'Jour de création', 'Semaine de dernière connexion', 'Badges du serveur'],
  },

  /** Page « Les clés ». */
  keys: {
    moments: [
      ['Une clé de {dh} octets.', 'X25519 est éprouvé depuis longtemps. Voici sa clé publique : une bande pour chaque octet.', 'Trente-deux hautes bandes côte à côte.'],
      ['L’autre en fait {kem}.', 'ML-KEM-768 est conçu pour résister à un ordinateur quantique. À la même échelle, sa clé publique prend {rows} rangées de plus.', 'La première clé n’est plus qu’une rangée de petits carrés. Au-dessous, {rows} rangées se sont déroulées.'],
      ['Chacune donne un secret.', 'Avec ces clés, deux appareils se mettent d’accord sur deux secrets. Chacun fait {dh} octets, même celui de la grande clé.', 'Les {rows} rangées se sont repliées en une. Il reste deux blocs égaux de 32 bandes.'],
      ['Une seule clé, faite des deux.', 'QxChat les mélange, avec X-Wing. Celle de la discussion en vient. S’il manque un des deux secrets, on ne la retrouve pas.', 'Les deux blocs ont glissé l’un dans l’autre et forment un seul bloc plein, de 32 octets lui aussi.'],
      ['Un ordinateur quantique ouvrirait X25519.', 'Aucun n’est assez puissant aujourd’hui. Mais on peut enregistrer maintenant et attendre. ML-KEM-768 resterait fermé.', 'Le bloc X25519 a perdu sa couleur. Celui de ML-KEM-768 l’a gardée.'],
      ['Et si ML-KEM avait une faille ?', 'Il est récent. X25519 protégerait encore contre les ordinateurs actuels.', 'C’est l’inverse : le bloc ML-KEM-768 a perdu sa couleur, celui de X25519 l’a gardée.'],
      ['Il faut ouvrir les deux.', 'En ouvrir un seul ne donne rien. C’est pour cela que QxChat les réunit au lieu de choisir.', 'Les deux blocs forment de nouveau un seul bloc plein.'],
    ],
    old: '**{dh}** X25519',
    recent: '**{kem}** ML-KEM-768',
    secret: '**{dh}** ML-KEM-768',
    one: '{dh}',
    unit: 'octets',
  },

  /** Page « Les appels ». */
  call: {
    moments: [
      ['Une seconde de voix.', '{ana} parle, s’arrête, puis reprend. Suis cette seconde jusqu’à l’oreille {de:leo}.', 'Une onde sonore faite de barres, avec un trou au milieu : la pause.'],
      ['Cinquante tranches.', 'L’appareil coupe la voix toutes les 20 millisecondes. Fort ou doucement, chaque tranche pèse {voice} octets : sa taille ne trahit pas les mots.', 'Chaque barre est devenue une colonne, toutes de la même hauteur.'],
      ['Toutes à la même taille.', 'Du vide les mène à {slot} octets, puis le chiffrement ajoute un sceau de 25 à 27 octets.', 'Chaque colonne a grandi : la voix en bas, le vide au milieu, le sceau en haut.'],
      ['Chiffrées avant de partir.', 'La clé vient de la discussion. Seuls les appareils de l’appel peuvent la calculer.', 'Les colonnes sont devenues pleines, d’une seule couleur.'],
      ['Le relais copie sans ouvrir.', 'Il envoie une copie à chaque personne de l’appel. Il n’a pas la clé.', 'La même rangée de colonnes, trois fois : une pour {leo}, une pour chacune des deux autres personnes.'],
      ['Un silence se voit.', 'Pendant une pause, rien ne part. Le relais sait donc quand quelqu’un parle, combien de temps dure l’appel et de quelle adresse internet on s’y connecte. Pas ce qui s’y dit.', 'Le trou de la pause est marqué dans les trois rangées.'],
      ['{leo} entend {ana}.', 'Son appareil ouvre chaque tranche et jette le vide. Une signature, chaque seconde, prouve que le son vient de l’appareil {de:ana}.', 'La même onde qu’au début, avec la même pause.'],
    ],
    /** Les deux autres personnes de l’appel. */
    people: ['', 'Zoé', 'Noah'],
    voice: '**{voice}** voix',
    filled: '**{fill}** vide',
    sealed: '**{lock}** sceau',
    silence: 'rien',
  },
} satisfies SceneWords
