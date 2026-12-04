# MineraLink RDC — vitrine et espace client pilote

- `index.html` : vitrine bilingue et accès aux services.
- `espace-client.html` : espace Supabase (authentification, enregistrement d'entreprises, demandes de devis, invitations, propositions).
- `demande-rfq.html` : préparation d'une demande sans compte, avec transfert volontaire par e-mail. Ce formulaire **n'enregistre pas** les données dans Supabase.
- `commencer.html` : instructions pour les acheteurs et fournisseurs.
- Aucune solution d'encaissement, aucun agrément commercial et aucun fournisseur certifié ne sont confirmés.
- `demande-service.html` : formulaire professionnel sans compte enregistré dans `commercial_requests` avec référence de suivi (aucun paiement).
- `suivi-demandes.html` : suivi commercial réservé au compte administrateur confirmé, sans accès bancaire intégré.
- `commissions.html` : propositions et approbations de commissions **non contraignantes tant qu'aucun contrat de courtage et aucune vente n'est établie** ; suivi des virements déclarés, sans débit ni connexion bancaire.

## Hébergement et données

Le site est publié par GitHub Actions / GitHub Pages. L'adresse à vérifier depuis un navigateur externe est :
https://makigodef-lgtm.github.io/maki-digital-services/mineralink/

La base PostgreSQL Supabase `mineralink-rdc` contient notamment les tables `organizations`, `memberships`, `rfqs`, `invitations`, `quotes`, `supplier_directory`, `commercial_requests`, `quote_selections` et `commission_cases`. La sécurité RLS est activée. L'inscription dépend des confirmations e-mail et des URL autorisées dans les paramètres Auth du projet.

Le 14 novembre 2026, un scénario SQL simulant deux comptes (acheteur et fournisseur), une demande, une invitation et un devis a réussi. La transaction a été annulée pour ne laisser aucune donnée fictive. **Cet essai ne remplace pas un test navigateur avec deux adresses email confirmées.**

## Parcours complet

1. L'acheteur crée et confirme son compte, puis enregistre son entreprise.
2. Le fournisseur crée et confirme son compte, publie facultativement sa fiche de spécialité et de localisation. L'acheteur peut utiliser la recherche automatique de correspondances (mots-clés et zone), puis décider d'inviter ou non un fournisseur.
3. L'acheteur soumet une demande et invite le fournisseur.
4. Le fournisseur consulte la demande et enregistre un devis.
5. L'acheteur consulte les devis et peut en sélectionner un. Le fournisseur peut accuser réception ou décliner cette sélection.
6. La sélection d'un devis est **non contractuelle** : les parties établissent séparément un éventuel contrat/bon de commande et se paient directement ; aucun paiement marchand réel n'est activé. Aucun message d'invitation n'est envoyé automatiquement hors de l'espace client, faute de fournisseur de notifications configuré.

## Commissions, 4 décembre 2026

Quand un fournisseur reconnaît la sélection d'un devis, un dossier de commission provisoire est créé automatiquement dans `commission_cases`, si ce dossier n'existe pas déjà. Son taux n'est **pas** déduit d'une supposition : il doit être proposé par l'administrateur MineraLink puis accepté par le propriétaire de l'entreprise fournisseur.

- Le calcul est une **estimation sur le montant du devis** ; il ne confirme pas que le fournisseur a été payé ou que la livraison a eu lieu.
- Après approbation, l'administration peut demander un virement volontaire. Un fournisseur peut déclarer une référence, ce qui ne vaut pas preuve de crédit bancaire.
- Le marquage « crédit vérifié » suppose une consultation manuelle du relevé ou de Rawbank Online par le titulaire ; il n'est pas réalisé par API.
- Aucune donnée RIB complète, mot de passe bancaire ou clé privée n'est publiée dans GitHub.
- Une **autorisation marchande et une interface technique Rawbank ou un prestataire de paiement** sont toujours requises pour automatiser un paiement réel, un split payment ou un prélèvement sur les fonds du fournisseur.
- Le compte administrateur confirmé `makigodef@gmail.com` doit être créé par son titulaire dans Supabase Auth avant utilisation administrative. La connexion ne doit jamais utiliser des identifiants fournis dans le chat.

Le projet se limite à la mise en relation et au sourcing industriel. Ne jamais annoncer un agrément qui n'a pas été obtenu. GitHub Pages est statique ; Supabase héberge les données, pas les transactions financières.
