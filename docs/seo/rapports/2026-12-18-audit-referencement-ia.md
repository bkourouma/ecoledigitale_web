---
type: rapport-seo
site: 'ecoledigitale.allianceconsultants.net'
nom: 'EcoleDigitale'
date: 2026-12-18
source: audit-chantier
auteur: 'Claude (Sonnet) — recherche référencement IA du 2026-12-18'
recommandations: 12
priorite_haute: 4
priorite_moyenne: 5
priorite_basse: 3
---

# Rapport SEO · ecoledigitale.allianceconsultants.net · 18 décembre 2026

> Audit « identité de l'éditeur et visibilité dans les IA » d'EcoleDigitale, fait le 18 décembre 2026 à partir du code du dépôt (`origin/main`), de requêtes directes sur le site et du rapport de recherche du même jour. Rapport figé.

Légende des sources : **[code]** vérifié dans le dépôt ou par requête directe le 18 décembre ; **[externe]** relevé par recherches web faites depuis les États-Unis, non recoupé ; **[GSC]** constat Search Console du 6 décembre, à revérifier.

## Sommaire

1. Synthèse
2. Chiffres clés
3. Plan d'action
4. Analyse page par page
5. Site entier
6. Concurrence et objectifs
7. Mots-clés proposés
8. Annexes
9. Méthode et limites

## 1. Synthèse

La technique est saine : aucun blocage côté robots, le texte est présent sans JavaScript, et les robots des IA reçoivent bien les pages [code]. Le problème est ailleurs : la page d'accueil n'était pas indexée par Google au dernier constat [GSC], aucune page tierce solide ne parle d'EcoleDigitale, et aucun avis n'existe [externe]. Une IA reconstitue une marque à partir de faits concordants trouvés à plusieurs endroits ; ici, ils sont rares.

Dans le code, trois écarts d'identité existaient. Cette pull request en corrige deux et demi : l'éditeur est maintenant déclaré comme la même entité que sur allianceconsultants.net, le logiciel est déclaré sur l'accueil, et la raison sociale est visible sur deux pages. Ces données structurées ont peu d'effet mesuré sur les IA : elles servent surtout à la cohérence et à Bing.

Les trois actions les plus rentables restent hors du site et à votre main : faire indexer l'accueil (liens venant de sites indépendants), créer des fiches sur les comparateurs avec des avis réels, et décider d'un domaine propre.

## 2. Chiffres clés

