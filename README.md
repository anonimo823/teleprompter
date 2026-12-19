# Teleprompter Audio → MP3

Teleprompter che registra solo l'audio ed esporta in MP3. Nessuna installazione: apri `index.html` nel browser (Chrome/Edge/Firefox), tutto funziona offline.

- Incolla o apri un `.txt` come copione; il testo scorre durante la registrazione (velocità, grandezza, specchio regolabili)
- Registra / Pausa / Stop, con conto alla rovescia e indicatore di livello
- Cancellazione eco/rumore/AGC disattivate per un audio pulito
- Export MP3 (128–320 kbps, mono/stereo) con nome file modificabile; più take in lista
- Scorciatoie: Spazio = registra/stop, P = pausa, ↑/↓ = velocità

Encoder MP3: [lamejs](https://github.com/zhuker/lamejs) (LGPL, vedi `LICENSE-lamejs`).

## Telefono (PWA)
Pubblicala su un hosting HTTPS (es. GitHub Pages), aprila dal telefono e scegli *Aggiungi a schermata Home* / *Installa app*.

## App Android (APK)
Nella cartella `app/` c'è il progetto Capacitor che impacchetta la stessa pagina web in un APK.
Build: `cd app && npm i && node sync-web.js && npx cap sync android && cd android && ./gradlew assembleDebug`.
L'APK pronto è nella sezione *Releases* del repository.
