Ouvre la discussion, appelle ton ami et lisez-vous les huit mots affichés sur vos deux écrans. S’ils sont les mêmes, dans le même ordre, personne ne s’est glissé entre vous.

<!-- scene: verify -->

## Pourquoi vérifier {#why}

Quand tu ajoutes quelqu’un, vos appareils échangent leurs clés. Si le lien d’invitation a été intercepté, quelqu’un a pu répondre à la place de ton ami, avec ses propres clés. Le chiffrement marcherait, mais avec la mauvaise personne.

Les huit mots sont calculés à partir de la clé de chacun. Une autre clé donne d’autres mots.

## Comment faire {#how}

1. Dans la discussion, ouvre la fiche de ton ami, puis la vérification.
2. Appelle-le, ou retrouve-le. Il faut un moyen où tu reconnais sa voix ou son visage. Un message écrit ne suffit pas.
3. Lisez les huit mots à tour de rôle. Ils sont en anglais dans toutes les langues, pour rester identiques.
4. S’ils sont pareils, marque ton ami comme vérifié.

Côte à côte, tu peux scanner son code QR à la place. Le même nombre existe aussi en 60 chiffres.

> Un seul mot différent ? Dis à l’application qu’ils ne correspondent pas : elle ne lui enverra plus rien. Rajoutez-vous avec un nouveau code, montré en personne.

## Si la clé change plus tard {#changed}

Une clé change quand ton ami restaure son compte, par exemple. L’application te prévient. Si tu avais vérifié cet ami, elle retient aussi tes messages : rien ne part avant que tu vérifies de nouveau, ou que tu choisisses de continuer quand même.

## Dans un groupe {#groups}

Chaque discussion a sa propre clé. Vérifier quelqu’un en privé ne le vérifie donc pas dans un groupe : ça se fait de nouveau, dans le groupe. Un groupe affiche aussi six mots pour la liste de ses membres. Si vous avez les mêmes, vous voyez la même liste.

## D’où viennent les mots {#words}

| | |
|---|---|
| Liste | 7 776 mots anglais, publiée par l’EFF |
| Nombre | 4 mots pour ta clé, 4 pour celle de ton ami |
| Calcul | une empreinte de chaque clé de contact ; l’ordre ne dépend pas de qui regarde |

Pour une discussion à deux, l’application fait aussi un contrôle sans toi : elle publie une empreinte de sa clé dans [le journal public](/wiki/public-log) et compare celle de ton ami. Si elles ne correspondent pas, elle donne l’alerte. Les huit mots restent le seul contrôle qui ne dépend d’aucun serveur.
