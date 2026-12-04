# MineraLink RDC — Procédure commerciale de premier client et de paiement vérifié

**Version : 4 décembre 2026** · Document de fonctionnement du projet pilote, non assimilable à une licence commerciale ni à un avis juridique.

## 1. Objectif concret

Transformer une demande d'entreprise en **prestation précisément définie, acceptée par écrit, réalisée, puis légalement facturée et payée**. La création d'un compte gratuit ou le remplissage d'un formulaire ne vaut jamais commande ferme.

## 2. Parcours commercial

1. Un acheteur ou un fournisseur soumet le formulaire : https://makigodef-lgtm.github.io/maki-digital-services/mineralink/demande-service.html. Le serveur renvoie une référence ML-XXXXXXXX. La demande ne déclenche ni essai, ni encaissement, ni abonnement.
2. L'exploitant lit les nouvelles demandes dans l'espace privé : https://makigodef-lgtm.github.io/maki-digital-services/mineralink/suivi-demandes.html. **Première utilisation :** s'authentifier avec le compte confirmé correspondant à `makigodef@gmail.com`. Aucun autre compte ne doit pouvoir lire ou modifier les dossiers ; les règles RLS sont vérifiées. L'absence de notifications automatiques impose une consultation régulière de cet espace ou du tableau Supabase.
3. Vérifier l'identité professionnelle déclarée, la pertinence du besoin, les sources de marché et la faisabilité, puis classer le contact « Contact établi ».
4. Si le service demandé correspond à un **essai gratuit de 14 jours**, confirmer **par écrit** la date de début, le périmètre exact, la sélection initiale et le deuxième envoi une semaine plus tard. Ne rien facturer à la fin de l'essai sans consentement explicite.
5. Si le besoin est payant, préparer un **devis/proposition** : livrables, quantité ou fréquence, limitations, prix, éventuelles taxes/frais, délai, confidentialité, critères d'acceptation, annulation. L'outil privé prépare un courriel ; l'envoi définitif appartient à l'utilisateur de la messagerie.
6. Enregistrer « Devis accepté » **uniquement sur la base d'une réponse claire** du représentant habilité. Les prix indiqués en ligne ne constituent pas des contrats automatiquement signés.
7. **Avant tout encaissement commercial**, obtenir la formalisation applicable et la confirmation de la banque ou du prestataire de paiement sur le compte marchand et les pièces requises. Facturer conformément au statut et aux règles fiscales effectivement applicables.
8. Sur devis accepté et après validation, transmettre **en privé** le RIB Rawbank autorisé, le montant et la référence. N'afficher aucune donnée bancaire sur le site et ne recevoir jamais les fonds de vente des fournisseurs pour les répartir.
9. Marquer « Crédit bancaire vérifié » **seulement après vérification indépendante du crédit sur un relevé ou portail bancaire**. Une preuve de virement ou capture d'écran du client ne suffit pas.
10. Exécuter la prestation, remettre un livrable traçable et demander le retour du client. Un marché public trouvé ne garantit pas la qualification ou l'attribution du contrat.

## 3. Services et portée réelle

| Service | Offre pilote affichée | Livrable exact |
|---|---:|---|
| Veille fournisseur | 50 USD/mois indicatifs | Une sélection hebdomadaire ciblée par métier et province, accompagnée de sources officielles et échéances |
| Appui documentaire aux achats | 100 USD/mois indicatifs | Une comparaison écrite de trois devis fournis par l'acheteur au maximum |
| Recherche de fournisseurs | À partir de 149 USD, sur devis | Contacts professionnels identifiés, sources et limites des vérifications restant à effectuer |
| Essai introductif | Gratuit pendant 14 jours, après accord | Sélection initiale et deuxième sélection la semaine suivante, selon le secteur |

Les contrats doivent clairement indiquer si un travail sur site, une recherche supplémentaire ou un dossier technique demande une proposition distincte. Aucune entreprise n'est présentée comme « certifiée » sans contrôle indépendant.

## 4. Exemple : COS

Contact : **Sachin Thoppiyil**, Congo Online Solutions SARL. L'entreprise a répondu à propos d'un avis public de réparation de plaques cathodiques. La première action est de confirmer par écrit les spécialités exactes, provinces et interlocuteur, puis de convenir des dates de l'essai gratuit. Préparer un premier relevé de 1 à 3 avis pertinents et sourcés, puis un second une semaine plus tard ; vérifier les échéances sur les avis originaux. Si COS y voit un bénéfice, lui proposer un **premier mois de veille à 50 USD**, soumis à accord écrit, sans rétrofacturation de l'essai.

## 5. Procédure bancaire

Madame Kadikela, Rawbank, a uniquement confirmé la **possibilité de recevoir des virements internationaux** sur présentation du RIB. Cela ne signifie PAS que :
- MineraLink possède un compte marchand activé ou un service Pay By Link ;
- Google Pay, Visa ou Mastercard sont utilisables sur l'application ;
- un client peut être débité automatiquement après l'essai ;
- des abonnements récurrents sont crédités automatiquement sur Rawbank ;
- les formalités de facturation et de fiscalité sont accomplies.

L'activation de ces fonctionnalités nécessite une offre précise du service monétique/acquisition marchands et des preuves techniques (contrat, environnement de test, confirmation bancaire). Ne pas publier un bouton « payer » inopérant ou mensonger.

## 6. Protection des données

Le formulaire commercial stocke le nom de l'entreprise, le contact, l'email, le téléphone facultatif, la province, le besoin et la date de consentement dans Supabase avec un accès privé. Le serveur vérifie la provenance, la taille et la fréquence des demandes ; aucune lecture publique n'est autorisée. Le lien « envoyer plutôt par courriel » constitue la solution de secours.

**Le statut de paiement est un indicateur interne**, pas une connexion bancaire. Il appartient au gestionnaire de vérifier le crédit et de respecter les obligations comptables. Aucun RIB, mot de passe, code OTP ou document d'identité ne doit figurer dans les champs libres.

## 7. Limites opérationnelles encore ouvertes

- Créer/confirmer le compte administrateur `makigodef@gmail.com` dans Supabase Auth pour utiliser l'espace de suivi sécurisé. Ce compte n'est pas créé automatiquement à votre place.
- L'envoi d'un courriel automatique au prospect et l'alerte automatique au gestionnaire **ne sont pas activés**. Consulter directement le suivi et Gmail.
- La réception des paiements réels et le renouvellement automatique ne sont **pas intégrés**.
- Obtenir l'acceptation du statut juridique auprès de la banque et du prestataire et formaliser l'activité avant facturation récurrente.
- Renforcer l'envoi des courriels de confirmation Supabase pour les inscriptions de vrais clients à grande échelle.
- La vérification documentaire des fournisseurs n'est pas automatique.

## 8. Indicateurs à suivre sans inventer de résultats

Chaque semaine, calculer : demandes reçues, entreprises contactées, essais démarrés avec accord, essais réalisés, propositions écrites envoyées, propositions acceptées, factures régulières émises, paiements **vérifiés en banque**, prestations livrées. Toujours distinguer un prospect d'un client payant.

**Tableau de bord privé :** https://makigodef-lgtm.github.io/maki-digital-services/mineralink/suivi-demandes.html

**Projet Supabase :** https://supabase.com/dashboard/project/wzxollkidilsomrjqjja

**Page commerciale publique :** https://makigodef-lgtm.github.io/maki-digital-services/mineralink/demande-service.html
