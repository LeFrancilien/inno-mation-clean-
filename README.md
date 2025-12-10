# Inno-Mation Landing Page

Landing page pour Inno-Mation avec checklist interactive et envoi d'email.

## Fonctionnalités

- 🎯 Landing page de capture de leads
- ✅ Checklist interactive avec sauvegarde locale
- 📧 Envoi d'email de confirmation via Resend
- 📊 Barre de progression pour la checklist

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000)

## Configuration Email

Créez un fichier `.env.local` avec :

```
RESEND_API_KEY=re_votre_cle_api
```

## Déploiement Netlify

1. Connectez le repo à Netlify
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Ajoutez `RESEND_API_KEY` dans les variables d'environnement

## Structure

```
src/
├── app/
│   ├── api/send-email/    # API d'envoi d'email
│   ├── page.tsx           # Page d'accueil (redirect)
│   ├── layout.tsx         # Layout principal
│   └── globals.css        # Styles globaux
public/
├── checklist.html         # Checklist interactive
└── images/                # Images (logo, photo)
```

© Inno-Mation