| Constat                                                              | Valeur                                               | Source                  |
| -------------------------------------------------------------------- | ---------------------------------------------------- | ----------------------- |
| Accueil : réponse HTTP                                               | 200                                                  | code (requête du 18/12) |
| Accueil : `noindex`                                                  | Aucun (ni balise, ni en-tête)                        | code                    |
| Accueil : adresse canonique                                          | Sur elle-même                                        | code                    |
| Robots IA (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Bingbot) | 200, pages reçues                                    | code                    |
| Texte sans JavaScript                                                | Oui, environ 1 300 mots                              | code                    |
| Plan de site                                                         | 37 pages, dates réelles tenues à la main             | code                    |
| `/tarifs`                                                            | Aucun montant, trois offres sur devis                | code                    |
| Accueil dans l'index Google                                          | « Explorée, actuellement non indexée » au 6 décembre | GSC, à revérifier       |
| Clics Search Console, 28 jours au 11/12                              | 0 (3 sur les 28 jours d'avant)                       | état des lieux du 14/12 |
| Fiches tierces                                                       | Une seule (SaaSworthy), vide                         | externe                 |
| Avis clients, articles de presse                                     | Aucun                                                | externe                 |

## 3. Plan d'action

| N°  | Priorité | Action                                                             | Recommandation                                       | Page                            | Effort    | Section |
| --- | -------- | ------------------------------------------------------------------ | ---------------------------------------------------- | ------------------------------- | --------- | ------- |
| R1  | Haute    | Déclarer l'éditeur comme une seule entité                          | Fait dans cette pull request                         | Toutes (Organization)           | Petit     | 5       |
| R2  | Haute    | Déclarer le logiciel sur l'accueil                                 | Fait dans cette pull request                         | `/`                             | Petit     | 4.1     |
| R3  | Moyenne  | Afficher la raison sociale de l'éditeur                            | Fait dans cette pull request                         | `/a-propos`, `/confidentialite` | Petit     | 4.2     |
| R4  | Haute    | Faire indexer l'accueil par Google                                 | À votre main : revérifier puis demander l'indexation | `/`                             | Petit     | 5       |
| R5  | Haute    | Décider d'un domaine propre                                        | Décision du propriétaire                             | Site entier                     | Moyen     | 5       |
| R6  | Haute    | Créer les fiches sur les comparateurs                              | À votre main                                         | Hors site                       | Important | 6       |
| R7  | Moyenne  | Demander des avis réels                                            | À votre main                                         | Hors site                       | Moyen     | 6       |
| R8  | Moyenne  | Décider d'afficher un prix « à partir de »                         | Décision du propriétaire                             | `/tarifs`                       | Petit     | 4.3     |
| R9  | Moyenne  | Vérifier Bing Webmaster Tools et activer IndexNow                  | À votre main                                         | Site entier                     | Petit     | 5       |
| R10 | Moyenne  | Contrôler Search Console (fonctions IA, rapport « IA générative ») | À votre main                                         | Site entier                     | Petit     | 5       |
| R11 | Basse    | Presse locale et panafricaine                                      | À votre main                                         | Hors site                       | Important | 6       |
| R12 | Basse    | Une démonstration en vidéo sur YouTube                             | À votre main                                         | Hors site                       | Moyen     | 6       |

## 4. Analyse page par page

### 4.1 https://ecoledigitale.allianceconsultants.net/

- **Constat [code]** : le plan émettait `Organization` et `WebSite` (layout) et une `FAQPage`. Le logiciel n'était pas déclaré, alors que le constructeur `buildSoftwareApplication` existait et servait sur les pages `/modules/<slug>`.
- **Diagnostic** : une IA ou Bing qui lit l'accueil n'y trouve pas de déclaration « ceci est un logiciel ». Écart signalé en 8.3 du rapport de recherche.

#### R2 · Déclarer le logiciel sur l'accueil

- **Type** : Priorité haute · Technique · effort petit
- **Page** : `/`
- **Mots-clés visés** : logiciel de gestion scolaire Côte d'Ivoire

Fait dans cette pull request. Un bloc `SoftwareApplication` est ajouté : nom EcoleDigitale, catégorie `BusinessApplication`, système `Web`, langue `fr`, éditeur relié par `@id` à l'`Organization` du site. La description reprend mot pour mot le paragraphe d'introduction visible de la page (il vient désormais d'une constante unique, le texte affiché ne change pas). Aucun `offers`, aucune note, aucun avis. Le paramètre `applicationCategory` du constructeur est facultatif : les packs gardent `EducationalApplication`.

### 4.2 /a-propos et /confidentialite

- **Constat [code]** : l'éditeur n'y était nommé que « Alliance Consultants ». La raison sociale (Alliance Computer Consultants) et l'année de création (2003) étaient absentes du site.

#### R3 · Afficher la raison sociale de l'éditeur

- **Type** : Priorité moyenne · Réécrire · effort petit
- **Page** : `/a-propos`, `/confidentialite`

Fait dans cette pull request, une seule fois par page. `/a-propos` : « Alliance Consultants (raison sociale : Alliance Computer Consultants), éditeur de logiciels à Abidjan depuis 2003 ». `/confidentialite` : « Alliance Consultants (raison sociale : Alliance Computer Consultants), société créée en 2003, Abidjan, Côte d'Ivoire ». Les dates de ces deux pages sont mises à jour au 2026-12-18 (`STATIC_PAGE_LASTMOD.aPropos` et `updatedAt` de `content/confidentialite.mdx`). Les autres dates du plan de site ne changent pas, y compris l'accueil dont le texte visible est identique.

### 4.3 /tarifs

- **Constat [code]** : aucun montant, trois offres « sur devis ». Conforme à la décision actuelle du propriétaire.
- **Constat [externe]** : une IA à qui l'on demande le prix d'un logiciel d'école cite les éditeurs qui donnent un chiffre.

#### R8 · Décider d'afficher un prix « à partir de »

- **Type** : Priorité moyenne · Ajouter du contenu · effort petit
- **Page** : `/tarifs`

Décision qui vous revient. Aujourd'hui le choix est de ne publier aucun montant ; cette pull request n'y touche pas et n'ajoute ni prix ni `offers`. Option à étudier : une mention « à partir de … FCFA par élève et par an », en gardant le devis pour le détail. Aucun chiffre n'est proposé ici : il n'existe dans aucune source du dépôt.

## 5. Site entier

**Technique [code]** : robots autorisés, 200 pour les robots d'IA, texte sans JavaScript, adresse canonique correcte, plan de site à dates réelles. Rien à débloquer.

**Identité [code]** : avant cette pull request, `parentOrganization` était écrit en ligne, sans `@id`, sans raison sociale, sans date de création, sans profils.

#### R1 · Déclarer l'éditeur comme une seule entité

- **Type** : Priorité haute · Technique · effort petit
- **Page** : site entier (`Organization` du layout)

Fait dans cette pull request. `parentOrganization` porte désormais l'`@id` `https://allianceconsultants.net#organization` (celui qu'émet le site Alliance), le nom d'usage, la raison sociale (`legalName` et `alternateName`), `foundingDate` 2003 et les quatre profils officiels de l'éditeur (LinkedIn, Facebook, YouTube, X). Les valeurs viennent de `PUBLISHER` (`lib/site/contact.ts`). Pas de rue : aucune n'est publiée. EcoleDigitale lui-même n'a aucun profil officiel : pas de `sameAs` sur son `Organization`. Les autres constructeurs du fichier (équipe éditoriale, `Article`, `Person`) désignent EcoleDigitale, pas l'éditeur : rien à aligner. Le fichier de contrat `specs/002-hub-ressources/contracts/jsonld-outputs.contract.md` est mis à jour.

#### R4 · Faire indexer l'accueil par Google

- **Type** : Priorité haute · Technique · effort petit
- **Page** : `/`

À votre main. Le 6 décembre, l'accueil était « explorée, actuellement non indexée » [GSC] ; à revérifier dans Search Console, puis demander l'indexation. Le code n'est pas en cause (200, pas de `noindex`, canonique sur elle-même). Ce statut traduit le plus souvent un jugement sur l'intérêt de la page, donc un manque de liens et de mentions venant d'ailleurs (R6, R7, R11).

#### R5 · Décider d'un domaine propre

- **Type** : Priorité haute · Technique · effort moyen
- **Page** : site entier

Décision qui vous revient. Un sous-domaine d'Alliance se lit mal, se cite mal et ne peut pas servir d'adresse sur une fiche de comparateur. Coût : un nom de domaine et une redirection propre. Le choix du nom est l'occasion de se distinguer des homonymes (voir 6). Non fait ici : un changement de domaine touche l'`@id` de l'organisation et tous les liens.

#### R9 · Bing Webmaster Tools et IndexNow

- **Type** : Priorité moyenne · Technique · effort petit
- **Page** : site entier

À votre main. Non contrôlé par le relevé. Bing alimente Copilot et, selon plusieurs études, une part de ChatGPT.

#### R10 · Search Console : fonctions IA

- **Type** : Priorité moyenne · Technique · effort petit
- **Page** : site entier

À votre main. Vérifier que le réglage des fonctions IA est sur « inclus » et ouvrir le rapport « IA générative ».

## 6. Concurrence et objectifs

**Relevé externe, non recoupé, recherches faites depuis les États-Unis [externe]** :

- Une seule fiche tierce (SaaSworthy), vide. Aucun avis, aucun article de presse.
- « École digitale » est une expression courante. Un service du ministère (EcoleMedia) porte un nom proche. Les IA peuvent confondre.
- Sur les recherches d'acheteurs, un concurrent (Lakoli) ressort, relayé par la presse (Fraternité Matin).

Le levier principal est donc hors du site : une marque est un ensemble de faits concordants trouvés à plusieurs endroits.

#### R6 · Créer les fiches sur les comparateurs

- **Type** : Priorité haute · Nouvelle page · effort important
- **Page** : hors site
- **Mots-clés visés** : logiciel gestion école Côte d'Ivoire

À votre main. Fiches complètes sur Capterra France, Appvizer, La Fabrique du Net, GetApp et GoAfricaOnline, avec la même description courte partout, la raison sociale de l'éditeur et 2003 comme année de création (cohérent avec le site après cette pull request). Compléter ou corriger la fiche SaaSworthy.

#### R7 · Demander des avis réels

- **Type** : Priorité moyenne · Ajouter du contenu · effort moyen
- **Page** : hors site

À votre main. Aujourd'hui : zéro avis. Demander à cinq à dix clients de laisser un avis réel sur Capterra et sur Google. Ne rien publier qui ne soit réel : ce site n'émet volontairement aucune note ni avis dans ses données structurées.

#### R11 · Presse locale et panafricaine

- **Type** : Priorité basse · Nouvelle page · effort important
- **Page** : hors site

À votre main. Agence Ecofin, CIO Mag, Fraternité Matin, Abidjan.net. Un article repris vaut plus que dix communiqués.

#### R12 · Une démonstration en vidéo sur YouTube

- **Type** : Priorité basse · Nouvelle page · effort moyen
- **Page** : hors site

À votre main. La chaîne de l'éditeur existe déjà. Une démonstration en français dont le titre reprend la question de l'acheteur, avec description détaillée et lien vers le site.

## 7. Mots-clés proposés

Rien à signaler. Cette pull request ne change aucun titre ni aucune description de page.

## 8. Annexes

Fichiers lus dans le dépôt : `lib/site/contact.ts`, `lib/seo/jsonld.ts`, `lib/seo/lastmod.ts`, `app/layout.tsx`, `app/sitemap.ts`, `app/(marketing)/page.tsx`, `app/(marketing)/a-propos/page.tsx`, `app/(marketing)/modules/[slug]/page.tsx`, `content/confidentialite.mdx`, `specs/002-hub-ressources/contracts/jsonld-outputs.contract.md`, rapport `docs/seo/rapports/2026-12-14-etat-des-lieux.md`.

Écart entre le rapport de recherche et le code : aucun constaté. Les trois écarts de 8.3 pour EcoleDigitale (identité de l'éditeur, logiciel de l'accueil) se confirment dans le code.

## 9. Méthode et limites

- Code lu sur `origin/main` au 18 décembre 2026 ; vérifications : lint, contrôle des types et tests unitaires dans un arbre de travail séparé. Aucun `next build` : l'intégration continue construit le site sur la pull request.
- Requêtes directes du 18 décembre : accueil en 200, sans `noindex`, canonique sur elle-même, pages reçues par les robots des IA, `/tarifs` sans montant.
- Non vérifié : l'état d'indexation actuel dans Search Console (constat du 6 décembre), Bing Webmaster Tools, le rendu réel des nouvelles données structurées après déploiement (test des résultats enrichis à faire après fusion).
- Le relevé externe vient de recherches faites depuis les États-Unis : les résultats vus depuis Abidjan peuvent différer.
- Les données structurées ont peu d'effet mesuré sur les IA. Aucun résultat n'est promis ; juger sur trois à six mois.
