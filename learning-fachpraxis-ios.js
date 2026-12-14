/* Dashboard: haengt die 10 Fachpraxis-IOS-Lektionen (lessons/fachpraxis-ios.js) in das Fach Fachpraxis der Startseite ein. */
(function () {
  var P = window.LESSON_PACKS && LESSON_PACKS['fachpraxis.html'];
  if (!P || typeof CATALOG === 'undefined' || typeof REVISED === 'undefined') return;
  var c = CATALOG.filter(function (x) { return x.id === 'fachpraxis' && String(x.grade) === '11'; })[0];
  if (!c) return;
  var ids = ['hw', 'modi', 'basis', 'sicher', 'schnitt', 'ssh', 'swbasis', 'subnet', 'show', 'tftp'];
  if (!P.de || !P.de.hw || !P.fa || !P.fa.hw) return;
  var IOS = ['Cisco IOS Software \u00b7 Dokumentation', 'https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fundamentals/configuration/15mt/fundamentals-15-mt-book.html'];
  var SRC = { hw: IOS, modi: IOS, basis: IOS, sicher: IOS, schnitt: IOS, swbasis: IOS, show: IOS,
    ssh: ['RFC 4251 \u00b7 SSH Architektur', 'https://www.rfc-editor.org/rfc/rfc4251.html'],
    subnet: ['RFC 4632 \u00b7 CIDR', 'https://www.rfc-editor.org/rfc/rfc4632.html'],
    tftp: ['RFC 1350 \u00b7 TFTP', 'https://www.rfc-editor.org/rfc/rfc1350.html'] };
  var MIN = { hw: 6, modi: 5, basis: 7, sicher: 7, schnitt: 7, ssh: 7, swbasis: 7, subnet: 8, show: 5, tftp: 7 };
  var QZ = {
    hw: { de: ['Wo liegt die startup-config?', ['RAM', 'NVRAM', 'Flash'], 1, 'Der NVRAM ist nicht fl\u00fcchtig und beh\u00e4lt sie nach dem Neustart.'],
          fa: ['startup-config \u06a9\u062c\u0627 \u0630\u062e\u06cc\u0631\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f\u061f', ['RAM', 'NVRAM', 'Flash'], 1, 'NVRAM \u0628\u062f\u0648\u0646 \u0628\u0631\u0642 \u0647\u0645 \u0645\u06cc\u200c\u0645\u0627\u0646\u062f \u0648 \u0628\u0639\u062f \u0627\u0632 \u0631\u06cc\u0633\u062a\u0627\u0631\u062a \u062d\u0641\u0638 \u0645\u06cc\u200c\u0634\u0648\u062f.'] },
    modi: { de: ['Mit welchem Befehl wechselst du von Router> in den privilegierten Modus?', ['configure terminal', 'exit', 'enable'], 2, 'enable f\u00fchrt zu Router#. configure terminal kommt erst danach.'],
          fa: ['\u0628\u0627 \u06a9\u062f\u0627\u0645 \u0641\u0631\u0645\u0627\u0646 \u0627\u0632 Router> \u0628\u0647 \u062d\u0627\u0644\u062a \u0645\u0645\u062a\u0627\u0632 \u0645\u06cc\u200c\u0631\u0648\u06cc\u061f', ['configure terminal', 'exit', 'enable'], 2, 'enable \u0628\u0647 Router# \u0645\u06cc\u200c\u0631\u0648\u062f. configure terminal \u0628\u0639\u062f \u0627\u0632 \u0622\u0646 \u0645\u06cc\u200c\u0622\u06cc\u062f.'] },
    basis: { de: ['Warum steht security passwords min-length 10 vor den Passw\u00f6rtern?', ['Er verschl\u00fcsselt alle Passw\u00f6rter', 'Er gilt nur f\u00fcr danach gesetzte Passw\u00f6rter', 'Er sperrt die Konsole'], 1, 'Die Mindestl\u00e4nge gilt nur f\u00fcr Passw\u00f6rter, die danach gesetzt werden.'],
          fa: ['\u0686\u0631\u0627 security passwords min-length 10 \u067e\u06cc\u0634 \u0627\u0632 \u0631\u0645\u0632\u0647\u0627 \u0645\u06cc\u200c\u0622\u06cc\u062f\u061f', ['\u0647\u0645\u0647 \u0631\u0645\u0632\u0647\u0627 \u0631\u0627 \u0631\u0645\u0632\u06af\u0630\u0627\u0631\u06cc \u0645\u06cc\u200c\u06a9\u0646\u062f', '\u0641\u0642\u0637 \u0628\u0631\u0627\u06cc \u0631\u0645\u0632\u0647\u0627\u06cc \u0628\u0639\u062f \u0627\u0632 \u0622\u0646 \u0627\u0639\u0645\u0627\u0644 \u0645\u06cc\u200c\u0634\u0648\u062f', '\u06a9\u0646\u0633\u0648\u0644 \u0631\u0627 \u0642\u0641\u0644 \u0645\u06cc\u200c\u06a9\u0646\u062f'], 1, '\u062d\u062f\u0627\u0642\u0644 \u0637\u0648\u0644 \u0641\u0642\u0637 \u0628\u0631\u0627\u06cc \u0631\u0645\u0632\u0647\u0627\u06cc\u06cc \u0627\u0633\u062a \u06a9\u0647 \u0628\u0639\u062f\u0634 \u06af\u0630\u0627\u0634\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f.'] },
    sicher: { de: ['Was bewirkt login block-for 180 attempts 4 within 120?', ['180 Sekunden Sperre nach 4 Fehlversuchen in 120 Sekunden', '4 Sekunden Sperre nach 180 Versuchen', 'Abmeldung nach 180 Minuten'], 0, 'Nach 4 Fehlversuchen innerhalb von 120 Sekunden sind Anmeldungen 180 Sekunden (3 Minuten) gesperrt.'],
          fa: ['login block-for 180 attempts 4 within 120 \u0686\u0647 \u0645\u06cc\u200c\u06a9\u0646\u062f\u061f', ['\u06f1\u06f8\u06f0 \u062b\u0627\u0646\u06cc\u0647 \u0642\u0641\u0644 \u0628\u0639\u062f \u0627\u0632 \u06f4 \u0634\u06a9\u0633\u062a \u062f\u0631 \u06f1\u06f2\u06f0 \u062b\u0627\u0646\u06cc\u0647', '\u06f4 \u062b\u0627\u0646\u06cc\u0647 \u0642\u0641\u0644 \u0628\u0639\u062f \u0627\u0632 \u06f1\u06f8\u06f0 \u062a\u0644\u0627\u0634', '\u062e\u0631\u0648\u062c \u0628\u0639\u062f \u0627\u0632 \u06f1\u06f8\u06f0 \u062f\u0642\u06cc\u0642\u0647'], 0, '\u0628\u0639\u062f \u0627\u0632 \u06f4 \u062a\u0644\u0627\u0634 \u0646\u0627\u0645\u0648\u0641\u0642 \u062f\u0631 \u06f1\u06f2\u06f0 \u062b\u0627\u0646\u06cc\u0647\u060c \u0648\u0631\u0648\u062f \u06f1\u06f8\u06f0 \u062b\u0627\u0646\u06cc\u0647 (\u06f3 \u062f\u0642\u06cc\u0642\u0647) \u0628\u0633\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f.'] },
    schnitt: { de: ['Die Schnittstelle bleibt down, obwohl die IP gesetzt ist. Was fehlt?', ['banner motd', 'enable secret', 'no shutdown'], 2, 'Eine Router-Schnittstelle ist standardm\u00e4\u00dfig aus. Erst no shutdown schaltet sie ein.'],
          fa: ['\u0631\u0627\u0628\u0637 \u0628\u0627 \u0648\u062c\u0648\u062f IP \u062e\u0627\u0645\u0648\u0634 \u0645\u06cc\u200c\u0645\u0627\u0646\u062f. \u0686\u0647 \u06a9\u0645 \u0627\u0633\u062a\u061f', ['banner motd', 'enable secret', 'no shutdown'], 2, '\u0631\u0627\u0628\u0637 \u0645\u0633\u06cc\u0631\u06cc\u0627\u0628 \u0628\u0647\u200c\u0637\u0648\u0631 \u067e\u06cc\u0634\u200c\u0641\u0631\u0636 \u062e\u0627\u0645\u0648\u0634 \u0627\u0633\u062a. \u0641\u0642\u0637 no shutdown \u0631\u0648\u0634\u0646\u0634 \u0645\u06cc\u200c\u06a9\u0646\u062f.'] },
    ssh: { de: ['Was muss vor crypto key generate rsa gesetzt sein?', ['Hostname und Dom\u00e4nenname', 'Nur das Banner', 'Ein TFTP-Server'], 0, 'Der Schl\u00fcssel entsteht aus Hostname und Dom\u00e4nenname.'],
          fa: ['\u067e\u06cc\u0634 \u0627\u0632 crypto key generate rsa \u0686\u0647 \u0628\u0627\u06cc\u062f \u062a\u0646\u0638\u06cc\u0645 \u0634\u062f\u0647 \u0628\u0627\u0634\u062f\u061f', ['\u0646\u0627\u0645 \u0645\u06cc\u0632\u0628\u0627\u0646 \u0648 \u0646\u0627\u0645 \u062f\u0627\u0645\u0646\u0647', '\u0641\u0642\u0637 \u0628\u0646\u0631', '\u06cc\u06a9 \u0633\u0631\u0648\u0631 TFTP'], 0, '\u06a9\u0644\u06cc\u062f \u0627\u0632 \u0646\u0627\u0645 \u0645\u06cc\u0632\u0628\u0627\u0646 \u0648 \u0646\u0627\u0645 \u062f\u0627\u0645\u0646\u0647 \u0633\u0627\u062e\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f.'] },
    swbasis: { de: ['Welche Adresse ist f\u00fcr die SVI im Netz 192.168.0.0/25 ungeeignet?', ['192.168.0.2', '192.168.0.50', '192.168.0.0'], 2, '192.168.0.0 ist die Netzadresse und keine Ger\u00e4teadresse.'],
          fa: ['\u06a9\u062f\u0627\u0645 \u0646\u0634\u0627\u0646\u06cc \u0628\u0631\u0627\u06cc SVI \u062f\u0631 \u0634\u0628\u06a9\u0647\u200c\u06cc 192.168.0.0/25 \u0646\u0627\u0645\u0646\u0627\u0633\u0628 \u0627\u0633\u062a\u061f', ['192.168.0.2', '192.168.0.50', '192.168.0.0'], 2, '192.168.0.0 \u0646\u0634\u0627\u0646\u06cc \u0634\u0628\u06a9\u0647 \u0627\u0633\u062a\u060c \u0646\u0647 \u0646\u0634\u0627\u0646\u06cc \u062f\u0633\u062a\u06af\u0627\u0647.'] },
    subnet: { de: ['Wie viele nutzbare Hosts hat ein /26?', ['64', '62', '126'], 1, '6 Hostbits ergeben 2^6 minus 2 = 62.'],
          fa: ['\u06cc\u06a9 /26 \u0686\u0646\u062f \u0645\u06cc\u0632\u0628\u0627\u0646 \u0642\u0627\u0628\u0644\u200c\u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u062f\u0627\u0631\u062f\u061f', ['64', '62', '126'], 1, '\u06f6 \u0628\u06cc\u062a \u0645\u06cc\u0632\u0628\u0627\u0646 \u06cc\u0639\u0646\u06cc \u06f2 \u0628\u0647 \u062a\u0648\u0627\u0646 \u06f6 \u0645\u0646\u0647\u0627\u06cc \u06f2 = \u06f6\u06f2.'] },
    show: { de: ['Welcher Befehl zeigt eine Kurz\u00fcbersicht aller Schnittstellen mit IP und Status?', ['show running-config', 'show ip interface brief', 'show version'], 1, 'show ip interface brief ist die Kurz\u00fcbersicht.'],
          fa: ['\u06a9\u062f\u0627\u0645 \u0641\u0631\u0645\u0627\u0646 \u0645\u0631\u0648\u0631 \u06a9\u0648\u062a\u0627\u0647 \u0647\u0645\u0647\u200c\u06cc \u0631\u0627\u0628\u0637\u200c\u0647\u0627 \u0628\u0627 IP \u0648 \u0648\u0636\u0639\u06cc\u062a \u0631\u0627 \u0646\u0634\u0627\u0646 \u0645\u06cc\u200c\u062f\u0647\u062f\u061f', ['show running-config', 'show ip interface brief', 'show version'], 1, 'show ip interface brief \u0645\u0631\u0648\u0631 \u06a9\u0648\u062a\u0627\u0647 \u0627\u0633\u062a.'] },
    tftp: { de: ['Welcher Befehl sichert die startup-config auf einen TFTP-Server?', ['copy tftp: startup-config', 'erase startup-config', 'copy startup-config tftp:'], 2, 'copy startup-config tftp: sichert. Die umgekehrte Richtung holt zur\u00fcck.'],
          fa: ['\u06a9\u062f\u0627\u0645 \u0641\u0631\u0645\u0627\u0646 startup-config \u0631\u0627 \u0631\u0648\u06cc \u0633\u0631\u0648\u0631 TFTP \u067e\u0634\u062a\u06cc\u0628\u0627\u0646 \u0645\u06cc\u200c\u06af\u06cc\u0631\u062f\u061f', ['copy tftp: startup-config', 'erase startup-config', 'copy startup-config tftp:'], 2, 'copy startup-config tftp: \u067e\u0634\u062a\u06cc\u0628\u0627\u0646 \u0645\u06cc\u200c\u06af\u06cc\u0631\u062f. \u062c\u0647\u062a \u0628\u0631\u0639\u06a9\u0633 \u0628\u0627\u0632\u06cc\u0627\u0628\u06cc \u0645\u06cc\u200c\u06a9\u0646\u062f.'] }
  };
  function plain(s) { return String(s || '').replace(/`/g, ''); }
  function codeBlock(chunk, id) {
    var lines = chunk.split('\n'), n = 0;
    if (/^Netz\s/.test(lines[0])) {
      return lines.slice(1).map(function (l) {
        var p = l.trim().split(/\s{2,}/);
        return '\u2013 ' + p[0] + ' \u00b7 ' + p[1] + ' Hosts \u00b7 ' + p[2] + ' \u00b7 ' + p[3] + ' \u00b7 Broadcast ' + p[4];
      }).join('\n');
    }
    return lines.map(function (l) {
      if (/^\s/.test(l)) return '   \u2013 ' + l.trim();
      n += 1;
      return n + '. ' + l;
    }).join('\n');
  }
  function example(s, id) {
    return plain(s).split('\n\n').map(function (chunk) {
      return chunk.indexOf('\n') !== -1 ? codeBlock(chunk, id) : chunk;
    }).join('\n\n');
  }
  function build(lang, id) {
    var e = P[lang][id], q = QZ[id][lang];
    return {
      title: e.title, goal: '', definition: plain(e.definition), explanation: plain(e.explanation),
      example: example(e.example, id), remember: (e.remember || []).map(plain), summary: '',
      q: q[0], options: q[1], answer: q[2], feedback: q[3]
    };
  }
  ids.forEach(function (id) {
    if (!P.de[id] || !P.fa[id] || !QZ[id]) return;
    REVISED['fachpraxis/' + id] = { de: build('de', id), fa: build('fa', id), source: SRC[id], minutes: MIN[id] };
  });
  var ready = ids.filter(function (id) { return REVISED['fachpraxis/' + id]; });
  c.order = ready.concat(c.order.filter(function (k) { return ready.indexOf(k) < 0; }));
})();
