/* Keyle – Sprachen: Deutsch (Quelle) und Englisch.
   Deutsch steht im Code. K.T() übersetzt Texte, K.i18n.dom() übersetzt gerenderte Bildschirme,
   K.i18n.set() tauscht die Spieldaten (Relikte, Gäste, Easter Eggs …) zwischen den Sprachen. */
(function (K) {
  'use strict';

  const I = { lang: 'de' };

  // ---------------------------------------------------------------- Wörterbuch (exakt)
  const EN = {
    // HUD, Leiste, Lobby
    'Punkte': 'Score', 'Gästebuch': 'Guestbook', 'Skizze': 'Sketch', 'Skizze ✓': 'Sketch ✓', 'Telefon': 'Phone', 'Klingel': 'Bell',
    'Nerven': 'Nerves', 'Trinkgeld': 'Tips', 'Pause': 'Pause', 'Hand': 'Hand', 'Kette {n}': 'Chain {n}', 'Schicht {n}': 'Shift {n}',
    '· noch {n} Gast': '· {n} guest left', '· noch {n} Gäste': '· {n} guests left', 'Vor der Tür: {n}': 'At the door: {n}',
    'Notiert.': 'Noted.', 'Notiert. −{n}': 'Noted. −{n}', 'Grand Hotel Keyle': 'Grand Hotel Keyle',
    // Gäste
    'Zimmer': 'Room', 'Ich bin': 'I\u2019m', 'Reklamation!': 'Complaint!', 'Schlüssel weg!': 'Key gone!', 'Unerhört!': 'Outrageous!', 'Danke!': 'Thanks!',
    'Hihi!': 'Hee hee!', 'Ding! Alle beruhigt.': 'Ding! Everyone calm.',
    // Rückmeldungen
    'Falscher Haken!': 'Wrong hook!', 'Haken besetzt!': 'Hook taken!', 'Will abgeben, nicht nehmen!': 'Dropping off, not picking up!',
    'Erst an den Haken!': 'Hang it up first!', 'Nein!': 'Nope!', 'Kette gerissen': 'Chain broken', 'Erlösung!': 'Redemption!',
    'Besänftigt! Trinkgeld ×{n}': 'Soothed! Tips ×{n}', 'Gerade noch!': 'Just in time!', 'Glücksfall': 'Lucky break',
    'GOLDENE STUNDE': 'GOLDEN HOUR', 'Eruption! −1 ☕': 'Eruption! −1 ☕', 'Blitzableiter! m_R +0.2': 'Lightning rod! m_R +0.2',
    'Fehlgriff! Notizblock rettet dich': 'Wrong key! The notepad saves you', 'Fehlgriff! −{n} ☕': 'Wrong key! −{n} ☕',
    'Zweitschlüssel': 'Spare key', 'Zweitschlüssel {n}': 'Spare key {n}',
    'Erst den Schlüssel vom Brett nehmen, dann den Gast antippen.': 'Take the key from the board first, then tap the guest.',
    'Sehr gut! Je schneller, desto mehr Punkte. Viel Glück.': 'Very good! The faster, the more points. Good luck.',
    'Gast gibt ab: Schlüssel an Haken <b>{n}</b> ziehen. Merk dir das Gesicht – oder tippe <b>✏️ Skizze</b>, dann steht die Zeit still.':
      'Drop-off: drag the key to hook <b>{n}</b>. Remember the face – or tap <b>✏️ Sketch</b> and time stands still.',
    'Dieser Gast will seinen Schlüssel zurück. <b>Wer war das?</b> Zieh den richtigen Schlüssel vom Brett zu ihm.':
      'This guest wants their key back. <b>Who was it?</b> Drag the right key from the board to them.',
    'Dieser Gast zeigt nur sein <b>Gesicht</b>. Wer hat vorhin welchen Schlüssel abgegeben?': 'This guest only shows their <b>face</b>. Who dropped off which key earlier?',
    '✏️ Tippe <b>Skizze</b> am Gast: Bei der ersten Abgabe steht die Zeit still, während du zeichnest.': '✏️ Tap <b>Sketch</b> on the guest: on their first drop-off, time stands still while you draw.',
    'Nur ein <b>Name</b>? Das Gästebuch (G) kennt das Zimmer.': 'Just a <b>name</b>? The guestbook (G) knows the room.',
    '✏️ Wen zeichnen? Tippe einen <b>Gast mit Schlüssel</b> oder einen <b>Haken</b>.': '✏️ Who to sketch? Tap a <b>guest holding a key</b> or a <b>hook</b>.',
    'Skizzen gehören zu Schlüsseln: Zeichne Gäste, die ihren Schlüssel <b>abgeben</b>.': 'Sketches belong to keys: draw guests who are <b>dropping off</b> their key.',
    'Die Archivarin hat das Gästebuch schon offen: links am Brett.': 'The archivist already has the guestbook open: left of the board.',
    // Gästebuch, Skizzenblock, Plauderer
    'Namen und Zimmer – Gesichter musst du dir merken': 'Names and rooms – faces are up to your memory', 'kein Bild': 'no picture', '✏️ zeichnen': '✏️ draw',
    'für diesen Schlüssel': 'for this key', 'für Schlüssel <b>{n}</b>': 'for key <b>{n}</b>', '⏸ Erste Abgabe: Die Zeit steht still': '⏸ First drop-off: time stands still',
    'die Uhr läuft weiter': 'the clock keeps running', 'Zeichne, was du dir merken willst: Frisur, Hut, Brille …': 'Draw what you want to remember: hair, hat, glasses …',
    'Anheften': 'Pin it', 'Abbrechen': 'Cancel', 'Strichstärke': 'Line width', 'Rückgängig': 'Undo', 'Löschen': 'Delete', 'Farbe': 'Colour',
    'Angeheftet an Haken {n}.': 'Pinned to hook {n}.', '💬 Plauderer': '💬 Chatterbox', 'wegwischen ⟷': 'swipe away ⟷',
    // Titel
    'Der Nachtportier': 'The Night Porter', 'Rezeption': 'Front desk', 'Hotel': 'Hotel', 'Hotelklasse': 'Hotel class', 'Tages-Seed': 'Daily seed',
    'Heute für alle gleich': 'Same for everyone today', 'Zufällige Nacht': 'Random night', 'Schicht beginnen': 'Start shift', 'Erst freischalten': 'Unlock first',
    'Richtiger Schlüssel, richtiger Gast. Jeder Gast ist sein eigener Timer – und mit jeder Sekunde wütender.':
      'Right key, right guest. Every guest is their own timer – and angrier with every second.',
    '★ Hotel-Ausbau': '★ Upgrades', 'So geht\u2019s': 'How to play', "So geht's": 'How to play', 'Optionen': 'Options', 'Zurück': 'Back', 'Weiter': 'Next',
    'Sprache': 'Language', 'Sprache · Language': 'Language · Sprache',
    // Anleitung
    'Die Nachtschicht': 'The night shift', 'Verstanden': 'Got it',
    '<b>Abgabe:</b> Gäste mit erhobenem Schlüssel gehen raus. Zieh den Schlüssel an den <b>Haken mit derselben Nummer</b>.':
      '<b>Drop-off:</b> guests holding up a key are heading out. Drag the key to the <b>hook with the same number</b>.',
    '<b>Rückgabe:</b> Wer seinen Schlüssel zurückwill, hat ihn vorher bei dir <b>abgegeben</b>. Zieh ihn <b>vom Brett zum Gast</b>. Antippen geht auch: erst Schlüssel, dann Ziel.':
      '<b>Pick-up:</b> whoever wants their key back <b>dropped it off</b> with you earlier. Drag it <b>from the board to the guest</b>. Tapping works too: key first, then target.',
    '<b>Gesichter merken:</b> Wer seinen Schlüssel zurückwill, nennt weder Zimmer noch Namen – nur das Gesicht zählt. Bei der <b>ersten Abgabe</b> eines Gastes: <b>✏️ Skizze</b> antippen, dann <b>steht die Zeit still</b>, während du zeichnest. Die Skizze hängt danach am Haken.':
      '<b>Remember faces:</b> guests who want their key back give neither room nor name – only the face counts. On a guest\u2019s <b>first drop-off</b>, tap <b>✏️ Sketch</b> and <b>time stands still</b> while you draw. The sketch then hangs on the hook.',
    '<b>Jeder Gast ist ein Timer.</b> Er wird langsam wütender, läuft aber nie weg. Nach gut einer Minute explodiert er: <b>−1 Nerv</b> ☕.':
      '<b>Every guest is a timer.</b> They slowly get angrier but never leave. After about a minute they explode: <b>−1 nerve</b> ☕.',
    '<b>Punkte = 1000 ÷ Wartezeit.</b> Die ersten Sekunden zählen fast alles. Bedienungen bis 5 s bauen die <b>Kette</b> auf: BLITZ, FLOTT, OK, ZÄH.':
      '<b>Points = 1000 ÷ wait time.</b> The first seconds count for almost everything. Services within 5 s build the <b>chain</b>: FLASH, QUICK, OK, SLOW.',
    '<b>Fehlgriff:</b> falscher Schlüssel = −1 Nerv, und der Gast kommt reklamieren. Bei 0 Nerven bist du gekündigt.':
      '<b>Wrong key:</b> −1 nerve, and the guest comes back to complain. At 0 nerves you are fired.',
    'Das <b>Gästebuch</b> kennt Namen und Zimmer, aber keine Gesichter. Tasten: <b>G</b> Gästebuch, <b>S</b> Skizze, <b>T</b> Telefon, <b>B</b> Klingel, <b>Esc</b> Pause.':
      'The <b>guestbook</b> knows names and rooms, but no faces. Keys: <b>G</b> guestbook, <b>S</b> sketch, <b>T</b> phone, <b>B</b> bell, <b>Esc</b> pause.',
    'Zwischen den Schichten: <b>Relikt wählen</b> und im Kiosk einkaufen. Nach dem Run gibt\u2019s <b>Sterne</b> für den Hotel-Ausbau.':
      'Between shifts: <b>pick a relic</b> and shop at the kiosk. After the run you earn <b>stars</b> for hotel upgrades.',
    'Im Hotel sind über <b>130 Easter Eggs</b> versteckt: Geheimwörter, Dinge zum Antippen, seltene Gäste, besondere Daten … Jedes bringt einen Stern.':
      'Over <b>130 easter eggs</b> are hidden in the hotel: secret words, things to tap, rare guests, special dates … Each one earns a star.',
    'P = ⌊ B · m<sub>S</sub> · m<sub>K</sub> · m<sub>R</sub> ÷ max(x, 1 s) ⌋': 'P = ⌊ B · m<sub>S</sub> · m<sub>K</sub> · m<sub>R</sub> ÷ max(x, 1 s) ⌋',
    // Optionen
    'Einstellungen': 'Settings', 'Effekte': 'Effects', 'Lounge-Musik': 'Lounge music', 'Wackeln': 'Screen shake', 'Blitze und Flackern': 'Flashes and flicker',
    'Hit-Stop bei BLITZ': 'Hit-stop on FLASH', 'Tutorial erneut zeigen': 'Show tutorial again', 'Zurücksetzen': 'Reset', 'Aktiv': 'Active',
    'Spielstand löschen': 'Delete save', 'Wirklich? Alles weg!': 'Really? Everything goes!',
    // Intro
    'Schicht': 'Shift', 'NEU': 'NEW', 'Los geht\u2019s': 'Let\u2019s go', "Los geht's": 'Let\u2019s go',
    'Reisegruppe': 'Tour group', 'Hotelinspektor': 'Hotel inspector', 'Rockband': 'Rock band',
    // Auszählung
    'Auszählung': 'Tally', 'Boss besiegt!': 'Boss defeated!', 'Gäste bedient': 'Guests served', 'Ø Wartezeit': 'Avg. wait', 'Beste Kette': 'Best chain',
    'Fehlgriffe': 'Wrong keys', 'Eruptionen': 'Eruptions', 'Punkte der Schicht': 'Shift points', 'Gesamt': 'Total', 'Zum Pausenraum': 'To the break room',
    // Pausenraum
    'Pausenraum': 'Break room', 'Kaffee & Kram': 'Coffee & Clutter', '✨ Seltenes Relikt wählen': '✨ Pick a rare relic', 'Ein Relikt wählen · gratis': 'Pick a relic · free',
    'Du besitzt schon alle Relikte. Beeindruckend. Und ein bisschen beunruhigend.': 'You already own every relic. Impressive. And slightly worrying.',
    'Kiosk': 'Kiosk', 'Kaffee': 'Coffee', 'verkauft': 'sold', 'Deine Relikte': 'Your relics', 'Nerven sind voll': 'Nerves are full',
    'Du hast noch kein Relikt gewählt. Nochmal tippen, um ohne weiterzumachen.': 'You haven\u2019t picked a relic yet. Tap again to continue without one.',
    // Pause
    'Weiterspielen': 'Resume', 'Kurz durchatmen': 'Take a breath', 'Die Gäste warten. Sie warten nicht gern.': 'The guests are waiting. They don\u2019t like waiting.', 'Kündigen': 'Quit',
    'Psst … hier kann man auch Wörter tippen.': 'Psst … you can type words here too.',
    // Kündigung
    'ARBEITSZEUGNIS': 'LETTER OF REFERENCE', 'Hochachtungsvoll': 'Yours faithfully', 'Die Direktion': 'The Management', 'NOTE': 'GRADE', 'GEKÜNDIGT': 'FIRED',
    'NEUER BESTWERT': 'NEW BEST', 'für den Hotel-Ausbau': 'for hotel upgrades', 'Nochmal': 'Again', 'Titel': 'Title',
    'Sehr geehrter Nachtportier': 'Dear Night Porter', 'Sehr geehrte Praktikantin': 'Dear Intern', 'Sehr geehrter Ex-Croupier': 'Dear Ex-Croupier', 'Sehr geehrte Archivarin': 'Dear Archivist',
    'Sie haben während Ihrer gesamten Anstellung keinen einzigen Gast bedient. Das ist auf seine Art beeindruckend.': 'You did not serve a single guest during your entire employment. Impressive, in its own way.',
    'Sie waren schnell, präzise und beinahe unheimlich freundlich.': 'You were fast, precise and almost eerily friendly.',
    'Sie waren schnell, aber nicht immer richtig.': 'You were fast, but not always right.',
    'Sie waren freundlich, aber langsam.': 'You were friendly, but slow.',
    'Sie haben Schlüssel mit grosser Leidenschaft verwechselt.': 'You mixed up keys with great passion.',
    'Sie haben sich stets bemüht.': 'You always tried your best.',
    'Ihre Kette von {n} Bedienungen wird im Personalraum noch lange besungen.': 'Your chain of {n} services will be sung about in the staff room for years.',
    'Eine Kette von {n} – die Lobby hat kurz geschwiegen.': 'A chain of {n} – the lobby fell silent for a moment.',
    'Sie haben {n} Eruptionen überlebt. Die Lobby nicht.': 'You survived {n} eruptions. The lobby did not.',
    'Kein einziger Gast ist explodiert. Das Reinigungsteam dankt.': 'Not a single guest exploded. The cleaning crew thanks you.',
    'Der Gast aus Zimmer {n} lässt ausrichten, er sei immer noch wütend.': 'The guest from room {n} would like you to know they are still furious.',
    'Ihr Verhältnis zum Gästebuch war innig.': 'Your relationship with the guestbook was intimate.',
    '{n}× haben Sie Gäste in letzter Sekunde gerettet. Gerade noch!': '{n} times you saved guests at the last second. Just in time!',
    '{n}× BLITZ. Man munkelt, Sie hätten keine Hände, sondern Haken.': '{n}× FLASH. Rumour has it you have hooks instead of hands.',
    'Am Telefon waren Sie stets geduldig mit Zimmern, die singen.': 'On the phone you were always patient with rooms that sing.',
    'Wir wünschen Ihnen für Ihre Zukunft alles Gute, idealerweise woanders.': 'We wish you all the best for the future, ideally elsewhere.',
    // Kabinett, Hotel-Ausbau
    'Kuriositätenkabinett': 'Cabinet of Curiosities', 'Easter Eggs': 'Easter Eggs', '???': '???', 'Tippe ein Ei an': 'Tap an egg',
    'Gefundene Eier zeigen, was sie sind. Die anderen verraten einen Hinweis.': 'Found eggs show what they are. The others give a hint.', 'Unbekannt': 'Unknown',
    'Hotel-Ausbau': 'Hotel upgrades', 'Relikte': 'Relics', 'Personal': 'Staff', 'Hotels': 'Hotels', 'Start-Pool': 'Starter pool', 'Im Pool': 'In pool',
    'Eingestellt': 'Hired', 'Eröffnet': 'Opened',
    // Gäste-Eigenarten, die im Code entstehen
    'Promi. Möchte nicht erkannt werden. Bitte trotzdem erkennen.': 'Celebrity. Does not want to be recognised. Please recognise anyway.',
    'Zwilling. Findet das selbst verwirrend.': 'Twin. Finds it confusing too.',
    // Easter-Egg-Meldungen
    'Modus': 'Mode', 'Grüezi!': 'Grüezi!', 'Das Hotel grüsst zurück.': 'The hotel greets you back.', 'Direktion': 'Management',
    '«Weiterarbeiten.» – H. Bünzli': '«Get back to work.» – H. Bünzli', 'Treppenhaus': 'Stairwell', 'Holdrio-di-ri-di!': 'Holdrio-di-ri-di!',
    'Gottmodus? Nicht in diesem Hotel.': 'God mode? Not in this hotel.', 'Nichts passiert.': 'Nothing happens.',
    'Die Antwort ist 42. Die Frage war: Welches Zimmer?': 'The answer is 42. The question was: which room?', 'Notruf': 'Emergency',
    'Ruhig atmen. Schlüssel an den Haken. Weitermachen.': 'Breathe. Key on the hook. Carry on.', 'Rüdiger': 'Rüdiger', 'Autsch! Ich bin ein Kaktus.': 'Ouch! I\u2019m a cactus.',
    'Bitte nicht auf den Tresen klopfen.': 'Please don\u2019t knock on the counter.', 'Schlürf': 'Slurp', 'Aaah. Kaffee.': 'Aaah. Coffee.', 'Münzwurf': 'Coin toss',
    'Kopf!': 'Heads!', 'Zahl!': 'Tails!', 'Sternschnuppe': 'Shooting star', 'Wunsch frei! (Nicht verraten.)': 'Make a wish! (Don\u2019t tell.)', 'Autogramm': 'Autograph',
    'H. Bünzli. Wertlos, aber schön.': 'H. Bünzli. Worthless, but pretty.', 'Einsprache gegen die Note: abgelehnt.': 'Appeal against the grade: rejected.',
    'Geheime Seite': 'Secret page', 'Gesichtet: ein Geist, ein Yeti, ein Herr Grün … und jemand, der aussieht wie du.': 'Sighted: a ghost, a yeti, a Mr Green … and someone who looks like you.',
    'Relikt': 'Relic', 'Bestechung zwecklos. Wird notiert.': 'Bribery is pointless. Noted.', 'Schlüsseldienst': 'Locksmith',
    'Wir kommen in 24 bis 72 Stunden.': 'We\u2019ll be there in 24 to 72 hours.', 'Gast': 'Guest', 'Bitte nicht anfassen. Ich bin schon wütend genug.': 'Please don\u2019t touch. I\u2019m angry enough already.',
    'Ab heute zählen alle Zimmernummern rückwärts. … April, April!': 'From today, all room numbers count backwards. … April Fools!',
    'Sie rufen den Zimmerservice an. Er ist beschäftigt.': 'You call room service. It\u2019s busy.', 'Sie rufen sich selbst an. Besetzt.': 'You call yourself. Engaged.',
    'Die Zeitansage: Es ist Nachtschicht.': 'The speaking clock: it is night shift.',
    'Bimm. Bimm. Ich bin klein, aber pünktlich.': 'Ding. Ding. I\u2019m small but punctual.', 'Zwei Hände, null Pausen.': 'Two hands, zero breaks.',
    'Brrrzzzz … Gern geschehen.': 'Brrrzzzz … You\u2019re welcome.', 'Ich habe alles aufgeschrieben. Alles.': 'I wrote everything down. Everything.',
    'Ich kenne jeden hier. Jeden.': 'I know everyone here. Everyone.', 'DING! Ruhe im Saal!': 'DING! Order in the hall!', 'Klimper klimper.': 'Clink clink.',
    'Ich bin nicht wütend. Nur rot.': 'I\u2019m not angry. Just red.', 'Wut ist auch nur Energie.': 'Rage is just energy.', 'Tick. Tack. Tick.': 'Tick. Tock. Tick.',
    'Dü-dü-düdü …': 'Doo-doo-doo-doo …', 'Nachts zählt doppelt.': 'Nights count double.', 'Darf ich mich vorstellen?': 'May I introduce myself?',
    'Bitte lächeln!': 'Say cheese!', 'Ich verblasse nie.': 'I never fade.', 'Rosen wirken immer.': 'Roses always work.', 'Miau. Glück gehabt.': 'Meow. Lucky you.',
    'Was? Ich höre nichts.': 'What? I can\u2019t hear a thing.', 'Ich funkle, also bin ich.': 'I sparkle, therefore I am.', 'ICH BIN WACH!': 'I AM AWAKE!',
    'Ich öffne alles. Fast.': 'I open everything. Almost.',
    // Schichtnews ausserhalb der Liste
    'Alle Gästetypen mischen sich frei.': 'All guest types mix freely.',
    'Reisegruppen 🚩: Die Wut des Schlimmsten gilt für alle.': 'Tour groups 🚩: the angriest member sets the rage for all.',
    'Rockband 🎸: laut, eilig, ansteckend.': 'Rock band 🎸: loud, hurried, contagious.',
    'Hotelinspektor 📓: Fehler kosten 2 Nerven.': 'Hotel inspector 📓: mistakes cost 2 nerves.',
    'Der Hotelinspektor 📓 schaut zu.': 'The hotel inspector 📓 is watching.',
  };

  // ---------------------------------------------------------------- Muster (Texte mit Zahlen)
  const PAT = [
    [/^🏆 Bestwert (.+)$/, '🏆 Best $1'], [/^🌙 Schicht (.+)$/, '🌙 Shift $1'], [/^(\d+) Sterne$/, '$1 stars'],
    [/^(\d+) Sterne verfügbar$/, '$1 stars available'], [/^(\d+) \/ (\d+) ausgebaut$/, '$1 / $2 built'], [/^(\d+) Runs$/, '$1 runs'],
    [/^(\d+) ★ freischalten$/, 'Unlock · $1 ★'], [/^(\d+) ★ einstellen$/, 'Hire · $1 ★'], [/^(\d+) ★ eröffnen$/, 'Open · $1 ★'],
    [/^Heute für alle gleich · Bestwert (.+)$/, 'Same for everyone today · Best $1'],
    [/^(\d\d:\d\d) · Nachtschicht$/, '$1 · Night shift'], [/^BOSS · (.+)$/, (m, a) => 'BOSS · ' + T(a)],
    [/^👥 (\d+) Gäste$/, '👥 $1 guests'], [/^🔑 (\d+) Haken$/, '🔑 $1 hooks'], [/^⏱ alle ~(.+) s$/, '⏱ every ~$1 s'],
    [/^Schicht (\d+) geschafft$/, 'Shift $1 done'], [/^Schicht (\d+) beginnen$/, 'Start shift $1'], [/^Schicht (\d+)$/, 'Shift $1'],
    [/^Schicht (\d+) · Boss$/, 'Shift $1 · Boss'], [/^(.+) überstanden\. Seltene Relikte warten\.$/, (m, a) => T(a) + ' survived. Rare relics await.'],
    [/^Neu würfeln · (\d+)$/, 'Reroll · $1'], [/^\+1 Nerv \(max\. (\d+)\)$/, '+1 nerve (max. $1)'], [/^Direktion · (.+)$/, 'Management · $1'],
    [/^🏆 (.+) Punkte$/, '🏆 $1 points'], [/^🔗 Kette (\d+)$/, '🔗 Chain $1'], [/^🔑 (\d+) bedient$/, '🔑 $1 served'],
    [/^(\d+) \/ (\d+) gefunden · je \+1 ★$/, '$1 / $2 found · +1 ★ each'], [/^gefunden am (.+)$/, 'found on $1'], [/^Hinweis: (.+)$/, 'Hint: $1'],
    [/^Mutator: (.+)$/, 'Mutator: $1'], [/^([A-Z]+) an$/, '$1 on'], [/^([A-Z]+) aus$/, '$1 off'],
    [/^(Sehr geehrte[r]? .+),$/, (m, a) => T(a) + ','],
  ];

  function T(s, vars) {
    if (s == null) return s;
    let r = s;
    if (I.lang === 'en') {
      if (Object.prototype.hasOwnProperty.call(EN, s)) r = EN[s];
      else for (const [re, rep] of PAT) { if (re.test(s)) { r = s.replace(re, rep); break; } }
    }
    if (vars) r = String(r).replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    return r;
  }
  I.T = T;
  K.T = T;

  // ---------------------------------------------------------------- Gerenderte Bildschirme übersetzen
  const ORIG = new WeakMap();
  I.dom = function (root) {
    if (!root) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n = tw.currentNode;
    while (n) {
      if (n.nodeType === 3) {
        const orig = ORIG.has(n) ? ORIG.get(n) : n.data;
        const t = orig.trim();
        if (t && /[A-Za-zÄÖÜäöü]/.test(t)) {
          if (!ORIG.has(n)) ORIG.set(n, orig);
          const tr = I.lang === 'en' ? orig.replace(t, T(t)) : orig;
          if (n.data !== tr) n.data = tr;
        }
      } else if (n.nodeType === 1 && n.tagName !== 'SCRIPT' && n.tagName !== 'STYLE') {
        for (const a of ['aria-label', 'title']) {
          if (!n.hasAttribute(a)) continue;
          const key = 'data-de-' + a;
          if (!n.hasAttribute(key)) n.setAttribute(key, n.getAttribute(a));
          n.setAttribute(a, T(n.getAttribute(key)));
        }
      }
      n = tw.nextNode();
    }
  };

  // Bereiche, die sich laufend neu aufbauen: automatisch übersetzen
  I.watch = function (ids) {
    const mo = new MutationObserver((list) => {
      if (I.lang !== 'en') return;
      for (const m of list) I.dom(m.target);
    });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) mo.observe(el, { childList: true, subtree: true }); });
  };

  // ---------------------------------------------------------------- Englische Spieldaten
  const DATA_EN = {
    relics: {
      glocke: ['Little Bell', 'Speed', 'Wait time counts 1 s less (never below 1 s).'],
      haende: ['Two Hands', 'Speed', 'Carry two keys at once. When dropping, you automatically use the matching one.'],
      kaffeemaschine: ['Coffee Machine', 'Tame rage', 'Rage rises 15 % slower.'],
      notizblock: ['Notepad', 'Safety', 'The first wrong key of each shift costs no nerve.'],
      stammgast: ['Regular\u2019s Card', 'Memory', 'Returning guests show their name above their head. The guestbook does the rest.'],
      klingel: ['Service Bell', 'Emergency', 'Once per shift: every guest back to rage 0. Their clock keeps running.'],
      trinkgeldglas: ['Tip Jar', 'Risk', 'All coins +50 %, but base B −10 %.'],
      rotekarte: ['Red Card', 'Chain · Risk', 'Chain factor twice as strong. But every mistake raises all waiting guests by 1 rage level.'],
      blitzableiter: ['Lightning Rod', 'Use rage', 'Eruptions cost no nerve. Each eruption raises m_R by 0.2 until the shift ends.'],
      stoppuhr: ['Stopwatch', 'Chain', 'The chain holds for services up to 7 s instead of 5 s.'],
      fahrstuhlmusik: ['Elevator Music', 'Tame rage', 'Rage no longer spreads to neighbours.'],
      nachtzuschlag: ['Night Bonus', 'Points', 'The shift factor m_S grows twice as fast.'],
      visitenkarten: ['Business Cards', 'Memory', 'Guests who only show their face also say their name.'],
      polaroid: ['Instant Camera', 'Memory', 'Every dropped-off key automatically gets an instant photo on its hook.'],
      messingschild: ['Brass Plate', 'Memory', 'Blind hooks do not fade.'],
      charme: ['Charm Offensive', 'Use rage', 'Soothed guests tip 5× instead of 3× and give +50 % points.'],
      glueckskatze: ['Lucky Cat', 'Luck', 'Random events happen three times as often.'],
      ohrstoepsel: ['Earplugs', 'Tame rage', 'Angry guests no longer cover the board, and the counter stops shaking.'],
      kristall: ['Crystal Chandelier', 'Chain', 'The golden hour lasts twice as long.'],
      espresso: ['Double Espresso', 'Risk', '+2 nerves (and max), but rage rises 10 % faster.'],
      jackpot: ['Lucky Spiral', 'Luck', 'Room 777 is always on the board. The jackpot pays ×5 instead of ×3.'],
      goldschluessel: ['Golden Key', 'Chain', 'Slow guests no longer break the chain. Only mistakes do.'],
    },
    chars: {
      portier: ['Night Porter', 'The classic. 5 nerves, no airs.'], praktikantin: ['Intern', '6 nerves. But rage rises 10 % faster.'],
      croupier: ['Ex-Croupier', 'The chain starts at 3 every shift.'], archivarin: ['Archivist', 'The guestbook stays open as a sidebar.'],
    },
    hotels: {
      stadt: ['City Hotel', 'The standard. Marble, brass, midnight.'], berg: ['Mountain Hut', 'Few hooks, many groups.'],
      kapsel: ['Capsule Hotel', 'Twice as many hooks, packed tight.'], schiff: ['Cruise Ship', 'The key board sways.'],
    },
    classes: ['Guesthouse', 'Rage +10 %', 'Rage +20 %, −1 nerve', 'Rage +30 %, −1 nerve', 'Rage +45 %, −2 nerves'],
    mutators: {
      messe: ['Trade Fair in Town', 'Guests arrive 25 % more often.'], strom: ['Power Cut', 'The board is only visible in the light cone.'],
      hochzeit: ['Wedding Party', 'Guests arrive in groups of three.'], telefon: ['Telephone', 'It keeps ringing. While it rings, rage rises 20 % faster.'],
      kaffeepause: ['Coffee Break', 'Rage rises 30 % slower, but guests arrive 25 % more often.'],
    },
    stamps: { blitz: 'FLASH', flott: 'QUICK', ok: 'OK', zaeh: 'SLOW' },
    rarity: { common: 'Common', uncommon: 'Uncommon', rare: 'Rare' },
    levels: ['Friendly', 'Impatient', 'Annoyed', 'Upset', 'Angry', 'Raging'],
    news: {
      1: ['Welcome to the night shift.', 'Guests who want their key back give neither room nor name. They dropped it off with you earlier: remember the faces!', '✏️ On a guest\u2019s first drop-off: tap Sketch – time stands still while you draw.'],
      2: ['Relaxed guests 🍹 take their time (rage ×0.7).'],
      3: ['The guestbook knows names and rooms – and your sketches.', '12 hooks.'],
      4: ['Hurried guests ⚡ (rage ×1.5, double tips).', 'Tourists 📷 say their room number in a foreign language.'],
      5: ['Tour group 🚩: the angriest member sets the rage for all.', '16 hooks.'],
      6: ['Chatterboxes 💬 block the counter: swipe them away!'],
      7: ['Blind hooks: the labels fade.', 'Misplaced keys now stay where you hung them.', '24 hooks.'],
      8: ['Twins and similar room numbers (213 and 231).'],
      9: ['The phone rings. Pick it up!', 'Kids 🧸 swap keys on the board.'],
      10: ['Hotel inspector 📓: mistakes cost 2 nerves.', '32 hooks.'],
      11: ['Celebrities ⭐ only show their face (mistakes cost 2 nerves).', 'From now on: a random mutator every shift.'],
    },
    personas: [
      ['Captain Ahab', 'Has been looking for a whale for 40 years. And his key.', 'Arrr, thanks!'],
      ['Countess Draculina', 'Only checks out at night. Obviously.', 'Until tonight …'],
      ['Madame', 'Clairvoyant. Knew you would read this.', 'I saw that coming!'],
      ['Professor', 'Reinvented the wheel. It is square.', 'Eureka!'],
      ['Baroness', 'Her hairdo has its own postcode.', 'Delightful!'],
      ['Elvis', 'Never leaves the building without an announcement.', 'Thank you very much.'],
      ['Pippa', 'Is 34. Says she is 9.', 'Yippee!'],
      ['Sir Reginald', 'His teacup has a room of its own.', 'Splendid.'],
      ['Chef', 'Only cooks soup. Even for breakfast.', 'Pure poetry!'],
      ['Brunhilde', 'Travels with a shield. And a handbag.', 'Skål!'],
      ['Ziggy', 'Rock star. Or so he says.', 'Rock on!'],
      ['Monsieur', 'Never speaks. Orders room service anyway.', '…'],
      ['Granny', 'Is knitting the hotel a sweater.', 'Oh, you dear!'],
      ['Dr. Kuno', 'Researches mice. One researches back.', 'Fascinating.'],
      ['Lady', 'Wears a dress made of receipts today.', 'Mwah!'],
      ['Cowboy', 'Parks his horse in the elevator.', 'Yeehaw!'],
      ['Queen', 'Rules over an allotment garden.', 'We are pleased.'],
      ['Hasso', 'Missed Easter. Since 2019.', 'Hop, hop!'],
      ['Desirée', 'Sleeps standing up. Right now.', 'Yaaawn …'],
      ['Fridolin', 'Brought a frog. The frog is hungry too.', 'Ribbit. I mean: thanks.'],
      ['Gustav', 'Only smiles in leap years.', 'Hmph.'],
      ['Penelope', 'Talks to potted plants. They answer.', 'Blossom!'],
      ['Toni', 'Is actually very nice.', 'Hellishly good!'],
      ['Hugo', 'Celebrates that it is Tuesday.', 'Party!'],
      ['Merlin', 'Makes keys disappear. Only disappear, sadly.', 'Abracadabra!'],
      ['Bella', 'Has three cats. All named Bella.', 'Ciao, Bella!'],
      ['Captain', 'Has never been to space. Feels like it, though.', 'Over and out.'],
      ['Mr', 'Is never in a hurry. Really never.', 'Easy does it.'],
      ['Mrs', 'Only travels by pedal boat.', 'Quack!'],
      ['Dagobert', 'Pays in coins. One at a time. Slowly.', 'Time is money!'],
    ],
    rare: {
      ghost: ['The Ghost', 'of Room 237', 'Has been checking out since 1921. Keeps coming back.', 'Boooo … thanks.'],
      director: ['Director H.', 'Bünzli', 'Signs your dismissal. Inspecting incognito today.', 'Noted.'],
      clown: ['Clown', 'Coco', 'Works at the circus. Lives in a suitcase.', 'Honk!'],
      traveler: ['Zora', 'from 2099', 'Time traveller. Knows who wins tomorrow. Won\u2019t tell.', 'See you yesterday!'],
      yeti: ['The Yeti', 'of the Gotthard', 'Is really just very hairy. And very tall.', 'Grrrthanks.'],
      santa: ['Mr', 'Klaus', 'Only travels in December. Reindeer in the car park.', 'Ho ho ho!'],
      alien: ['Mr', 'Green', 'Comes from far away. Finds fondue fascinating.', 'Nanu-nanu!'],
      doppel: [null, null, 'Hang on … that\u2019s you!', 'Good shift, colleague!'],
    },
    QUIRKS: ['Collects hotel soaps. 4,312 of them.', 'Is afraid of carpet patterns.', 'Travels with a goldfish in hand luggage.',
      'Eats fondue with chopsticks.', 'Counts stairs. Out loud.', 'Wears socks with sandals. Proudly.', 'Believes the hotel is a ship.',
      'Only sleeps with a helmet on.', 'Speaks fluent dolphin.', 'Irons banknotes.', 'Has a cactus named Rüdiger.',
      'Has lived here since 1998. Just passing through.', 'Orders room service to the front desk.', 'Photographs every door handle.',
      'Knows every elevator tune by heart.', 'Travels with seven suitcases. All empty.', 'Tests every pillow in town.',
      'Thinks pigeons are spies.', 'Whistles while walking. Waltzes only.', 'Mixes up left and right. On purpose.',
      'Writes postcards to themself.', 'Collects minibar bottles. Empty ones.', 'Is homesick for a different hotel.',
      'Jogs in a bathrobe.', 'Greets potted plants personally.', 'Eats pretzels from the left only.', 'Can wiggle their ears. Shows it unasked.',
      'Has been looking for the exit for days.', 'Keeps a diary about clouds.', 'Wears two watches. Both wrong.', 'Is allergic to Mondays.',
      'Invents a new word every day.', 'Leaves the light on. For the moths.', 'Has a hat for every mood.', 'Knits in the elevator.',
      'Brings their own carpet.', 'Listens to audiobooks about audiobooks.', 'Has never lost a key. Almost never.',
      'Secretly practises yodelling in the stairwell.', 'Names every house fly.', 'Travels with a garden gnome. The gnome travels with them.',
      'Only drinks lukewarm coffee. On principle.', 'Rates hotels by how the lobby smells.', 'Professional waiter. At least, they claim so.'],
    SAYS: ['Thanks!', 'Much obliged!', 'You\u2019re a treasure!', 'Finally!', 'Wonderful!', 'See you later!', 'Toodle-oo!', 'Splendid!', 'There we go!', 'Very kind!'],
    FACE_LINES: ['Well?', 'You know me!', 'Guess!', 'It\u2019s me!', 'Who could it be?', 'My key!', 'I was here before!', 'Recognise me?'],
    DROP_LINES: ['Back in a bit!', 'Heading out.', 'Going for a walk!', 'Smoke break.', 'Night air!', 'See you later!', 'Off to see the moon.', 'Looking for the bar.'],
    MUTTER: ['', 'Hello?', '*sigh*', 'Well?!', 'HELLO!!', '#@!%&'],
    RANTS: ['HELLO?!', 'I\u2019ve been waiting for ages!', 'Outrageous!', 'I\u2019ll leave a review!', 'I know the director!', 'MY KEY!', 'Tick. Tock.',
      'Is anybody here?!', 'I\u2019m a regular!', 'Unbelievable!', 'I\u2019m counting!'],
    CHATTER: [
      '… and then my sister-in-law said the fondue was too runny, imagine that, too RUNNY, and I said …',
      '… you know, I used to be a porter myself, in Interlaken, 1987, back when keys were real keys, made of iron …',
      '… my dog is called Mr Bünzli, by the way, just like my ex-husband, that\u2019s no coincidence, that\u2019s revenge, you see …',
      '… have you ever touched the pillow in 204? That\u2019s not a pillow, that\u2019s a cloud with ambitions …',
      '… I collect hotel soaps. 4,312 of them. May I describe my favourite? It\u2019s oval …',
    ],
    PHONE: ['Room 312 asks whether the pillow comes in a less fluffy version.', 'Someone wants to know whether the moon is included in the price.',
      'Room 105 reports: the tap is singing. Badly.', 'Wrong number. Or is it? Hung up.', 'A voice whispers: «I know what happened in room 213.» Hung up.',
      'Your mother. You should dress warmly.', 'Room service is ordering room service.', 'Room 418 wants back the sheep he counted.'],
    events: { stammgast: 'Regular! +8 coins', gross: 'Generous! Points ×2', pralinen: 'Chocolates for everyone! Rage −1 level', kaffee: 'A guest buys you coffee! +1 nerve' },
    eggCats: {
      code: ['Secret Codes', 'Type words on the title or pause screen.'], click: ['Poke Around', 'Some things in the hotel react if you tap them often enough.'],
      play: ['Night Shift Moments', 'Special moments while playing.'], sketch: ['Studio', 'All about drawing.'], date: ['Calendar', 'Play at the right time.'],
      rare: ['Rare Guests', 'Some guests only rarely check in.'], meta: ['Hotel History', 'Loyalty and curiosity pay off.'],
    },
    eggs: {
      c_keyle: ['Narcissist', 'The logo dances. Typing the game\u2019s name deserves applause.', 'The name of the game.'],
      c_disco: ['Saturday Night Lobby', 'Disco lights all over the hotel. Type it again to switch off.', 'Dancing under the ball.'],
      c_fondue: ['Caquelon Alarm', 'It\u2019s raining cheese. The pretzel faction is outraged.', 'Melted cheese in a pot.'],
      c_kaffee: ['Caffeine Level', 'Coffee for everyone! Your nerves won\u2019t thank you.', 'What your nerves live on.'],
      c_777: ['Lucky Spiral', 'The reels go crazy. No payout, sadly.', 'The jackpot number.'],
      c_flip: ['Headstand', 'The whole hotel briefly stands on its head.', 'A gymnastics move, hotel edition.'],
      c_mirror: ['Hall of Mirrors', 'Everything briefly flipped. Good thing keys have numbers.', 'Hangs in the bathroom.'],
      c_snow: ['Winter Magic', 'It\u2019s snowing in the lobby. Type it again: off.', 'White, cold, falls from the sky.'],
      c_storm: ['Thunderstorm', 'Thunder over the Grand Hotel. The power holds. This time.', 'Comes after the lightning.'],
      c_hallo: ['Politeness', 'The hotel greets you back: Grüezi!', 'What impatient guests shout.'],
      c_buenzli: ['The Director', 'H. Bünzli says: «Get back to work.»', 'Who signs the dismissals?'],
      c_ghost: ['Haunted House', 'A ghost floats through the hotel. Boooo.', 'What lives in room 237.'],
      c_cat: ['Hotel Cat', 'The hotel cat makes its rounds.', 'What a cat says.'],
      c_duck: ['Duck Alert', 'Rubber ducks from above!', 'What a duck says.'],
      c_gold: ['Golden Keys', 'All keys shine golden. Type it again: off.', 'The noblest metal.'],
      c_bighead: ['Big Head', 'All guests have huge heads. A classic. Again: off.', 'A cheat from old video games.'],
      c_mini: ['Lilliput', 'Tiny guests. Type it again: off.', 'The opposite of big.'],
      c_matrix: ['There Is No Key', 'Green character rain. Red or blue?', 'A film about code and spoons.'],
      c_love: ['Romance', 'Hearts everywhere. The lobby blushes.', 'What everyone is looking for.'],
      c_pirate: ['Pirate Hotel', 'All guests wear eye patches. Again: off.', 'What pirates say.'],
      c_party: ['Party Time', 'Party hats for everyone! Again: off.', 'Celebrate, in one word.'],
      c_swiss: ['Hopp Schwiiz', 'Flags and alphorn. The hotel is patriotic.', 'The land of key boards.'],
      c_yodel: ['Holdrio', 'A yodel echoes through the stairwell.', 'Alpine singing.'],
      c_iddqd: ['God Mode', 'God mode? Not in this hotel.', 'An ancient code for invulnerability.'],
      c_xyzzy: ['Magic Word', 'Nothing happens. Or does it?', 'A magic word from a cave.'],
      c_42: ['The Answer', 'The answer to everything. The question was: which room?', 'The answer to life, the universe …'],
      c_sesam: ['Open Sesame', 'The revolving door spins by itself.', 'What Ali Baba says.'],
      c_moon: ['Moonstruck', 'The moon grins back.', 'It shines through the window.'],
      c_help: ['Emergency Call', 'Breathe. Key on the hook. Carry on.', 'What you shout in trouble.'],
      c_pizza: ['Room Service', 'Pizza for the whole lobby.', 'Everyone orders it at night.'],
      c_sleep: ['Bedtime', 'Zzz … everyone yawns. You too.', 'What guests should really be doing at night.'],
      konami: ['Up, Up, Down, Down …', 'Retro mode! Enter it again: off.', '↑ ↑ ↓ ↓ ← → ← → …'],
      k_moon: ['The Moon Is Made of Cheese', 'Tapped the moon seven times. It really was cheese.', 'In the night sky through the window …'],
      k_clock: ['Cuckoo!', 'The lobby clock is a cuckoo clock.', 'The clock on the wall.'],
      k_plant_l: ['Rüdiger', 'The left plant is a cactus named Rüdiger. Ouch.', 'A potted plant, left.'],
      k_plant_r: ['Hide and Seek', 'A cat lives in the right plant.', 'A potted plant, right.'],
      k_chandelier: ['Crystal Rain', 'The chandelier tinkles and sparkles.', 'Hangs at the very top.'],
      k_sign: ['Grand Hotel Kelye', 'The sign above the door got a typo.', 'The sign above the door.'],
      k_window: ['Weather Frog', 'Knocked on the window: lightning.', 'The lobby windows.'],
      k_door: ['Dizzy', 'The revolving door goes wild.', 'The revolving door.'],
      k_counter: ['Please Don\u2019t Knock', 'Knock on the counter and you get told off.', 'The counter.'],
      k_cups: ['Slurp', 'Drank from the nerve cups.', 'The coffee cups top right.'],
      k_score: ['Roman Numerals', 'The score briefly speaks Latin.', 'The score.'],
      k_coins: ['Heads or Tails', 'Flipped a coin.', 'Your coins.'],
      k_logo_key: ['Gravity', 'The title key fell off its hook.', 'The key in the title.'],
      k_neon: ['Loose Contact', 'The neon «le» is broken. Now the game is called «Key».', 'The pink neon sign.'],
      k_star: ['Make a Wish', 'Caught a shooting star.', 'Something sometimes whizzes across the sky above the title.'],
      k_win_all: ['All Lights On', 'Every window in town is lit.', 'The town windows on the title screen.'],
      k_win_none: ['Power Saving', 'The whole town is asleep.', 'The town windows on the title – the other way round.'],
      k_signature: ['Autograph', 'The director\u2019s signature. Worthless, but pretty.', 'At the bottom right of the reference letter.'],
      k_grade: ['Appeal', 'Appealed against the grade. Rejected.', 'The grade in the reference letter.'],
      k_book: ['Secret Page', 'The guestbook says something about rare guests.', 'The guestbook\u2019s title.'],
      k_relic: ['Talking Relic', 'Relics talk if you tap them often enough.', 'Your relics in the tray.'],
      k_pause: ['A Break from the Break', 'Paused five times in a row. Pure relaxation.', 'The pause button.'],
      k_hand: ['Air Guitar', 'The empty hand plays air guitar.', 'Your empty hand.'],
      k_inspector: ['Bribery', 'Bribery is pointless. The inspector notes that too.', 'The man with the notebook.'],
      k_phone: ['Prank Call', 'Called yourself. Room service is busy.', 'The phone, when it isn\u2019t ringing.'],
      k_board: ['Locksmith', 'Knocked on the board. The locksmith will come within 24 hours.', 'The wood of the key board.'],
      k_ring: ['Don\u2019t Touch', 'Poked a guest\u2019s rage ring. Bad idea.', 'The little ring next to a guest.'],
      g_777: ['Jackpot', 'Served room 777.', 'A special room number.'],
      g_chain42: ['Chain Reaction', 'A chain of 30 services in one shift.', 'A very long chain.'],
      g_blitz7: ['Lightning Storm', 'Seven FLASH stamps in a row.', 'Fast, faster, …'],
      g_1000: ['Thousander', '1,000 points from a single service.', 'Lots of points at once.'],
      g_relief: ['Redemption', 'Made a raging guest happy after all.', 'Rage at level 5 – and then?'],
      g_survive3: ['Volcanologist', 'Survived three eruptions in one shift.', 'Survive several outbursts.'],
      g_perfect: ['Perfect Shift', 'At least 10 guests, no mistakes, no eruptions.', 'A flawless shift.'],
      g_flash: ['Light Speed', 'Served a guest in under one second.', 'Faster than the guest can walk.'],
      g_patience: ['Patience of a Saint', 'A guest waited over a minute – and is still there.', 'Keep someone waiting a very long time.'],
      g_parrot_duck: ['Parrot Meets Duck', 'Captain Brunzli and Mrs Ententeich in the lobby at the same time.', 'Two pets, one lobby.'],
      g_vampire: ['Nocturnal', 'Served Countess Draculina between midnight and 4 am (real time).', 'A countess who only comes out at night …'],
      g_twins: ['Two of a Kind', 'Served both twins of a shift correctly.', 'Two nearly identical faces.'],
      g_elvis: ['Elvis Has Left the Building', 'Elvis Brätzel dropped off his key.', 'A singer with a quiff.'],
      g_mime: ['Silent Complaint', 'Monsieur Pantomime complained. Without a word.', 'A guest who never speaks – and complains.'],
      g_celeb: ['Paparazzo', 'Recognised a celebrity at first try.', 'Sunglasses, fur, airs.'],
      g_phone10: ['Switchboard', 'Picked up the phone ten times in one run.', 'Ring ring.'],
      g_kidfix: ['Child Lock', 'Rehung keys swapped by kids.', 'Kids make a mess at the board.'],
      g_golden3: ['Gold Rush', 'Three golden hours in one shift.', 'Collect golden hours.'],
      g_shift10: ['Double Digits', 'Reached shift 10.', 'Hold out for a long time.'],
      g_shift20: ['Night Watch Legend', 'Reached shift 20.', 'Hold out for a very, very long time.'],
      g_norelic: ['Ascetic', 'Made it through shift 5 without a single relic.', 'Abstinence as strength.'],
      g_fired1: ['Record Dismissal', 'Got fired in shift 1.', 'Fail very quickly.'],
      g_quit: ['I Quit!', 'Quit on your own. With dignity.', 'There\u2019s a door in the pause menu.'],
      g_grade6: ['Top Marks', 'A 6 in your reference letter.', 'The best Swiss grade.'],
      g_grade1: ['Rock Bottom', 'A 1 in your reference letter.', 'The worst Swiss grade.'],
      g_rich: ['Tip King', 'Owned 100 coins at once.', 'Save up lots of tips.'],
      g_bell: ['Silence, Please!', 'Calmed four angry guests at once with the service bell.', 'A relic that rings.'],
      g_latin: ['Latinum', 'Served a tourist with a Roman room number.', 'CCIV is a number too.'],
      g_memory: ['Elephant Memory', 'Recognised five guests in a row by their face – no sketch at all.', 'Remember faces without drawing.'],
      g_wrongtwin: ['Wrong Twin', 'Handed out the wrong twin\u2019s key.', 'Mix up twins.'],
      g_saves5: ['Just in Time!', 'Saved a guest at the last second five times.', 'Right before the eruption …'],
      g_magic: ['Magic Meets Science', 'Merlin Mürggli and Professor Zahnrad in the lobby at the same time.', 'A wizard and an inventor.'],
      g_sig10: ['Regulars Collector', 'Met 10 different regulars in one run.', 'Many familiar faces.'],
      g_allsig: ['Guestbook Legend', 'Met every regular at least once.', 'See every regular once.'],
      g_chatter: ['Chatter Brake', 'Swiped away 10 chatterboxes.', 'Swipe away long monologues.'],
      g_bookworm: ['Bookworm', 'Opened the guestbook 10 times in one shift.', 'Look things up a lot.'],
      s_first: ['First Sketch', 'Pinned your first sketch.', 'Draw a guest.'],
      s_rainbow: ['Rainbow', 'A sketch using all seven colours.', 'Use every colour.'],
      s_dot: ['Minimalism', 'A sketch made of exactly one dot.', 'Less is more.'],
      s_master: ['Masterpiece', 'A sketch with lots and lots of strokes.', 'Really make an effort.'],
      s_helped: ['Photographic Memory', 'Recognised a guest by their face who had a sketch on the board.', 'Sketches help you recognise.'],
      s_ten: ['Atelier Keyle', '10 sketches in one shift.', 'Draw diligently.'],
      s_prophet: ['Clairvoyant', 'A sketch on a hook before the guest even showed up.', 'Draw before anyone arrives.'],
      s_erase: ['Self-Criticism', 'Cleared a sketch completely five times.', 'The bin in the sketch pad.'],
      d_midnight: ['Witching Hour', 'Played between midnight and 1 am.', 'Play at midnight.'],
      d_f13: ['Friday the 13th', 'Played on a Friday the 13th.', 'An unlucky day.'],
      d_xmas: ['Christmas Shift', 'Played at Christmas. The guests wear hats.', 'Late December.'],
      d_newyear: ['Happy New Year', 'Played on New Year\u2019s Eve or Day.', 'The turn of the year.'],
      d_april: ['April Fools!', 'Played on 1 April.', 'A day for pranks.'],
      d_halloween: ['Halloween', 'Played on 31 October. Pumpkins everywhere.', 'End of October.'],
      d_swiss: ['National Day', 'Played on 1 August. Hopp Schwiiz!', 'The Swiss national day.'],
      d_valentine: ['Valentine\u2019s Day', 'Played on 14 February.', 'The day of lovers.'],
      d_monday: ['Monday', 'Played on a Monday. Of course.', 'The least popular weekday.'],
      d_early: ['Early Shift', 'Played between 5 and 7 am.', 'Very early in the morning.'],
      r_ghost: ['The Ghost of Room 237', 'Has been checking out since 1921. Again and again.', 'A see-through guest.'],
      r_director: ['Director H. Bünzli', 'The boss himself, incognito.', 'Who actually signs the reference letters?'],
      r_clown: ['Coco the Clown', 'Honk!', 'Red nose, colourful hair.'],
      r_traveler: ['Zora from 2099', 'A time traveller. Knows more than she says.', 'A guest from the future.'],
      r_yeti: ['The Yeti of the Gotthard', 'Very hairy. Very polite.', 'Big, white, hairy.'],
      r_santa: ['Mr Klaus', 'Ho ho ho! The reindeer is in the car park.', 'A bearded gentleman in red.'],
      r_alien: ['Mr Green', 'From far away. Finds fondue fascinating.', 'A guest with antennae.'],
      r_doppel: ['Doppelgänger', 'Hang on … that guest looks like you!', 'A very familiar face.'],
      m_runs10: ['Permanent Staff', 'Played 10 runs.', 'Play often.'],
      m_runs50: ['Part of the Furniture', 'Played 50 runs.', 'Play very often.'],
      m_chars: ['The Whole Team', 'Played with every receptionist.', 'Try every character.'],
      m_hotels: ['Hotel Chain', 'Played in every hotel.', 'Try every hotel.'],
      m_class5: ['Five Stars', 'Reached shift 5 at hotel class 5.', 'Pick the highest class and hold out.'],
      m_daily: ['Day Guest', 'Played a daily seed.', 'A switch on the title screen.'],
      m_silence: ['Silent Night', 'Turned the music off completely.', 'In the options.'],
      m_wipe: ['Phew.', 'Almost deleted your save – then changed your mind.', 'A dangerous button in the options.'],
      m_howto: ['Avid Reader', 'Read the instructions all the way down.', 'How to play …'],
      m_all: ['The Golden Egg', 'Found every easter egg. The Grand Hotel Keyle is yours now.', 'Find all the others.'],
    },
  };

  // ---------------------------------------------------------------- Daten umschalten
  let SNAP = null;
  function snapshot(D, E) {
    SNAP = {
      relics: D.RELICS.map((r) => [r.name, r.dir, r.desc]),
      chars: D.CHARS.map((c) => [c.name, c.desc]),
      hotels: D.HOTELS.map((h) => [h.name, h.desc]),
      classes: D.CLASSES.map((c) => c.note),
      mutators: D.MUTATORS.map((m) => [m.name, m.desc]),
      stamps: Object.fromEntries(Object.entries(D.STAMPS).map(([k, v]) => [k, v.label])),
      rarity: Object.assign({}, D.RARITY), levels: D.LEVELS.slice(), news: JSON.parse(JSON.stringify(D.NEWS)),
      personas: D.PERSONAS.map((p) => [p.first, p.quirk, p.say]),
      rare: D.RARE.map((r) => [r.first, r.last, r.quirk, r.say]),
      lists: Object.fromEntries(['QUIRKS', 'SAYS', 'FACE_LINES', 'DROP_LINES', 'MUTTER', 'RANTS', 'CHATTER', 'PHONE'].map((k) => [k, D[k].slice()])),
      events: D.EVENTS.map((e) => e.text),
      eggs: E ? E.E.map((e) => [e.name, e.desc, e.hint]) : [],
      cats: E ? E.CATS.map((c) => [c.name, c.hint]) : [],
    };
  }

  I.applyData = function () {
    const D = K.data, Eg = K.eggs, en = I.lang === 'en', X = DATA_EN;
    if (!D) return;
    if (!SNAP) snapshot(D, Eg);
    D.RELICS.forEach((r, i) => { const v = en && X.relics[r.id] ? X.relics[r.id] : SNAP.relics[i]; [r.name, r.dir, r.desc] = v; });
    D.CHARS.forEach((c, i) => { const v = en && X.chars[c.id] ? X.chars[c.id] : SNAP.chars[i]; [c.name, c.desc] = v; });
    D.HOTELS.forEach((h, i) => { const v = en && X.hotels[h.id] ? X.hotels[h.id] : SNAP.hotels[i]; [h.name, h.desc] = v; });
    D.CLASSES.forEach((c, i) => { c.note = en ? X.classes[i] : SNAP.classes[i]; });
    D.MUTATORS.forEach((m, i) => { const v = en && X.mutators[m.id] ? X.mutators[m.id] : SNAP.mutators[i]; [m.name, m.desc] = v; });
    for (const k in D.STAMPS) D.STAMPS[k].label = en ? X.stamps[k] : SNAP.stamps[k];
    Object.assign(D.RARITY, en ? X.rarity : SNAP.rarity);
    D.LEVELS.splice(0, D.LEVELS.length, ...(en ? X.levels : SNAP.levels));
    D.NEWS = en ? X.news : SNAP.news;
    D.PERSONAS.forEach((p, i) => { const v = en ? X.personas[i] : SNAP.personas[i]; if (v) [p.first, p.quirk, p.say] = v; });
    D.RARE.forEach((r, i) => {
      const v = en && X.rare[r.id] ? X.rare[r.id] : SNAP.rare[i];
      r.first = v[0] != null ? v[0] : SNAP.rare[i][0]; r.last = v[1] != null ? v[1] : SNAP.rare[i][1]; r.quirk = v[2]; r.say = v[3];
    });
    for (const k in SNAP.lists) { const src = en && X[k] && X[k].length === SNAP.lists[k].length ? X[k] : SNAP.lists[k]; D[k].splice(0, D[k].length, ...src); }
    D.EVENTS.forEach((e, i) => { e.text = en && X.events[e.id] ? X.events[e.id] : SNAP.events[i]; });
    if (Eg) {
      Eg.E.forEach((e, i) => { const v = en && X.eggs[e.id] ? X.eggs[e.id] : SNAP.eggs[i]; if (v) [e.name, e.desc, e.hint] = v; });
      Eg.CATS.forEach((c, i) => { const v = en && X.eggCats[c.id] ? X.eggCats[c.id] : SNAP.cats[i]; if (v) [c.name, c.hint] = v; });
    }
  };

  // Laufende Gäste (Gästebuch, Sprüche) in die neue Sprache bringen
  I.refreshRun = function (game) {
    const S = game && game.s, D = K.data;
    if (!S || !S.residents) return;
    for (const r of Object.values(S.residents)) {
      if (r.pi != null && D.PERSONAS[r.pi]) { const P = D.PERSONAS[r.pi]; if (!r.twin) r.first = P.first; r.quirk = P.quirk; r.say = P.say; }
      else if (r.rare && r.rare !== 'doppel') { const R = D.RARE.find((x) => x.id === r.rare); if (R) { r.first = R.first; r.last = R.last; r.quirk = R.quirk; r.say = R.say; } }
      else if (r.rare === 'doppel') { const R = D.RARE.find((x) => x.id === 'doppel'); r.quirk = R.quirk; r.say = R.say; }
      else {
        if (r.qi != null) r.quirk = D.QUIRKS[r.qi];
        if (r.si != null) r.say = D.SAYS[r.si];
      }
      if (r.qkey) r.quirk = T(r.qkey);
    }
  };

  // ---------------------------------------------------------------- Umschalten
  I.detect = function () {
    const saved = K.save && K.save.data.options && K.save.data.options.lang;
    if (saved === 'de' || saved === 'en') return saved;
    return (navigator.language || 'de').toLowerCase().startsWith('de') ? 'de' : 'en';
  };

  I.set = function (lang, quiet) {
    I.lang = lang === 'en' ? 'en' : 'de';
    if (K.save && K.save.data.options) { K.save.data.options.lang = I.lang; if (!quiet) K.save.save(); }
    document.documentElement.lang = I.lang;
    document.title = I.lang === 'en' ? 'Keyle – The Night Porter' : 'Keyle – Der Nachtportier';
    const st = document.getElementById('stage');
    if (st) st.style.setProperty('--plaque', I.lang === 'en' ? '"KEYS"' : '"SCHLÜSSEL"');
    I.applyData();
    ['hud', 'tray', 'counter', 'lobby'].forEach((id) => I.dom(document.getElementById(id)));
    const app = K.app;
    if (app && app.game) I.refreshRun(app.game);
    if (app && app.view && app.game && app.game.s) app.view.relabel();
  };

  K.i18n = I;
})(window.K);
