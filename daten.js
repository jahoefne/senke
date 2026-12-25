/* Alle Inhalte, die als Listen vorkommen */
const DATEN = {
  balken: [['U-Bahn', 82], ['Großraumbüro', 71], ['Baustelle', 94], ['Kindergeburtstag', 98]],

  sorten: [
    ['Neuschnee', 'Hintertux, 2.100 m, 5:40 Uhr', 'Weich und kühl, mit viel Raum nach oben. Gut zum Schreiben.', '9 Std.', '19 €', '#dcecf5', '#1b1418', 1.2],
    ['Lesesaal', 'Leipzig, Sonntagvormittag', 'Trocken und aufmerksam. Im Hintergrund eine Seite, die nicht umgeblättert wird.', '9 Std.', '19 €', '#e2d3b4', '#1b1418', 2],
    ['Küche, vier Uhr früh', 'Kassel, Altbau', 'Warm, mit einem Rest Kühlschrank. Gut gegen Telefonate der Kollegen.', '8 Std.', '17 €', '#f4c65d', '#1b1418', 3.5],
    ['Bergsee', 'Karwendel, nach dem letzten Bus', 'Glatt und sehr tief. Bitte nicht hineinrufen.', '11 Std.', '24 €', '#2f6f7e', '#fff', 1],
    ['Nach dem letzten Gast', 'Wirtshaus bei Passau', 'Satt und etwas müde. Stühle stehen schon auf den Tischen.', '6 Std.', '15 €', '#8a4a2c', '#fff', 5],
    ['Kurz bevor jemand etwas sagt', 'verschiedene Besprechungen', 'Gespannt. Nicht in Gegenwart von Vorgesetzten öffnen.', '11 Sek.', '29 €', '#ef6a5b', '#1b1418', 14],
    ['Nach dem Streit', 'Doppelhaushälfte, links', 'Schwer und sehr ergiebig. Nur zu zweit öffnen.', '3 Tage', '9 €', '#6a0a1c', '#fff', 0],
    ['Unter dem Bett', 'nicht von uns abgefüllt', 'War schon in der Kiste. Wir haben sie nicht zurückgestellt bekommen.', 'hält an', 'bezahlt', '#0d0608', '#fff', 24]
  ],

  bewertungen: [
    [5, 'Ich arbeite neben einer Kita. Seit März habe ich wieder Nachmittage.', 'Carolin M.', 'Verifizierter Kauf', 'gross'],
    [5, 'Im ICE Kugel ab, und der Herr mit dem Telefonat bewegt nur noch die Lippen.', 'Thomas R.', 'Verifizierter Kauf'],
    [4, 'Ein Stern Abzug, weil sie nachts die Position wechselt. Der Kundendienst sagt, das ist der Boden.', 'Anke P.', 'Verifizierter Kauf'],
    [5, 'Sehr gutes Gerät. Meine Frau sagt, es wird lauter, wenn man nicht hinsieht. Aber sehr gutes Gerät.', 'Jürgen W.', 'Verifizierter Kauf'],
    [5, 'Ich habe keine Senke bestellt. Ich bin sehr zufrieden.', 'Jürgen W.', 'Verifizierter Nachbar'],
    [5, 'Pünktlich geliefert. Der Karton war leer. Genau wie beschrieben.', 'Murat D.', 'Verifizierter Karton'],
    [5, 'Unser Hund hört ihr gern zu. Wir hören jetzt dem Hund zu.', 'Sabine K.', 'Verifizierter Hund'],
    [5, 'Mein Name ist nicht Jürgen. Bitte ändern Sie das.', 'Jürgen W.', 'Verifizierter Jürgen'],
    [7, 'Wir sind jetzt alle sehr leise.', 'Familie W.', 'Bewertung vom 14. März 2031', 'dunkel']
  ],

  tabelle: [
    ['Maße', '124 × 124 × 86 mm'], ['Gewicht, leer', '410 g'], ['Gewicht, voll', '410 g'], ['Gewicht, nachts', '2,1 kg'],
    ['Material', 'Porzellan, Eisenoxidglasur, Wollfilz'], ['Reichweite', '2,4 m, geöffnet'], ['Betriebstemperatur', '−20 bis 45 °C'],
    ['Körpertemperatur', '<span id="fieber">36,8</span> °C'], ['Anzahl der Öffnungen', '1'], ['Anzahl der Öffnungen, von Kunden gezählt', '1 bis 3'],
    ['Geräuschentwicklung', 'keine, außer Schlucken'], ['Geeignet für', 'Wohnräume, Büros, Flure, Treppen'], ['Nicht geeignet für', 'Hunde']
  ],

  plaene: [
    ['Solo', ['249 €', '21 €', 'Dein Nachmittag'], 'Für einen Schreibtisch oder einen Nachttisch.', ['Eine Senke in deiner Farbe', 'Filzbeutel', 'Erste Füllung Neuschnee']],
    ['Duo', ['449 €', '38 €', 'Dein Zweitname'], 'Für Paare und Wohnungen mit zwei Stockwerken.', ['Zwei Senken, die sich kennen', 'Zwei Filzbeutel', 'Drei Füllungen nach Wahl', 'Eine Stimme auf der Treppe']],
    ['Haushalt', ['690 €', '58 €', 'Ist geregelt'], 'Für alle, die bei dir wohnen. Für alle.', ['Vier Senken', 'Eine davon steht schon im Flur', 'Füllungen ergeben sich', 'Kein Widerruf nötig']]
  ],

  faq: [
    ['Wie lange hält eine Füllung?', 'Etwa neun Stunden bei voller Öffnung. Liegt die Kugel halb auf, reicht sie bis zu zwei Tage, dann allerdings mit leichtem Rauschen.'],
    ['Kann ich Senke ins Flugzeug mitnehmen?', 'Ja, im Handgepäck und verschlossen. Öffne sie bitte nicht während des Starts. Die Triebwerke laufen weiter, aber das glaubt dir in der Kabine dann niemand.'],
    ['Hört man mich noch, wenn Senke offen ist?', 'Innerhalb von 2,4 Metern kaum. Leg die Kugel deshalb immer griffbereit hin. Wirklich immer.'],
    ['Wohin geht der Lärm?', 'Nach unten.'],
    ['Was ist unten?', 'Diese Frage wird selten gestellt. Bitte stelle sie weiterhin selten.'],
    ['Warum ist meine Senke warm?', 'Sie hat gegessen.'],
    ['Kann sie mich hören?', 'Senke hat kein Mikrofon. Senke ist nichts, was ein Mikrofon bräuchte.'],
    ['Wie viele Stufen sind es?', '214. Wer mehr zählt, ist schon auf dem Rückweg.'],
    ['Wer hat die letzte Frage gestellt?', 'Nicht du.']
  ],

  schilder: ['Nicht hineinrufen', 'Nicht hineinflüstern', 'Nicht füttern', 'Nicht mit dem Rücken zur Öffnung schlafen', 'Kugel nachts auflegen', 'Nur einzeln hinuntergehen', 'Wenn sie summt, nicht mitsummen', '&nbsp;'],

  flur: ['Am besten steht Senke im Flur.', 'Sie findet ihren Platz von selbst.', 'Das mit dem Licht ist normal.', 'Bitte bleib, wo du bist.', 'Sie freut sich so, dass du da bist.'],

  treppe: [[0, 'Im Lieferumfang: eine Treppe.'], [22, 'Kostenloser Versand nach unten.'], [48, 'Halt dich gern am Geländer fest. Es hält sich auch an dir fest.'], [80, 'Hier unten ist es angenehm ruhig, oder?'], [112, 'Du hast oben das Licht angelassen. Wir haben es ausgemacht.'], [146, 'Die Stufen sind jetzt weicher. Das ist richtig so.'], [178, 'Nicht mehr weit. Man kann es schon kauen hören.'], [205, 'Klopf an.']],

  chat: [
    ['ines', 'Hallo! Hier ist Ines vom Support. Wie kann ich dir helfen?'],
    ['du', 'sie hat meinen namen gesagt'],
    ['ines', 'Das ist die Begrüßungsfunktion. Welchen Namen denn?'],
    ['du', 'den richtigen'],
    ['ines', 'Oh.'], ['ines', 'Liegt die Kugel noch auf?'],
    ['du', 'die kugel schaut mich an'],
    ['ines', 'Dann schau bitte nicht weg. Ich hole jemanden.'], ['system', 'Ines hat das Gespräch verlassen'], ['system', 'Ines hat das Gebäude verlassen'], ['system', 'Flur ist dem Gespräch beigetreten'],
    ['flur', 'komm'],
    ['du', 'wer ist da'],
    ['flur', 'sind nur 214'],
    ['du', 'ich zieh mir schuhe an'],
    ['flur', 'nein'], ['flur', 'ohne schuhe'],
    ['du', 'ok'], ['system', 'Du hast das Gespräch nie verlassen']
  ],

  fenster: [
    ['Treppe', 'Möchtest du die Treppe speichern?', ['Ja', 'Ja', 'Flur']],
    ['zahn.exe', 'zahn.exe reagiert nicht. zahn.exe wartet.', ['Mitwarten', 'Füttern']],
    ['Sitzung', 'Deine Sitzung läuft gleich ab. Bitte setz dich.', ['Ich sitze', 'Ich liege']],
    ['Zugriff', 'Jürgen möchte dieses Gerät verwenden. Jürgen verwendet dieses Gerät.', ['Hallo Jürgen']],
    ['Fehler', 'Es ist ein Fehler aufgetreten. Er steht hinter dir.', ['Umdrehen', 'Nicht umdrehen']],
    ['Aktualisierung', 'Update 213 von 214 wird hinuntergetragen.', ['Festhalten', 'Loslassen']],
    ['Papierkorb', 'Der Papierkorb ist voll. Er bedankt sich.', ['Gern geschehen']],
    ['Mikrofon', 'Diese Seite hat kein Mikrofon. Diese Seite hat dich trotzdem verstanden.', ['Wie bitte?', 'Leiser']],
    ['Passwort', 'Dein Passwort ist zu schwach. Es weint.', ['Trösten', 'Strenger werden']],
    ['Drucker', 'Der Drucker hat etwas gefunden. Es ist noch warm.', ['Behalten', 'Zurücklegen']],
    ['Bestätigung', 'Möchtest du wirklich?', ['Wirklich', 'Unwirklich']],
    ['Speicher', 'Zu wenig Platz auf der Zunge. Bitte lösche einen Zahn.', ['Links oben', 'Alle']],
    ['Gast', 'Ein zweiter Mauszeiger wurde erkannt. Er war zuerst da.', ['Platz machen']]
  ],

  titel: ['Senke, Stille zum Mitnehmen', 'Senke, Stille zum Mitnehmen', 'Senke, Stille zum Mitkommen', 'Senke steht im Flur', 'Stufe um Stufe', 'JÜRGEN MACH AUF', 'Senke, Stille zum Mitnehmen'],
  nav: [
    ['Funktion', 'Technik', 'Sorten', 'Preise', 'Fragen'], ['Funktion', 'Technik', 'Sorten', 'Preise', 'Fragen'],
    ['Funktion', 'Technik', 'Sorten', 'Preise', 'Flur'], ['Flur', 'Technik', 'Zähne', 'Flur', 'Flur'],
    ['tiefer', 'tiefer', 'tiefer', 'tiefer', 'tiefer'], ['Zahn', 'Knie', 'Suppe', 'Jürgen', 'AUF'], ['Funktion', 'Technik', 'Sorten', 'Preise', 'Flur']
  ],
  cta: ['Vorbestellen', 'Vorbestellen', 'Vorbestellt', 'Steht im Flur', 'Hinter dir', 'In dir', 'Danke']
};
