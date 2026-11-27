# Le Trésor de Barbe-Grise

Escape game / chasse au trésor pirate pour enfants (CM1-CM2), jouable sur tablette et téléphone.
Application web progressive (PWA) : elle s'installe sur l'écran d'accueil et fonctionne hors-ligne.

**Jouer :** https://paulo60650.github.io/Le_tr-sor_de_Barbe_Grise/

## Installer sur une tablette ou un téléphone
- **Android (Chrome)** : ouvrir le lien, menu ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
- **iPad / iPhone (Safari)** : ouvrir le lien, bouton Partager → « Sur l'écran d'accueil ».

## Tester en local
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File serve.ps1
```
puis ouvrir http://localhost:8765/

## Structure
- `index.html`, `manifest.webmanifest`, `sw.js` : la PWA
- `js/art.js` : illustrations SVG · `js/game.js` : moteur · `js/puzzles.js` : mini-jeux · `js/steps.js` : les 10 étapes
- `css/style.css` : style
