# Passage du site au domaine `ecoledigitale.cloud`

> **Bascule faite le 18 décembre 2026.** Ce document reste comme trace et pour le retour arrière (SEO R5 du rapport du 2026-12-18, branche `seo/domaine-ecoledigitale-cloud`). **Ne rejouer aucune commande serveur des étapes 1 et 3** : elles remplaceraient les fichiers en place.

## ✅ Bascule faite le 18 décembre 2026

Constat par requêtes publiques, le 18 décembre 2026 à 21 h 28 UTC :

- la pull request #98 est fusionnée (commit `d1f685b`) et déployée : `https://ecoledigitale.cloud/` sert cette version ; adresse canonique, plan de site, `robots.txt` et données structurées sont sur `https://ecoledigitale.cloud` ;
- l'ancienne adresse renvoie en 301 vers la même page du nouveau domaine, chemin et paramètres conservés, en un seul saut (HTTP comme HTTPS) ;
- les liens du site Alliance et d'ImmoTopia pointent sur le nouveau domaine (pull requests fusionnées le même jour).

Sur le serveur (fait à la demande de l'utilisateur, en dehors de ce dépôt ; non relu ici) : la redirection est dans `/etc/nginx/sites-available/ecoledigitale`, et le fichier d'origine est sauvegardé sous `/etc/nginx/sites-available/ecoledigitale.bak-2026-12-18`. **Cette sauvegarde est le retour arrière : ne pas l'écraser.**

Reste à faire : l'étape 4 (Umami, Search Console et son changement d'adresse, Bing, Google Analytics, réglages du tableau de bord), les fiches tierces et les profils.

## Avant la bascule : ne pas fusionner avant l'étape 1 (pour mémoire)

La fusion dans `main` déploie le site. La nouvelle version publie ses adresses canoniques, son plan de site et son `robots.txt` sur `https://ecoledigitale.cloud`. Si ce domaine n'affiche pas encore le site, Google recevrait des adresses de référence qui ne répondent pas.

Un garde-fou a été ajouté au déploiement (`.github/workflows/deploy.yml`, contrôle n° 4) : si `https://ecoledigitale.cloud/robots.txt` n'arrive pas sur le conteneur du site, le déploiement s'arrête **avant** de remplacer la version en ligne. Une fusion trop tôt donne donc un déploiement rouge, sans effet sur le site. Ce filet ne dispense pas de suivre l'ordre.

## État constaté le 18 décembre 2026

| Point                                                     | Constat                                                                             |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| DNS de `ecoledigitale.cloud` et `www.ecoledigitale.cloud` | Adresse `147.93.44.169` (le serveur « alliance »), aucune adresse IPv6, aucun CAA   |
| HTTP sur ces deux noms                                    | Réponse vide : nginx n'a pas de bloc pour eux                                       |
| HTTPS sur ces deux noms                                   | Certificat par défaut du serveur (`srv917891.hstgr.cloud`), donc alerte de sécurité |
| `https://ecoledigitale.allianceconsultants.net`           | Sert le site (200), certificat Let's Encrypt valable jusqu'au 29 janvier 2027       |
| Courrier du domaine (`MX`)                                | Pointe chez Hostinger ; ce chantier n'y touche pas                                  |

Ce tableau date de 17 h 40 UTC : le DNS était en place, il restait le certificat, nginx, puis la fusion.

**Mise à jour du 18 décembre 2026, 18 h 11 UTC : l'étape 1 est faite.** Constat par requêtes publiques (le serveur n'a pas été consulté) :

