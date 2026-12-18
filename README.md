# NGI – Nextgeniman

Website von NGI (Nextgeniman): Risale-i Nur Ders, Sohbet und Çay, jeden Freitag um 20 Uhr in Rheydt.

Online: https://nextgeniman.github.io/

- `index.html`: die komplette Seite (One-Pager nach `DESIGN.md`: Elfenbein, Hafer und Tinte; Farbe nur im Çay-Glas mit Countdown bis Freitag 20 Uhr)
- `img/logo.png`: NGI-Logo
- `video/`: drei kurze Szenen (MP4 ohne Ton, mit Standbild) aus einem Freitagabend
- `fonts/`: lokal eingebundene Schriften (Inter, Source Serif 4, JetBrains Mono; SIL Open Font License 1.1, Lizenztexte im Ordner)
- `DESIGN.md`: Stilvorlage „anthropic“ von getdesign.md (`npx getdesign add anthropic`) als Referenz für KI-Agenten

Platzhalter in eckigen Klammern `[...]` (Adresse, E-Mail, Impressum, Datenschutz) vor der Bewerbung der Seite ausfüllen.

## Takip-App (`takip/`)

Handy-App (PWA) für Kaza-Namaz- und Lese-Tracking: https://nextgeniman.github.io/takip/

- Kaza: Schuld per Datumsbereich, Dauer oder von Hand eintragen, je Gebetszeit abhaken (+1 / −), Tempo und voraussichtliches Ende.
- Okuma: Bücher mit täglichem oder wöchentlichem Ziel (Seiten, Kapitel, Cüz, Minuten oder nur abhaken), Serien, Verlauf, Gesamtfortschritt und Hatim-Zähler.
- Daten bleiben nur auf dem Gerät (localStorage); Sicherung als JSON unter „Ayarlar“.
- Offline über `sw.js`. Bei Änderungen an der App `VERSION` in `sw.js` erhöhen.
