# Abostapel

Alle Abos und ihre Kosten auf einen Blick. Läuft als Web-App auf Handy und Rechner: https://robert-wlr.github.io/Abostapel/

- Name und Preis reichen, alles andere ist freiwillig
- Geteilte Abos: Vollpreis, Personen, Namen und eigener Anteil
- Vertragsende und Kündigungsfrist mit Hinweis in der Übersicht und Kalendertermin
- Freier Farbwähler, Logo über die Website des Anbieters, eigenes Bild oder bekannte Marke
- Automatische Sicherung in Dropbox, dazu Backup-Datei und Excel
- Heller und dunkler Modus, funktioniert offline

## Dropbox einrichten (einmalig)

1. https://www.dropbox.com/developers/apps öffnen und die App für Abostapel wählen. Unter **Permissions** müssen `files.content.read` und `files.content.write` angehakt sein.
2. Unter **Settings → OAuth 2 → Redirect URIs** `https://robert-wlr.github.io/Abostapel/` eintragen und mit **Add** bestätigen.
3. In Abostapel auf das Zahnrad tippen und **Mit Dropbox verbinden** wählen.

Die Datei `Abostapel.json` liegt danach im Ordner dieser Dropbox-App, unverschlüsselt. Für eine eigene Dropbox-App den App-Key in `config.js` austauschen. Nötige Berechtigungen: `files.content.read` und `files.content.write`.

## Daten

Die Abos liegen im Browser des Geräts und, wenn verbunden, in der eigenen Dropbox. Bei der Logo-Suche geht nur die eingegebene Adresse an einen Icon-Dienst.

## Neue Version hochladen

In `sw.js` die Nummer bei `SHELL` erhöhen, sonst zeigen installierte Apps die alte Version erst einmal weiter.

## Herkunft

Grundlage ist [Abostapel von alxwll](https://github.com/alxwll/Abostapel). Markenlogos: [Simple Icons](https://simpleicons.org), siehe `logos/`.
