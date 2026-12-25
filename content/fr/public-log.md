Le serveur doit publier certaines clés et certaines empreintes dans un journal que tout le monde peut lire. On peut y ajouter une ligne ; en changer ou en retirer une se voit.

## À quoi il sert {#why}

Un serveur malhonnête pourrait donner une fausse clé à une seule personne. Si toutes les clés doivent être dans un journal unique, il doit montrer la fausse à tout le monde, ou montrer deux journaux différents. L’application cherche ces deux signes.

## Ce qu’il contient {#content}

| Ligne | Ce qu’elle permet de vérifier |
|---|---|
| clés des [jetons](/wiki/tokens) | tout le monde a les mêmes, une par usage et par jour |
| clés du serveur et configuration signée | personne ne reçoit d’autres réglages |
| versions de la page web et des applications | la version que tu utilises est publique |
| état des clés de contact | la clé de ton ami est celle qu’il a publiée |
| empreintes des sauvegardes | le serveur ne te rend pas une vieille sauvegarde |
| empreinte du journal d’administration | cet historique ne change pas en silence |

Les clés de contact y figurent sous forme d’empreintes, sous une étiquette que seuls les deux côtés de la discussion peuvent calculer. Qui lit le journal n’y trouve ni nom, ni liste d’amis.

## Comment il est protégé {#how}

- C’est un arbre de Merkle (RFC 9162). Son sommet, une empreinte de 32 octets, dépend de chaque ligne.
- Le serveur signe ce sommet avec SLH-DSA-SHA2-128s.
- L’application garde le dernier sommet vu et demande la preuve que le nouveau le prolonge.
- Les applications s’échangent aussi les sommets dans leurs messages chiffrés. Deux amis à qui on montrerait deux journaux s’en apercevraient.

## Les témoins {#witnesses}

Un témoin est un programme tenu par quelqu’un d’autre que l’opérateur. Il ne signe un sommet que s’il prolonge le précédent.

| Témoins indépendants | Ce que cela apporte |
|---|---|
| aucun, au départ | le serveur est son seul témoin, ce qui ne protège pas contre son opérateur |
| 4, dont 3 signatures exigées : conseillé | un témoin en panne ne bloque rien, un témoin complice ne suffit pas |

Pour devenir témoin d’un serveur :

```sh
qxp witness start --dir temoin \
  --vitrine-url https://chat.example.org --log-key <clé du journal>
```

La commande crée une clé, affiche sa partie publique à donner à l’opérateur, puis surveille le journal. Quand le serveur inscrit aussi des versions d’applications, ajoute `--release-root` et leur clé publique.

## Ce qu’il ne fait pas {#limits}

Le journal rend une tricherie visible, il ne l’empêche pas. Il ne dit rien d’un serveur qui observe les connexions. Il ne remplace pas [les huit mots](/wiki/check-a-friend).
