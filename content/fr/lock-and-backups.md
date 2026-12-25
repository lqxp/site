Le verrou protège les messages rangés sur ton appareil. La sauvegarde ramène ton compte et tes contacts si tu perds tout, mais jamais tes messages.

## Le verrou {#lock}

| | Navigateur | Android |
|---|---|---|
| Ouvrir avec | une phrase secrète, puis aussi une clé d’accès | une phrase secrète, l’empreinte, le visage ou le verrou de l’écran |
| Les données sont chiffrées avec | AES-256-GCM | XChaCha20-Poly1305 |
| La clé vient de | la phrase, par Argon2id | la phrase, par Argon2id, ou le magasin de clés d’Android |

- La **phrase secrète** fait au moins 12 caractères et ne doit pas être devinable. Elle ne quitte pas l’appareil. Personne ne peut la retrouver pour toi.
- **Sans phrase**, le compte s’ouvre tout seul dans ce navigateur. Qui ouvre le navigateur lit tes messages.
- Le **verrouillage automatique** se règle à 1, 5, 15 ou 60 minutes.
- L’**effacement** après 5, 10 ou 20 essais ratés est facultatif. C’est l’application qui compte : il n’arrête pas quelqu’un qui a copié le disque. Contre lui, seule compte la qualité de la phrase.

Un verrou ne protège pas un appareil déjà ouvert.

## La sauvegarde du compte {#backup}

L’application l’envoie toute seule au serveur : au plus six heures après un changement, et au moins tous les 30 jours. Elle est chiffrée avec XChaCha20-Poly1305, avec une clé tirée de tes 24 mots. Le serveur garde un bloc qu’il ne peut pas ouvrir et qui n’est rattaché à aucun compte dans sa base.

| Dedans | Pas dedans |
|---|---|
| ton nom, ton profil et ton image | tes messages |
| tes contacts, et s’ils sont vérifiés | tes fichiers |
| les personnes bloquées | les clés de tes appareils |
| tes réglages et la clé d’identité de ton compte | les clés de tes discussions |

Une sauvegarde que plus aucun appareil ne renouvelle est effacée au bout de 180 jours.

## Retrouver ton compte {#restore}

1. Choisis « Mot de passe oublié » sur la page de connexion.
2. Donne ton identifiant et tes 24 mots, puis un nouveau mot de passe.
3. Tes contacts reviennent. Ton appareil a une nouvelle clé : tes amis voient qu’elle a changé et devraient [te vérifier de nouveau](/wiki/check-a-friend#changed).

Si une discussion ne revient pas, échangez une nouvelle invitation.

> Te déconnecter efface les messages de cet appareil. Tes 24 mots ne les ramènent pas.

Pour garder tes messages, garde au moins deux [appareils reliés](/wiki/devices).
