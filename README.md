# Mali IA Suite

Une seule application pour utiliser **SAHEL-THERM AI** et **MaliAgri AI** :
interface native soignée, deux onglets, téléchargeable sur ordinateur et sur téléphone.

## Télécharger

Tous les fichiers installables sont publiés automatiquement ici :

👉 **https://github.com/mamadoukolykeita-arch/mali-ia-apps/releases/latest**

| Appareil | Fichier à télécharger | Installation |
|---|---|---|
| Mac Apple Silicon | `Mali.IA.Suite-1.0.2-arm64.dmg` | Ouvre le `.dmg`, glisse l’app dans Applications |
| Mac Intel | `Mali.IA.Suite-1.0.2.dmg` | Idem |
| Windows | `Mali.IA.Suite.Setup.1.0.2.exe` ou `Mali.IA.Suite.1.0.2.exe` (portable) | Double-clic, puis Suivant |
| Linux | `Mali.IA.Suite-1.0.2.AppImage` ou le `.deb` | Rend exécutable, puis double-clic |
| Android | `app-debug.apk` | Ouvre le fichier sur le téléphone, autorise « sources inconnues » |
| iPhone / iPad | via Safari | Ouvre un des deux sites puis **Partager → Sur l’écran d’accueil** |

Liens directs (toujours la dernière version) :

```
https://github.com/mamadoukolykeita-arch/mali-ia-apps/releases/latest/download/app-debug.apk
https://github.com/mamadoukolykeita-arch/mali-ia-apps/releases/latest/download/Mali.IA.Suite-1.0.2-arm64.dmg
https://github.com/mamadoukolykeita-arch/mali-ia-apps/releases/latest/download/Mali.IA.Suite.Setup.1.0.2.exe
```

L’application vérifie automatiquement GitHub au lancement. Si une version plus récente existe,
un bandeau **« Nouvelle version disponible »** apparaît avec un bouton de téléchargement.

Applications non signées : sur Mac, ouvre avec un clic droit → **Ouvrir** la première fois.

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
