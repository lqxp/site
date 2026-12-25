Le serveur garde le moins possible, et presque tout a une date de fin. Un message chiffré reste sept jours au plus, même si personne n’est venu le chercher.

<!-- scene: stored -->

## Ce qui passe {#moving}

| Quoi | Combien de temps |
|---|---|
| Code court d’invitation | 10 minutes |
| Numéro d’un envoi, pour éviter les doublons | 49 heures |
| Numéro d’un jeton dépensé | 3 jours |
| Enveloppe : message, réaction, accusé | 7 jours au plus |
| Fichier, image, changement de groupe | 7 jours au plus |
| « Écrit… », signaux d’un appel, essais de connexion ratés | en mémoire, jamais écrits |

Une enveloppe est rangée avec un numéro d’ordre, son étiquette et son jour. L’étiquette contient l’heure en cours. Ni l’adresse internet ni le compte n’y figurent.

La Poste garde aussi, le même temps, les états signés de sa liste. Ils sont datés et se suivent à deux secondes au plus près : ils permettent de savoir à peu près quand une enveloppe est arrivée, pas de qui elle vient.

## Ce qui dure {#lasting}

| Quoi | Contenu | Combien de temps |
|---|---|---|
| Compte | empreinte de l’identifiant, données OPAQUE, jour de création, semaine de la dernière connexion, badges accordés par le serveur | jusqu’à ce que tu le supprimes, ou 180 jours sans connexion |
| Session d’un appareil | un numéro, une clé publique, une heure de fin | 365 jours, prolongés quand l’appareil sert |
| Sauvegarde du compte | un bloc chiffré, rattaché à aucun compte | 180 jours sans renouvellement |
| Invitation à s’inscrire | empreinte du code, dernier jour | jusqu’à son usage ou sa fin |
| Signalement | chiffré pour les appareils des administrateurs | 30 jours par défaut |
| Canal public | ses messages, que tout le monde peut lire | sans limite |
| Journal public | [des clés et des empreintes](/wiki/public-log) | sans limite |
| Journal d’administration | les actions des administrateurs, à l’heure près | sans limite |

Le serveur connaît seulement la semaine de ta dernière connexion. Un compte abandonné est donc supprimé entre 180 et 193 jours après elle.

## Les copies de secours {#copies}

Un opérateur peut sauvegarder sa base. Ces copies sont chiffrées pour une clé qui n’a pas à rester sur le serveur, et effacées au bout de 30 jours. Une donnée supprimée peut donc rester jusqu’à 30 jours dans une copie, ou plus longtemps si l’opérateur la range ailleurs.

## Ce qui n’est jamais enregistré {#never}

- le texte de tes messages, tes fichiers en clair, le son d’un appel ;
- ton mot de passe, tes 24 mots, ton identifiant en clair ;
- la liste de tes contacts ou de tes groupes ;
- qui a écrit à qui ;
- un journal des visites ou des adresses internet.

C’est ce que fait notre programme, sous [licence libre](/wiki/check-the-code#source). Une machine peut toujours être modifiée par la personne qui la tient.
