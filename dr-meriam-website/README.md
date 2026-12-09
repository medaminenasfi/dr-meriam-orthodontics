> 📘 Documentation complète (EN) : voir le [README principal](../README.md), [DEPLOYMENT.md](../DEPLOYMENT.md) et [TEST_REPORT.md](../TEST_REPORT.md).

# Dr. Meriam Nasfi Bahri — Website

Site vitrine professionnel pour le cabinet d'orthodontie du Dr. Meriam Nasfi Bahri à Gabès, Tunisie.

- **Angular 19** (standalone components, strict mode, zoneless-ready)
- **Tailwind CSS 3**
- **Lucide icons** (`@lucide/angular`)
- **Bilingue FR / AR** avec bascule RTL complète
- **Formulaire de rendez-vous** (Reactive Forms) + WhatsApp Click-to-Chat + EmailJS optionnel

## Démarrage

```bash
npm install
npm start        # http://localhost:4200
```

## Build production

```bash
npm run build    # sortie dans dist/dr-meriam-website
```

## Configuration

### Coordonnées du cabinet

Toutes les informations (nom, adresse, téléphones, WhatsApp, Google Maps, images)
sont centralisées dans `src/app/core/config/clinic.config.ts`.

### Emails (EmailJS — optionnel)

Le formulaire fonctionne sans configuration : le patient peut toujours envoyer
sa demande via WhatsApp. Pour activer l'envoi par email :

1. Créer un compte sur [emailjs.com](https://www.emailjs.com) et une clé publique.
2. Renseigner dans `src/environments/environment.ts` **et** `environment.prod.ts` :

```ts
emailjs: {
  publicKey: 'VOTRE_CLE_PUBLIQUE',
  serviceId: 'VOTRE_SERVICE_ID',
  templateId: 'VOTRE_TEMPLATE_ID',
}
```

Variables de template suggérées : `from_name`, `reply_to`, `patient_category`,
`treatment_type`, `preferred_date`, `message`, `language`.

> Ne jamais committer de clé privée. La clé publique EmailJS est conçue pour
> être exposée côté client.

### Images

Remplacez les fichiers dans `public/images/` en gardant les mêmes noms, ou
modifiez les chemins dans `clinic.config.ts` et `public/i18n/*.json`.
Les fichiers `*.svg` dans `images/clinic` et `images/treatments` sont des
placeholders en attendant les vraies photos du cabinet.

### Traductions

`public/i18n/fr.json` et `public/i18n/ar.json`. La langue est persistée dans
`localStorage` (clé `dr-meriam-lang`).

## SEO

- Balises meta + Open Graph dans `src/index.html`
- `public/robots.txt` et `public/sitemap.xml` (penser à remplacer `example.com`
  par le domaine réel)
- Données structurées : volontairement absentes tant que les horaires
  d'ouverture ne sont pas vérifiés.

## Accessibilité

- Navigation clavier, `aria-expanded` sur FAQ/menu, `aria-label` sur les icônes
- `prefers-reduced-motion` respecté
- Attributs `lang` et `dir` mis à jour dynamiquement
