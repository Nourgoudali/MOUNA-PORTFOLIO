# Wifak Mouna — Professional Logistics Portfolio

Portfolio professionnel trilingue (**Français / English / العربية**) pour **Wifak Mouna**, Technicienne Spécialisée en Exploitation Logistique.

## Aperçu & Fonctionnalités

- **Système trilingue complet (FR / EN / AR)** :
  - Français par défaut (`LTR`)
  - Anglais (`LTR`)
  - Arabe (`RTL` automatique avec polices `Cairo` / `Tajawal`)
  - Sauvegarde de la langue choisie dans `localStorage`
- **Identité visuelle Logistique & Supply Chain** :
  - Bleu Marine (`#102A43`), Bleu Logistique (`#1D4ED8`), Turquoise (`#14B8A6`), Fond Blanc Doux (`#F8FAFC`)
  - Typographies `Plus Jakarta Sans`, `Inter`, `Cairo` et `Tajawal`
- **10 sections structurées** :
  1. Hero / Accueil (portrait, introduction, CTAs, téléchargement CV PDF)
  2. À propos de moi (profil et repères opérationnels)
  3. Expériences professionnelles (timeline verticale mettant en avant *Œufs Hanan et Adiba*)
  4. Expertise logistique (6 domaines pratiques : stocks, qualité, entrepôt, production, distribution, outils)
  5. Formation & Éducation
  6. Compétences personnelles
  7. Langues
  8. Objectif professionnel
  9. Contact (coordonnées cliquables + formulaire avec validation et feedback)
  10. Footer complet avec sélecteur de langue
- **Téléchargement du CV en PDF** :
  - Génère automatiquement un CV PDF A4 via `jsPDF`, ou sert un PDF statique si vous placez votre fichier dans `public/cv/Wifak_Mouna_CV.pdf`.

## Stack Technique

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS 3**
- **Framer Motion**
- **Lucide React**
- **jsPDF**

## Structure du Projet

```text
MOUNA-PORTFOLIO/
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── public/
│   ├── images/
│   │   └── wifak-mouna.jpg        # Photo portrait professionnelle (à ajouter)
│   └── cv/
│       └── Wifak_Mouna_CV.pdf     # Optionnel : CV PDF original
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── context/
    │   └── LanguageContext.tsx
    ├── i18n/
    │   └── translations.ts
    ├── types/
    │   └── portfolio.ts
    ├── utils/
    │   └── generateCvPdf.ts
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── About.tsx
        ├── Experience.tsx
        ├── LogisticsExpertise.tsx
        ├── Education.tsx
        ├── SkillsAndLanguages.tsx
        ├── Objective.tsx
        ├── Contact.tsx
        ├── Footer.tsx
        └── SectionHeading.tsx
```

## Installation & Lancement en Local

1. **Ajouter la photo portrait** :
   Placez la photo professionnelle dans :
   `public/images/wifak-mouna.jpg`
   *(Optionnel : placez également votre CV PDF original dans `public/cv/Wifak_Mouna_CV.pdf` ; sinon, le bouton de téléchargement génère automatiquement un CV PDF formaté).*

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```
   Ouvrez ensuite l'URL affichée dans le terminal (généralement `http://localhost:5173`).

4. **Construire la version de production** :
   ```bash
   npm run build
   ```
   Les fichiers optimisés sont générés dans le dossier `dist/`.

## Déploiement

### Option 1 : Vercel (recommandé)
1. Poussez ce dossier sur un dépôt GitHub / GitLab.
2. Importez le projet sur [vercel.com](https://vercel.com).
3. Framework preset : **Vite** (`npm run build`, dossier de sortie `dist`).
4. Cliquez sur **Deploy**.

### Option 2 : Netlify
1. Exécutez `npm run build` ou connectez votre dépôt sur [netlify.com](https://www.netlify.com).
2. Build command : `npm run build`
3. Publish directory : `dist`