- certificat Let's Encrypt pour `ecoledigitale.cloud` et `www.ecoledigitale.cloud`, valable jusqu'au 18 mars 2027 ;
- `https://ecoledigitale.cloud/` répond 200 et sert la version en ligne (même `x-commit-sha` et même `robots.txt` que l'ancienne adresse) ;
- `www` et `http` renvoient en 301 vers `https://ecoledigitale.cloud/…` en gardant le chemin ;
- l'adresse canonique des pages est encore l'ancienne, comme attendu à ce stade.

Les contrôles de l'étape 1 passent : reprendre à l'étape 2. L'installation a été faite à la demande de l'utilisateur, en dehors de cette pull request. Le fichier du serveur fait foi ; `infra/nginx/ecoledigitale-cloud.conf` reste la proposition d'origine, alignée sur la durée HSTS relevée en ligne (`max-age=31536000`), sans comparaison ligne à ligne.

## Ce que change la pull request

- **Adresse du site** : `APP_DOMAIN` passe à `ecoledigitale.cloud` dans `.github/workflows/deploy.yml`. Cette seule valeur est compilée dans l'image (`NEXT_PUBLIC_SITE_URL`) et alimente l'adresse canonique de chaque page, le plan de site, `robots.txt`, Open Graph, les données structurées (`@id`, `url`) et le nom d'hôte compté par Umami.
- **Google Analytics** : la balise n'est autorisée que sur `ecoledigitale.cloud` (`lib/consent.ts`). Le visiteur revoit le bandeau de consentement une fois : son choix était enregistré pour l'ancienne adresse.
- **Lien vers CliniquePro** sur `/a-propos` : `https://cliniquepro.cloud/` (CliniquePro change de domaine en même temps ; tant que son domaine n'est pas servi, ce lien ne répond pas : voir « Ordre avec CliniquePro »).
- **Garde-fou de déploiement** décrit plus haut, et contrôles d'après déploiement faits sur la nouvelle adresse.
- **nginx proposé** : `infra/nginx/ecoledigitale-cloud.etape1-http.conf`, `infra/nginx/ecoledigitale-cloud.conf`, `infra/nginx/ecoledigitale-ancienne-adresse.conf`.
- Inchangé : l'identifiant de l'éditeur (`https://allianceconsultants.net#organization`), l'adresse e-mail de contact, l'application (`ecoledigitaleapp.allianceconsultants.net`), les rapports datés de `docs/seo/rapports/`.

## Ordre de bascule

Chaque étape a son contrôle. Ne pas passer à la suivante si le contrôle échoue.

### Étape 1 — Certificat et nginx du nouveau domaine (aucun effet sur l'adresse actuelle) — faite le 18 décembre 2026

**Faite.** Le vhost `/etc/nginx/sites-available/ecoledigitale.cloud` est en place et activé, il sert le même conteneur que l'ancienne adresse (`127.0.0.1:3021`), et le certificat est renouvelé par certbot (informations données par la session qui l'a posé, à la demande de l'utilisateur ; non relues ici). Les commandes ci-dessous restent pour mémoire : **ne pas les rejouer**, elles écraseraient le fichier en place. Seul le contrôle en fin d'étape reste utile.

Sur le serveur « alliance » :

```bash
# 1a. Bloc port 80, le temps d'obtenir le certificat
scp infra/nginx/ecoledigitale-cloud.etape1-http.conf alliance:/tmp/
ssh alliance "sudo cp /tmp/ecoledigitale-cloud.etape1-http.conf /etc/nginx/sites-available/ecoledigitale.cloud \
  && sudo ln -s ../sites-available/ecoledigitale.cloud /etc/nginx/sites-enabled/ecoledigitale.cloud \
  && sudo nginx -t && sudo systemctl reload nginx"

# 1b. Certificat pour les deux noms
ssh alliance "sudo certbot certonly --webroot -w /var/www/html -d ecoledigitale.cloud -d www.ecoledigitale.cloud"

# 1c. Configuration complète (remplace le fichier de 1a)
scp infra/nginx/ecoledigitale-cloud.conf alliance:/tmp/
ssh alliance "sudo cp /tmp/ecoledigitale-cloud.conf /etc/nginx/sites-available/ecoledigitale.cloud \
  && sudo nginx -t && sudo systemctl reload nginx"
```

`nginx -t` doit répondre « successful » avant chaque rechargement (la commande s'arrête sinon).

Contrôle :

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://ecoledigitale.cloud/                              # 200
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://www.ecoledigitale.cloud/tarifs    # 301 https://ecoledigitale.cloud/tarifs
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' http://ecoledigitale.cloud/tarifs         # 301 https://ecoledigitale.cloud/tarifs
curl -s https://ecoledigitale.cloud/ | grep -o '<link rel="canonical"[^>]*>'
```

À ce stade les deux adresses affichent le même site, et l'adresse canonique des pages est encore l'ancienne : c'est normal et sans risque pour Google (le nouveau domaine se présente comme une copie de l'ancien).

### Étape 2 — Fusionner la pull request — faite le 18 décembre 2026 (commit `d1f685b`)

Le déploiement part seul. Les étapes « Garde-fous avant déploiement » et « Vérifier que le bon site répond » doivent être vertes.

Contrôle :

```bash
curl -s https://ecoledigitale.cloud/robots.txt | grep -i sitemap          # Sitemap: https://ecoledigitale.cloud/sitemap.xml
curl -s https://ecoledigitale.cloud/ | grep -o '<link rel="canonical"[^>]*>'   # href="https://ecoledigitale.cloud"
curl -s https://ecoledigitale.cloud/sitemap.xml | grep -c 'https://ecoledigitale.cloud'            # 37 pages au 18 décembre
curl -s https://ecoledigitale.cloud/sitemap.xml | grep -c 'allianceconsultants.net'                # 0
```

### Étape 3 — Rediriger l'ancienne adresse (juste après l'étape 2) — faite le 18 décembre 2026

**Faite. Ne pas rejouer les commandes ci-dessous** : le fichier en place est déjà la redirection, le recopier comme sauvegarde ferait perdre le vhost d'origine. La sauvegarde à garder est `/etc/nginx/sites-available/ecoledigitale.bak-2026-12-18`. Par précaution, la commande de sauvegarde n'écrase plus un fichier existant (`cp -n`).

Entre l'étape 2 et celle-ci, l'ancienne adresse affiche encore le site (avec la nouvelle adresse canonique) mais Google Analytics et Umami n'y comptent plus les visites. À faire dans la foulée.

```bash
scp infra/nginx/ecoledigitale-ancienne-adresse.conf alliance:/tmp/
ssh alliance "sudo cp -n /etc/nginx/sites-available/ecoledigitale /etc/nginx/sites-available/ecoledigitale.bak-\$(date +%F) \
  && sudo cp /tmp/ecoledigitale-ancienne-adresse.conf /etc/nginx/sites-available/ecoledigitale \
  && sudo nginx -t && sudo systemctl reload nginx"
```

Le nom du fichier remplacé (`/etc/nginx/sites-available/ecoledigitale`) est celui noté lors de l'installation d'octobre 2026 ; il n'a pas été relu sur le serveur. Pour le confirmer avant de copier : `ssh alliance "grep -rl 'server_name ecoledigitale.allianceconsultants.net' /etc/nginx/sites-enabled/"`.

Contrôle :

```bash
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://ecoledigitale.allianceconsultants.net/          # 301 https://ecoledigitale.cloud/
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://ecoledigitale.allianceconsultants.net/tarifs    # 301 https://ecoledigitale.cloud/tarifs
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' http://ecoledigitale.allianceconsultants.net/tarifs     # 301 https://ecoledigitale.cloud/tarifs
```

### Étape 4 — Mesure d'audience et outils des moteurs — à faire

- **Umami** : donner au site « EcoleDigitale » le domaine `ecoledigitale.cloud` (même commande qu'à l'étape 7 de `docs/cutover-domaine-marketing.md`, avec le nouveau domaine). Les visites sont comptées dès l'étape 2 (le filtre est dans le site) ; ce réglage garde Umami et le tableau de bord cohérents.
- **Search Console** : créer la propriété du nouveau domaine, y ajouter le compte de service du tableau de bord, envoyer `https://ecoledigitale.cloud/sitemap.xml`, puis déclarer le changement d'adresse depuis l'ancienne propriété (outil « Changement d'adresse » : il faut être propriétaire des deux propriétés avec le même compte Google, et l'ancienne page d'accueil doit déjà rediriger en 301). Garder l'ancienne propriété.
- **Bing Webmaster Tools** : ajouter le nouveau site et envoyer son plan de site.
- **Google Analytics** : dans le flux de données du site, remplacer l'adresse par `https://ecoledigitale.cloud` (l'identifiant de mesure ne change pas).
- **Tableau de bord (mission-control)**, constats du 18 décembre 2026 dans son code :
  - le domaine du site et sa propriété Search Console y sont enregistrés à part (page `/seo/<site>/parametres`) ; ils ne suivent pas Umami ;
  - **avant** de changer le domaine du site, le tableau de bord doit connaître `ecoledigitale.cloud` dans ses profils de blog (`src/lib/seo/superviseur/blog/site-profiles.ts`), sinon le superviseur ne peut plus préparer d'article pour ce site ;
  - journaux des robots : sur le serveur, la table d'hôtes de `/etc/nginx/conf.d/mission-control-seo-robots.conf` ne reconnaît que les anciennes adresses ; y ajouter `ecoledigitale.cloud`, sinon les passages de Googlebot sur le nouveau domaine ne sont pas journalisés (signalé le 18 décembre 2026 par la session qui a posé nginx, non relu ici) ;
  - changer la propriété Search Console **efface** l'historique Search Console importé pour ce site, puis le réimporte depuis la nouvelle propriété, qui démarre vide : à faire en connaissance de cause.

### Étape 5 — Liens venant des autres sites

Les pull requests « nouveaux domaines » du site Alliance et d'ImmoTopia sont fusionnées et en ligne depuis le 18 décembre 2026. Reste à mettre à jour les fiches tierces et les profils.

## Ordre avec CliniquePro

La page `/a-propos` renvoie vers `https://cliniquepro.cloud/`. L'étape 1 de CliniquePro (certificat et nginx de `cliniquepro.cloud`) devait précéder la fusion ici, pour que ce lien réponde dès la mise en ligne : c'est fait, `https://cliniquepro.cloud/` répond 200 depuis le 18 décembre 2026.

## Retour arrière

- **Après l'étape 1 seule** : rien à défaire, l'ancienne adresse n'a pas changé. Pour retirer le nouveau domaine : `sudo rm /etc/nginx/sites-enabled/ecoledigitale.cloud && sudo nginx -t && sudo systemctl reload nginx`.
- **Après l'étape 2** : annuler la fusion (`git revert` du commit de fusion, par pull request) ; le déploiement remet l'ancienne adresse dans l'image.
- **Après l'étape 3** (état actuel) : remettre la sauvegarde `/etc/nginx/sites-available/ecoledigitale.bak-2026-12-18` à la place de `/etc/nginx/sites-available/ecoledigitale` (ou repartir de `infra/nginx/ecoledigitale-site.conf`), puis `sudo nginx -t && sudo systemctl reload nginx`. Pour revenir aussi à l'ancienne adresse canonique, annuler ensuite la fusion comme après l'étape 2.

Une fois le changement d'adresse déclaré dans Search Console, un retour arrière coûte du temps d'indexation : ne le déclarer qu'après quelques jours sans incident.

## Durée des redirections

Garder la redirection de l'ancienne adresse et son certificat au moins un an (certbot renouvelle le certificat seul tant que le bloc port 80 de `ecoledigitale-ancienne-adresse.conf` reste en place).
