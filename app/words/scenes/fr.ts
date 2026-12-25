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
      ['Six envois pour quatorze appareils.', 'Chaque envoi est chiffré pour une branche entière : quatre appareils, deux ou un seul. Aucun ne l’est pour une clé que {leo} connaît.', 'Six cases sont plus sombres : deux couvrent quatre appareils, deux en couvrent deux, deux un seul.'],
      ['{leo} n’a que l’ancienne.', 'Il garde ce qu’il a déjà lu. Mais aucune de ses cinq clés n’ouvre un message écrit après son départ.', 'Tout le mur a pris la nouvelle couleur, sauf la place vide {de:leo}. Ses cinq clés, au-dessous, ont gardé l’ancienne.'],
    ],
    old: 'Ce que {leo} garde',
  },
} satisfies SceneWords
