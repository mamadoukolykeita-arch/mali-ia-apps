# Mali IA Suite

Une seule application pour utiliser **SAHEL-THERM AI** et **MaliAgri AI** :
interface native soignée, deux onglets, téléchargeable sur ordinateur et sur téléphone.

## Télécharger

Tous les fichiers installables sont publiés automatiquement ici :

👉 **https://github.com/mamadoukolykeita-arch/mali-ia-apps/releases/latest**

| Appareil | Fichier à télécharger | Installation |
|---|---|---|
| Mac | `Mali IA Suite-x64.dmg` (ou `-arm64.dmg`) | Ouvre le `.dmg`, glisse l’app dans Applications |
| Windows | `Mali IA Suite Setup.exe` | Double-clic, puis Suivant |
| Linux | `Mali IA Suite.AppImage` | Rend exécutable, puis double-clic |
| Android | `app-debug.apk` | Ouvre le fichier sur le téléphone, autorise « sources inconnues » |
| iPhone / iPad | via Safari | Ouvre https://mali-ia-apps.onrender.com puis **Partager → Sur l’écran d’accueil** |

L’application utilise les sites permanents :
- https://sahel-therm-ai.onrender.com
- https://maliagri-ai.onrender.com

Une connexion internet est nécessaire (les calculs tournent sur les serveurs).

## Développer

```bash
npm install
npm start                 # lance l'app desktop en local
npm run dist:mac          # crée le .dmg et le .zip
npm run dist:win          # crée le .exe
npm run dist:linux        # crée l'AppImage et le .deb
npx cap add android       # une seule fois
npx cap sync android
open -a "Android Studio" android
```

## Structure

- `web/` : interface (HTML/CSS/JS) partagée par desktop et mobile
- `electron/` : fenêtre native Mac/Windows/Linux
- `android/`, `ios/` : projets Capacitor
- `.github/workflows/build.yml` : construit tous les fichiers et crée la Release GitHub

## Mise à jour

Modifier `web/`, commit, puis pousser un tag :

```bash
git tag v1.0.1
git push --tags
```

GitHub reconstruit automatiquement tous les installateurs et remplace la Release.
