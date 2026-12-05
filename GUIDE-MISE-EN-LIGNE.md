# Café Mammouth : mettre le site en ligne

Compte une heure ou deux, une seule fois. Ensuite, publier un article ou une date se fait depuis une page d'administration, sans code.

Ce qu'on met en place :
- **GitHub** garde les fichiers du site (gratuit).
- **Netlify** construit le site et le met en ligne (gratuit pour un site comme celui-ci).
- **Sveltia CMS** est l'interface d'édition, à l'adresse `/admin` du site.
- **Tally** gère les formulaires (tes formulaires existants).

---

## 1. Créer le compte GitHub

1. Va sur github.com et crée un compte gratuit.
2. Active tout de suite la double authentification : Settings → Password and authentication → Two-factor authentication. C'est la clé de ton site : protège-la.

## 2. Créer le dépôt et y mettre les fichiers

1. Sur GitHub, clique sur **New repository**.
2. Nom : `cafe-mammouth`. Tu peux le laisser privé. Ne coche rien d'autre. Clique sur **Create repository**.
3. Sur la page du dépôt vide, clique sur **uploading an existing file**.
4. Dézippe `cafe-mammouth-site.zip` sur ton ordinateur, ouvre le dossier, sélectionne **tout son contenu** (pas le dossier lui-même) et glisse-le dans la page.
5. En bas, clique sur **Commit changes**.

Plus simple : dis-moi le nom du dépôt une fois créé, et je peux y envoyer les fichiers moi-même depuis ici.

## 3. Mettre le site en ligne avec Netlify

1. Va sur netlify.com et crée un compte **avec ton compte GitHub** (bouton « Sign up with GitHub »).
2. **Add new project** → **Import an existing project** → **GitHub** → choisis `cafe-mammouth`.
3. Netlify lit les réglages tout seul (commande `npm run build`, dossier `_site`). Clique sur **Deploy**.
4. Dans les réglages du projet, change le nom pour `cafe-mammouth`. L'adresse devient `https://cafe-mammouth.netlify.app`. Si ce nom est pris, choisis-en un autre et note-le.
5. Active aussi la double authentification sur Netlify (User settings → Security).

Le site est en ligne. Il se reconstruit tout seul, en une minute environ, à chaque modification.

## 4. Brancher l'interface d'édition

Il faut dire à GitHub que Netlify a le droit de te connecter à `/admin`.

**Sur GitHub :**
1. Ta photo en haut à droite → Settings → Developer settings → **OAuth Apps** → **New OAuth App**.
2. Remplis :
   - Application name : `Café Mammouth admin`
   - Homepage URL : l'adresse de ton site (par exemple `https://cafe-mammouth.netlify.app`)
   - Authorization callback URL : `https://api.netlify.com/auth/done`
3. Clique sur **Register application**, puis sur **Generate a new client secret**. Garde la page ouverte : tu as besoin du **Client ID** et du **Client secret**.

**Sur Netlify :**
4. Dans les réglages du projet, cherche la section **OAuth** (dans « Access & security »), puis **Install provider** → **GitHub**.
5. Colle le Client ID et le Client secret, et enregistre.

**Dans les fichiers du site (directement sur GitHub) :**
6. Ouvre `src/admin/config.yml`, clique sur le crayon pour le modifier.
7. Remplace `NOM-DU-COMPTE` par ton nom d'utilisateur GitHub. Si l'adresse de ton site n'est pas `cafe-mammouth.netlify.app`, corrige-la aux deux endroits (`site_url` et `display_url`). Clique sur **Commit changes**.

**Essai :**
8. Va sur `https://cafe-mammouth.netlify.app/admin/`, clique sur **Se connecter avec GitHub**. Tu vois trois rubriques : **Journal**, **Agenda** et **Réglages**.

## 5. Les formulaires Tally

- Le site affiche tes formulaires « Je deviens sociétaire du Café Mammouth 🦣 » et « Construire l'asso du Café Mammouth 🦣 ».
- Le formulaire « Café Mammouth : les nouvelles » (inscription à la lettre, en bas de chaque page) est en brouillon : **publie-le dans Tally**, sinon le cadre reste vide.
- Pour changer de formulaire plus tard : Réglages → colle le code du formulaire (les lettres à la fin de son lien Tally).

## 6. Au quotidien

- **Écrire un article** : `/admin` → Journal → Nouvel article → Publier. Il apparaît sur la page Journal et sur l'accueil.
- **Ajouter une date** : `/admin` → Agenda → Nouvelle date. Choisis le type « Réunion de construction » pour qu'elle s'affiche aussi sur la page de l'association. Les dates passées rangent toutes seules dans « Déjà passé ».
- **Mettre à jour le compteur de la pastille** : `/admin` → Réglages → nombre de personnes préinscrites. Tant qu'il est à 0, la pastille affiche « Vous ? Soyez parmi les premiers sociétaires ».
- **Donner l'accès à quelqu'un de l'association** : la personne crée un compte GitHub (avec la double authentification), puis sur ton dépôt : Settings → Collaborators → Add people. Elle peut ensuite se connecter à `/admin`. Retire l'accès de la même façon quand quelqu'un part.

## 7. À compléter avant d'annoncer le site

- [ ] Les mentions légales (`src/mentions-legales.njk`) : qui publie le site, adresse, SIREN, contact.
- [ ] La durée de conservation des données et l'e-mail de contact dans la page Confidentialité (`src/confidentialite.njk`).
- [ ] L'illustration de Coolos à la place du rond vert (dépose l'image dans `src/images/` et dis-moi son nom, je fais le branchement).
- [ ] Le lien Instagram et l'e-mail de contact : `/admin` → Réglages.
- [ ] Plus tard, un vrai nom de domaine (par exemple `cafemammouth.fr`) : il se branche dans Netlify → Domain management.

## Pourquoi c'est sûr

- Le site en ligne n'est que des fichiers : pas de base de données ni de code qui tourne sur le serveur, donc presque rien à pirater et aucune mise à jour à faire.
- Pour modifier le site, il faut un compte GitHub autorisé sur le dépôt. D'où l'importance de la double authentification.
- Les polices sont hébergées sur le site (pas d'appel à Google) et aucun cookie de suivi n'est déposé.
- Les réponses aux formulaires sont stockées chez Tally, dans l'Union européenne.
