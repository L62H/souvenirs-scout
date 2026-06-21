# 🏕️ Mettre le site en ligne gratuitement (24h/24)

Ce guide est pensé pour un **débutant total**. Choisis **UNE** des deux méthodes.
La méthode **Netlify par glisser-déposer** est la plus simple : aucune installation, 5 minutes.

---

## ✅ Avant de commencer

- Tout le site se trouve dans le dossier **`souvenirs-scout`**.
- Ce dossier contient : `index.html`, `journal.html`, `galerie.html`,
  les dossiers `css`, `js`, et `images`.
- Ne renomme **jamais** `index.html` : c'est la page d'accueil reconnue par tous les hébergeurs.

---

## 🟢 Méthode 1 — Netlify Drop (la plus simple, sans compte technique)

1. Va sur **https://app.netlify.com/drop**
2. Ouvre ton explorateur de fichiers et repère le dossier **`souvenirs-scout`**.
3. **Glisse-dépose le dossier entier** dans la zone indiquée sur la page Netlify.
4. Patiente quelques secondes : Netlify met le site en ligne et te donne une adresse
   du type `https://nom-au-hasard-12345.netlify.app`.
5. C'est en ligne, accessible partout dans le monde, 24h/24 ! 🎉

**Pour personnaliser l'adresse** (ex. `ma-troupe-scoute.netlify.app`) :
- Crée un compte gratuit (bouton « Sign up », connexion possible avec Google).
- Dans le tableau de bord du site → **Site settings → Change site name**.

**Pour mettre à jour le site plus tard** (nouvelles photos, nouveau récit) :
- Modifie tes fichiers sur l'ordinateur, puis retourne sur la page du site dans Netlify
  → onglet **Deploys** → reglisse le dossier `souvenirs-scout`. La nouvelle version remplace l'ancienne.

---

## 🔵 Méthode 2 — GitHub Pages (idéale pour garder un historique)

> Un peu plus long, mais gratuit et très durable. Il faut un compte GitHub (gratuit).

1. Crée un compte sur **https://github.com** (bouton « Sign up »).
2. Clique sur le **« + »** en haut à droite → **New repository**.
   - **Repository name** : `souvenirs-scout`
   - Coche **Public**, puis **Create repository**.
3. Sur la page du dépôt vide, clique sur **« uploading an existing file »**
   (lien dans le texte « …or upload an existing file »).
4. **Glisse-dépose le CONTENU** du dossier `souvenirs-scout`
   (c'est-à-dire `index.html`, `journal.html`, `galerie.html`, et les dossiers `css`, `js`, `images`).
   ⚠️ Important : tu déposes ce qu'il y a **à l'intérieur** du dossier, pas le dossier lui-même,
   pour que `index.html` soit bien à la racine.
5. En bas, clique sur **Commit changes**.
6. Va dans l'onglet **Settings** du dépôt → menu de gauche **Pages**.
7. Sous **Branch**, choisis **main** et le dossier **/ (root)**, puis **Save**.
8. Patiente 1 à 2 minutes : ton site sera disponible à l'adresse
   `https://TON-PSEUDO.github.io/souvenirs-scout/`

**Pour mettre à jour** : reviens dans le dépôt → **Add file → Upload files** → dépose les fichiers modifiés → **Commit**.

---

## 🟣 Méthode 3 — Vercel (alternative, similaire à Netlify)

1. Va sur **https://vercel.com** et crée un compte gratuit (connexion avec GitHub conseillée).
2. **New Project** → tu peux importer un dépôt GitHub (voir Méthode 2) ou utiliser leur CLI.
3. Vercel détecte un site statique automatiquement : clique **Deploy**.
4. Adresse fournie du type `https://souvenirs-scout.vercel.app`.

> Pour un simple glisser-déposer sans rien installer, **Netlify Drop (Méthode 1)** reste le plus rapide.

---

## 🖼️ Ajouter de nouvelles photos plus tard

1. Mets tes nouvelles photos dans `images/galerie/`
   (idéalement nommées `souvenir-045.jpg`, `souvenir-046.jpg`, etc.).
2. Ouvre `galerie.html` et copie/colle un bloc `<figure class="galerie__item">…</figure>`
   en changeant le nom du fichier image et le texte `alt`.
3. Remets le site en ligne (voir « Pour mettre à jour » selon ta méthode).

💡 **Conseil photos** : pour un site rapide, garde des images de largeur ≤ 1600 px
et un poids ≤ 500 Ko chacune. Tu peux les compresser gratuitement sur https://squoosh.app.

---

## 🔒 Un mot sur la vie privée

Le site montre des photos de membres de la troupe, dont des mineurs.
Avant une mise en ligne **publique**, assure-toi d'avoir l'accord des familles
(droit à l'image). Si tu préfères un accès restreint, Netlify propose une option
**mot de passe** (Site settings → Access control) sur ses offres, ou tu peux
simplement ne pas communiquer l'adresse publiquement.
