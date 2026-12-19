'use strict';
// Practice content is keyed by the same stable lesson and concept IDs as the reader.
// choices[0] is the authored answer. The player randomizes display order.
const LESSON_PRACTICE = {
  "aeup/welt": {
    "cases": {
      "Strukturierte Daten": "Alle Kundensätze haben genau dieselben Spalten und Datentypen. Wie ist ihr Aufbau?",
      "Semistrukturierte Daten": "Eine JSON-Datei enthält pro Gerät andere, teils verschachtelte Schlüssel. Wie ist sie aufgebaut?",
      "Stammdaten": "Die Lieferadresse eines Kunden gilt für viele Bestellungen. Welche betriebliche Datenart ist das?",
      "Bewegungsdaten": "Der Scanner erfasst um 14 Uhr den Warenausgang von fünf PCs.",
      "Bestandsdaten": "Die Inventur ergibt am Stichtag 47 verfügbare Monitore."
    },
    "tasks": [
      {
        "prompt": "Eine Rechnung enthält eine Kundennummer und die heutige Bestellmenge. Was wird für jeden neuen Kauf neu erfasst?",
        "choices": [
          "Die Bestellmenge",
          "Der gesamte Kundenstamm",
          "Der Geburtsort des Kunden"
        ],
        "hint": "Unterscheide die Identität des Kunden von einer veränderlichen Angabe zum Kauf.",
        "explain": "Die Menge gehört zum einzelnen Vorgang. Die Kundennummer verweist auf wiederverwendbare Stammdaten."
      }
    ]
  },
  "aeup/er": {
    "cases": {
      "Entität": "Der einzelne Laptop mit Inventarnummer 812 ist ein konkretes Exemplar.",
      "Attribut": "Im Modell erhält jedes Gerät eine Angabe zur Farbe. Welche Rolle spielt die Farbe?",
      "Fremdschlüssel": "Im Gerätedatensatz verweist RaumID auf die Tabelle Raum.",
      "Primärschlüssel": "Die Inventarnummer identifiziert in der Gerätetabelle jede Zeile eindeutig. Sie ist als Hauptschlüssel gewählt.",
      "Kardinalität": "Ein Raum enthält viele Geräte, jedes Gerät steht in einem Raum. Was beschreibt 1:n?",
      "Entitätstyp": "„Gerät“ fasst alle Exemplare mit denselben Merkmalen zusammen."
    },
    "tasks": [
      {
        "prompt": "Ein Kunde kann auch ohne Auftrag erfasst werden. Jeder Auftrag braucht genau einen Kunden. Wie viele Aufträge darf ein Kunde insgesamt haben, wenn es keine Obergrenze gibt?",
        "choices": [
          "0 bis viele",
          "1 bis viele",
          "Genau 1",
          "Nur 0"
        ],
        "hint": "Beachte, ob ein Kunde schon vor der ersten Bestellung existieren darf.",
        "explain": "Ein neuer Kunde darf ohne Auftrag existieren. Deshalb ist das Minimum null."
      },
      {
        "prompt": "Eine Abteilung hat viele Mitarbeitende. Jeder Mitarbeitende ist genau einer Abteilung zugeordnet. Wie viele zusätzliche Zuordnungszeilen brauchst du in einer eigenen Zwischentabelle für diese 1:n-Beziehung im üblichen Modell?",
        "choices": [
          "Keine, ein Fremdschlüssel auf der n-Seite genügt",
          "Eine pro Abteilung ist immer nötig",
          "Genau zwei pro Mitarbeiter"
        ],
        "hint": "Überlege, auf welcher Seite der Beziehung du einen einzelnen Fremdschlüssel speichern kannst.",
        "explain": "Die Abteilungs-ID in der Mitarbeitertabelle bildet die Zuordnung bereits ab."
      }
    ]
  },
  "aeup/rel": {
    "cases": {
      "Relation": "In der Datenbank wird Kunde als ganze Tabelle dargestellt.",
      "Tupel": "Du liest die vollständige dritte Zeile der Kundentabelle.",
      "Primärschlüssel": "Die Spalten AuftragID und Position bilden zusammen die gewählte eindeutige Kennung einer Position.",
      "Fremdschlüssel": "Auftrag.KundenID zeigt auf Kunde.ID. Welche Rolle hat die Spalte im Auftrag?",
      "Referenzielle Integrität": "Ein Auftrag mit nicht vorhandener KundenID wird abgelehnt. Welche Regel greift?",
      "JOIN": "Der Bericht soll Kundennamen und Auftragswerte aus zwei Tabellen in einer Ergebnismenge zeigen."
    },
    "tasks": [
      {
        "prompt": "Ein Auftrag besitzt drei Positionen. Wie viele Zeilen liefert ein INNER JOIN dieses Auftrags mit seinen Positionen über die Auftrags-ID?",
        "choices": [
          "3",
          "1",
          "4",
          "0"
        ],
        "hint": "Zeichne für jede passende Position eine Verbindung zum Auftrag.",
        "explain": "Jede passende Position bildet mit dem Auftrag ein eigenes Zeilenpaar."
      },
      {
        "prompt": "Für eine Bestellung wird dasselbe Produkt in zwei verschiedenen Positionen erfasst. Welcher Schlüssel identifiziert die Position auch dann eindeutig, wenn Positionsnummern je Bestellung neu beginnen?",
        "choices": [
          "Bestellnummer und Positionsnummer",
          "Produktnummer allein",
          "Bestellnummer allein"
        ],
        "hint": "Was unterscheidet zwei Zeilen mit identischen Bestell- und Produktnummern?",
        "explain": "Die Bestellnummer trennt Bestellungen. Innerhalb einer Bestellung unterscheidet die Positionsnummer die Zeilen."
      }
    ]
  },
  "aeup/modelle": {
    "cases": {
      "Anforderung": "Der Kunde möchte alle offenen Tickets als Datei exportieren können.",
      "Konzeptionelles Modell": "Die Fachabteilung zeichnet Kunde, Auftrag und ihre Beziehung ohne technische Details.",
      "Logisches Modell": "Du leitest Tabellen mit Primär- und Fremdschlüsseln ab, unabhängig vom Datenbanksystem.",
      "Physisches Modell": "Für die konkrete Datenbank legst du Indizes und Speicherparameter fest.",
      "Geschäftsregel": "Im Betrieb gilt unabhängig von der Software, dass jede Bestellung genau einem Kunden gehört."
    },
    "tasks": [
      {
        "prompt": "Ein Kunde kann ab sofort mehrere Lieferadressen speichern. Welche Modelländerung passt?",
        "choices": [
          "Eigene Adresstabelle mit Kundenbezug",
          "Ein einziges Feld für die letzte Adresse",
          "Kundenname als Primärschlüssel der Adressen"
        ],
        "hint": "Überlege, wie du mehrere Adressen ohne eine feste Obergrenze abbildest.",
        "explain": "Die eigene Tabelle erlaubt beliebig viele Adressen je Kunde, ohne den Kunden selbst zu vervielfachen."
      }
    ]
  },
  "aeup/json": {
    "cases": {
      "API": "Zwei Anwendungen vereinbaren Aufrufe, Parameter und Rückgaben für den Datenaustausch.",
      "JSON-Objekt": "Wie heißt die äußere Struktur von {\"id\":5,\"aktiv\":true}?",
      "Array": "Der Server liefert die geordnete Liste [\"PC\",\"Tablet\",\"Drucker\"].",
      "Boolean": "Welchen Typ hat der Wert false ohne Anführungszeichen?",
      "HTTP-Status": "An welcher Angabe erkennst du bei einer HTTP-Antwort mit Code 404 das Ergebnis des Aufrufs?",
      "Schema": "Vor dem Import wird geprüft, welche Felder Pflicht sind und welche Typen erlaubt sind."
    },
    "tasks": [
      {
        "prompt": "Welche Schreibweise ist gültiges JSON für zwei Zahlen in einer Liste?",
        "choices": [
          "[1,2]",
          "[1,2,]",
          "{1,2}",
          "['1','2']"
        ],
        "hint": "Vergleiche die Klammern für ein Objekt und für eine Liste.",
        "explain": "Arrays brauchen eckige Klammern. Nach dem letzten Element steht kein Komma."
      },
      {
        "prompt": "Ein API-Feld aktiv muss boolesch sein. Welche Zeile enthält einen gültigen JSON-Wert, aber den falschen Typ für dieses Feld?",
        "choices": [
          "{\"aktiv\":\"false\"}",
          "{\"aktiv\":false}",
          "{\"aktiv\":true}"
        ],
        "hint": "Vergleiche die Bedeutung eines Wertes mit und ohne Anführungszeichen.",
        "explain": "Die Anführungszeichen machen aus false eine Zeichenfolge."
      }
    ]
  },
  "bgwp/itsm": {
    "cases": {
      "IT-Service": "Mitarbeitende können von zu Hause auf die Firmenablage zugreifen. Was nutzen sie aus Kundensicht?",
      "Service Desk": "Alle Anfragen erreichen zuerst eine zentrale Anlaufstelle der IT.",
      "Ticket": "Für den Druckerausfall gibt es die Vorgangsnummer 741 mit Verlauf und Bearbeiter.",
      "Auswirkung": "Bei der Priorisierung erfährst du, dass drei Standorte betroffen sind. Was beschreibt diese Angabe?",
      "Dringlichkeit": "Die Abgabefrist endet in zehn Minuten. Welchen Faktor erhöht das?",
      "Eskalation": "Ein ungelöster Fall geht mit allen Testergebnissen an die nächste Supportstufe."
    },
    "tasks": [
      {
        "prompt": "Zwei vergleichbar dringende Störungen treffen ein. Eine betrifft die ganze Produktion, die andere einen Ersatzdrucker. Was hat nach Auswirkung Vorrang?",
        "choices": [
          "Produktionsstillstand",
          "Ersatzdrucker",
          "Immer das zuletzt gemeldete Ticket"
        ],
        "hint": "Betrachte das Ausmaß der Folgen bei gleicher Dringlichkeit.",
        "explain": "Bei gleicher Dringlichkeit spricht der deutlich größere betroffene Bereich für die Produktion."
      }
    ]
  },
  "bgwp/org": {
    "cases": {
      "Organigramm": "Eine Grafik zeigt, welchem Bereich das Netzwerkteam unterstellt ist.",
      "Einliniensystem": "Jeder Mitarbeitende erhält verbindliche Anweisungen von genau einer direkt vorgesetzten Stelle.",
      "Stab": "Eine Expertengruppe berät die Geschäftsleitung ohne eigene Weisungsbefugnis.",
      "Matrix": "Eine Entwicklerin berichtet gleichzeitig an Fachabteilung und Projektleitung.",
      "Prozess": "„Annehmen, prüfen, lösen, rückmelden“ beschreibt die Bearbeitung eines Tickets."
    },
    "tasks": [
      {
        "prompt": "Die Zuständigkeiten sind klar, aber Anfragen bleiben zwischen Teams liegen. Was untersuchst du zuerst?",
        "choices": [
          "Übergaben im Ablauf",
          "Namen im Organigramm",
          "Anzahl der Führungsebenen allein"
        ],
        "hint": "Verfolge den Weg einer einzelnen Anfrage über die Teamgrenzen hinweg.",
        "explain": "Der Engpass liegt zwischen Arbeitsschritten. Prüfe, wann ein Team den Fall tatsächlich übernimmt."
      }
    ]
  },
  "bgwp/eepk": {
    "cases": {
      "Ereignis": "Im Diagramm steht „Zugang ist eingerichtet“. Welche Art von Knoten ist das?",
      "Funktion": "„Benutzerkonto anlegen“ beschreibt die auszuführende Arbeit.",
      "AND": "Nach der Freigabe müssen sowohl Einkauf als auch IT tätig werden.",
      "XOR": "Ein Antrag wird entweder genehmigt oder abgelehnt, niemals beides.",
      "OR": "Die Meldung geht an die IT, den Einkauf oder beide. Mindestens eine Stelle wird gewählt.",
      "Organisationseinheit": "Das Symbol „Einkauf“ zeigt, wer die Bestellung auslöst."
    },
    "tasks": [
      {
        "prompt": "Zwei Pflichtprüfungen laufen parallel. Wann darf eine nachgeschaltete AND-Verknüpfung weiterlaufen?",
        "choices": [
          "Nach beiden Prüfungen",
          "Nach der schnelleren Prüfung",
          "Nur wenn genau eine Prüfung endet"
        ],
        "hint": "Zeichne für beide Prüfungen je eine eigene Zeitachse.",
        "explain": "AND führt die beiden notwendigen Zweige erst zusammen, wenn beide abgeschlossen sind."
      },
      {
        "prompt": "Nach einer Verzweigung darf der Prozess einen von zwei Wegen oder auch beide wählen. Warum wäre XOR hier falsch?",
        "choices": [
          "Es würde den Fall mit beiden Wegen ausschließen.",
          "Es würde beide Wege immer erzwingen.",
          "Es erlaubt niemals eine einzelne Auswahl."
        ],
        "hint": "Prüfe, ob auch die Kombination beider Wege zulässig sein muss.",
        "explain": "Eine inklusive Auswahl benötigt OR. XOR lässt genau einen Pfad zu."
      }
    ]
  },
  "bgwp/sla": {
    "cases": {
      "SLA": "Kunde und Anbieter halten zugesicherte Servicequalität und Messregeln vertraglich fest.",
      "Reaktionszeit": "Von der Meldung bis zur ersten qualifizierten Rückmeldung vergehen 18 Minuten.",
      "Wiederherstellung": "Nach dem Ausfall können alle wieder über einen Ersatzserver arbeiten. Welches Ziel ist erreicht?",
      "Servicezeit": "Die Vereinbarung gilt montags bis freitags von 8 bis 17 Uhr. Was beschreibt dieses Zeitfenster?",
      "Verfügbarkeit": "Von 100 vereinbarten Stunden war der Dienst 99 Stunden nutzbar. Welche Kennzahl beträgt 99 %?"
    },
    "tasks": [
      {
        "prompt": "Ein Ticket geht um 08:42 Uhr ein. Fachliche Rückmeldung um 09:07 Uhr, Lösung um 10:15 Uhr. Wie lang war die Reaktionszeit bei durchgehender Servicezeit?",
        "choices": [
          "25 Minuten",
          "18 Minuten",
          "93 Minuten"
        ],
        "hint": "Zähle bis zur vollen Stunde und anschließend bis zur ersten fachlichen Reaktion.",
        "explain": "Von 08:42 bis 09:00 vergehen 18 Minuten, bis zur ersten fachlichen Antwort weitere 7."
      },
      {
        "prompt": "Eine Servicezeit endet Freitag um 17 Uhr und beginnt Montag um 8 Uhr. Meldung Freitag 16:50, Antwort Montag 08:15. Wie viel anrechenbare Zeit vergeht ohne Feiertage?",
        "choices": [
          "25 Minuten",
          "15 Minuten",
          "85 Minuten"
        ],
        "hint": "Zähle nur die Minuten innerhalb der vereinbarten Servicefenster.",
        "explain": "Das Wochenende liegt außerhalb der vereinbarten Zeit. Es zählen zehn Minuten am Freitag und 15 am Montag."
      }
    ]
  },
  "bgwp/incident": {
    "cases": {
      "Incident": "Ein Dienst antwortet seit heute plötzlich nur noch sehr langsam. Wie heißt das aktuelle Störungsereignis?",
      "Problem": "Das Team eröffnet einen Vorgang zur Suche nach der gemeinsamen Ursache von fünf Ausfällen.",
      "Workaround": "Bis zum Update nutzen alle für den Druck einen Ersatzserver.",
      "Known Error": "Ein analysierter Treiberfehler ist dokumentiert, aber noch nicht behoben. Welchen besonderen Status hat er?",
      "Change": "Ein geprüftes Treiberpaket wird nach Freigabe planmäßig verteilt."
    },
    "tasks": [
      {
        "prompt": "Ein Neustart hilft nur bis zum nächsten Morgen. Welcher Schritt zielt auf eine dauerhafte Lösung?",
        "choices": [
          "Wiederkehrende Fälle gemeinsam auf ihre Ursache untersuchen",
          "Alle Tickets nach dem Neustart löschen",
          "Die Meldefrist verlängern"
        ],
        "hint": "Unterscheide kurzfristige Wiederherstellung und dauerhafte Ursachenklärung.",
        "explain": "Ein Neustart mindert die Folgen. Die gemeinsame Ursache muss separat untersucht werden."
      }
    ]
  },
  "bgwp/support": {
    "cases": {
      "First Level": "Die Hotline nimmt den Anruf auf und prüft Standardlösungen.",
      "Second Level": "Das interne Netzwerkteam übernimmt nach erfolgloser Erstprüfung die Paketdiagnose.",
      "Third Level": "Der Hersteller muss den Programmcode untersuchen. Welche Supportstufe ist das im dreistufigen Modell?",
      "Fachliche Eskalation": "Der Service Desk übergibt den Fall wegen fehlenden Spezialwissens an das Datenbankteam. Welche Art der Weitergabe ist das?",
      "Hierarchische Eskalation": "Wegen drohender Fristüberschreitung fordert das Team eine Entscheidung der Leitung an."
    },
    "tasks": [
      {
        "prompt": "Welcher Übergabevermerk hilft dem nächsten Supportteam am meisten?",
        "choices": [
          "Seit 9 Uhr nur VLAN 20 betroffen, Gateway erreichbar, DNS-Test schlägt fehl",
          "Netz kaputt, bitte schnell lösen",
          "Benutzer hat heute bereits angerufen"
        ],
        "hint": "Was benötigt eine andere Person, um ohne Rückfrage weiterzuarbeiten?",
        "explain": "Zeit, betroffener Bereich und Testergebnisse geben einen konkreten Ansatz."
      }
    ]
  },
  "fachpraxis/hw": {
    "cases": {
      "ROM": "Der Router braucht beim Einschalten zuerst festen Startcode. Wo ist dieser abgelegt?",
      "Flash": "Du suchst im Labor den Speicherort der IOS-Image-Datei.",
      "NVRAM": "Nach dem Ausschalten muss die gespeicherte Gerätekonfiguration noch vorhanden sein. Welcher Speicher ist dafür vorgesehen?",
      "RAM": "Eine ungesicherte Änderung ist sofort wirksam und verschwindet nach dem Neustart. Wo lag sie?",
      "ROMMON": "Der normale Start scheitert. Welche einfache Diagnoseumgebung kann auch ohne vollständig geladenes IOS arbeiten?"
    },
    "extra": {
      "ROM": [
        "Enthält Startcode und grundlegende Startfunktionen.",
        "حافظهٔ کد اولیهٔ راه‌اندازی"
      ],
      "Flash": [
        "Dauerhafter Speicher für das IOS-Abbild im Labor.",
        "حافظهٔ پایدار برای فایل IOS"
      ],
      "NVRAM": [
        "Behält auf dem Laborrouter die Startkonfiguration ohne Strom.",
        "تنظیمات راه‌اندازی را بدون برق نگه می‌دارد"
      ],
      "RAM": [
        "Flüchtiger Arbeitsspeicher mit der laufenden Konfiguration.",
        "حافظهٔ موقت تنظیمات جاری"
      ],
      "ROMMON": [
        "Einfacher Monitor für Diagnose und Wiederherstellung beim Start.",
        "محیط تشخیص مشکل هنگام راه‌اندازی"
      ]
    },
    "tasks": [
      {
        "prompt": "Eine Änderung ist jetzt aktiv und fehlt nach einem Neustart. Was ist die plausibelste Erklärung?",
        "choices": [
          "Die laufende Konfiguration wurde nicht gespeichert",
          "Der Flash enthält zwei IOS-Dateien",
          "Das Konsolenkabel wurde abgezogen"
        ],
        "hint": "Vergleiche den Inhalt des Arbeitsspeichers mit der beim Start gelesenen Datei.",
        "explain": "Änderungen wirken zunächst im RAM. Beim Start wird wieder die gespeicherte Konfiguration geladen."
      }
    ]
  },
  "fachpraxis/modi": {
    "cases": {
      "Router>": "Nach der Anmeldung bist du im einfachen Benutzer-EXEC-Modus. Welcher Prompt passt?",
      "Router#": "Du hast enable erfolgreich ausgeführt und möchtest nun die laufende Konfiguration prüfen.",
      "Router(config)#": "Nach configure terminal willst du einen neuen Hostnamen setzen.",
      "Router(config-if)#": "Nach interface gigabitEthernet 0/0 soll dieser Port eine Adresse erhalten.",
      "Router(config-line)#": "Du hast gerade line console 0 eingegeben."
    },
    "extra": {
      "Router>": [
        "Benutzermodus mit begrenzten Anzeigebefehlen.",
        "حالت کاربری با دستورهای محدود"
      ],
      "Router#": [
        "Privilegierter EXEC-Modus mit erweiterten Prüfoptionen.",
        "حالت مدیریتی برای بررسی‌های بیشتر"
      ],
      "Router(config)#": [
        "Globale Einstellungen für das ganze Gerät.",
        "تنظیمات سراسری دستگاه"
      ],
      "Router(config-if)#": [
        "Änderungen an einer ausgewählten Schnittstelle.",
        "تنظیمات یک رابط مشخص"
      ],
      "Router(config-line)#": [
        "Konfiguration einer Konsolen- oder VTY-Leitung.",
        "تنظیمات خط کنسول یا VTY"
      ]
    },
    "tasks": [
      {
        "prompt": "Wie kehrst du von Router(config-if)# genau eine Ebene zurück?",
        "choices": [
          "exit",
          "end",
          "enable"
        ],
        "hint": "Unterscheide das Verlassen eines Untermodus vom Sprung zum privilegierten Modus.",
        "explain": "end führt direkt in den privilegierten EXEC-Modus. exit verlässt nur den aktuellen Untermodus."
      }
    ]
  },
  "fachpraxis/basis": {
    "cases": {
      "hostname": "Der Prompt soll künftig „Filiale“ statt „Router“ anzeigen. Welchen Befehl ergänzt du um den Namen?",
      "no ip domain-lookup": "Ein Tippfehler löst eine lange Namenssuche aus. Was unterbindet sie im Labor?",
      "enable secret": "Der Wechsel von Router> zu Router# soll ein Geheimnis verlangen.",
      "line console 0": "Du willst ausschließlich den direkt angeschlossenen Konsolenzugang konfigurieren. Wo beginnst du?",
      "copy running-config startup-config": "Ein getesteter Gerätename soll auch nach dem Neustart erhalten bleiben."
    },
    "extra": {
      "hostname": [
        "Legt den Gerätenamen fest.",
        "نام دستگاه را تعیین می‌کند"
      ],
      "no ip domain-lookup": [
        "Verhindert DNS-Suchversuche bei unbekannten Eingaben.",
        "جستجوی DNS برای ورودی ناشناخته را غیرفعال می‌کند"
      ],
      "enable secret": [
        "Schützt den Wechsel zum privilegierten EXEC-Modus.",
        "ورود به حالت مدیریتی را محافظت می‌کند"
      ],
      "line console 0": [
        "Wählt die lokale Konsolenleitung zur Konfiguration.",
        "خط کنسول محلی را انتخاب می‌کند"
      ],
      "copy running-config startup-config": [
        "Übernimmt die laufenden Einstellungen für den nächsten Start.",
        "تنظیمات جاری را برای راه‌اندازی بعدی ثبت می‌کند"
      ]
    },
    "tasks": [
      {
        "prompt": "Nach einem Tippfehler wartet IOS auf eine Namensauflösung. Was kann trotz deaktivierter Namenssuche weiterhin funktionieren?",
        "choices": [
          "Ping zu einer bekannten IPv4-Adresse",
          "Automatische Auflösung jedes Hostnamens über DNS",
          "Änderung der IP-Adresse durch einen Tippfehler"
        ],
        "hint": "Warum behandelt der Router ein unbekanntes Wort wie einen Hostnamen?",
        "explain": "Eine numerische Zieladresse erfordert keine DNS-Abfrage."
      }
    ]
  },
  "fachpraxis/sicher": {
    "cases": {
      "banner motd": "Schon beim Verbindungsaufbau sollen Nutzende den Hinweis „Nur für Berechtigte“ sehen.",
      "exec-timeout": "Eine offene Konsole soll nach fünf Minuten ohne Eingabe automatisch abgemeldet werden.",
      "login block-for": "Nach mehreren falschen Anmeldungen soll eine vorübergehende Sperre greifen.",
      "service password-encryption": "Ein altes Zeilenkennwort steht offen in der Konfiguration. Welcher Befehl verdeckt es nur schwach?",
      "security passwords min-length": "Künftig sollen neue Kennwörter mit neun Zeichen abgewiesen werden. Welche Richtlinie setzt du auf 10?"
    },
    "extra": {
      "banner motd": [
        "Zeigt einen Hinweis bei der Verbindung an.",
        "پیام اولیه هنگام اتصال"
      ],
      "exec-timeout": [
        "Beendet eine inaktive Sitzung nach einer Wartezeit.",
        "پایان نشست غیرفعال پس از زمان تعیین‌شده"
      ],
      "login block-for": [
        "Beschränkt Anmeldeversuche nach mehreren Fehlschlägen zeitweise.",
        "محدودکردن موقت ورود پس از چند تلاش ناموفق"
      ],
      "service password-encryption": [
        "Verschleiert bestimmte Klartextkennwörter nur schwach.",
        "پوشاندن ضعیف برخی رمزهای آشکار در تنظیمات"
      ],
      "security passwords min-length": [
        "Legt die Mindestlänge für neu gesetzte Kennwörter fest.",
        "تعیین حداقل طول رمزهای جدید"
      ]
    },
    "tasks": [
      {
        "prompt": "Wie lange wartet exec-timeout 2 30 bei Inaktivität?",
        "choices": [
          "150 Sekunden",
          "230 Sekunden",
          "32 Sekunden"
        ],
        "hint": "Die beiden Parameter verwenden verschiedene Zeiteinheiten.",
        "explain": "Die erste Zahl gibt Minuten an, die zweite Sekunden. 2 × 60 + 30 = 150."
      }
    ]
  },
  "fachpraxis/schnitt": {
    "cases": {
      "ipv6 unicast-routing": "Zwei aktive IPv6-Netze sollen über den Router miteinander kommunizieren. Welche globale Funktion benötigst du?",
      "ip address": "Welcher Befehl beginnt die Zeile mit 192.168.10.1 255.255.255.0 auf einem Routerport?",
      "ipv6 address": "Du trägst 2001:db8:20::1/64 am Port ein. Wie beginnt die Zeile?",
      "no shutdown": "Die Anzeige lautet „administratively down“. Welche Eingabe gibt den Port frei?",
      "description": "Der Techniker soll am Port den Vermerk „Uplink Gebäude B“ lesen können."
    },
    "extra": {
      "ipv6 unicast-routing": [
        "Aktiviert die Weiterleitung von IPv6-Paketen am Router.",
        "فعال‌کردن مسیریابی IPv6 روی روتر"
      ],
      "ip address": [
        "Weist der Schnittstelle eine IPv4-Adresse samt Maske zu.",
        "تنظیم آدرس و ماسک IPv4 روی رابط"
      ],
      "ipv6 address": [
        "Richtet eine IPv6-Adresse an der Schnittstelle ein.",
        "تنظیم آدرس IPv6 روی رابط"
      ],
      "no shutdown": [
        "Hebt die administrative Abschaltung der Schnittstelle auf.",
        "رفع غیرفعال بودن اداری رابط"
      ],
      "description": [
        "Beschriftet den Anschluss für die Dokumentation.",
        "ثبت توضیح برای رابط"
      ]
    },
    "tasks": [
      {
        "prompt": "Welche Netzadresse gehört zum Routerport 192.168.10.129/25?",
        "choices": [
          "192.168.10.128",
          "192.168.10.0",
          "192.168.10.129",
          "192.168.10.255"
        ],
        "hint": "Markiere die Grenze zwischen den zwei Hälften eines /24.",
        "explain": "Ein /25 teilt das letzte Oktett in zwei Blöcke mit je 128 Adressen. 129 liegt im zweiten Block."
      }
    ]
  },
  "fachpraxis/ssh": {
    "cases": {
      "line vty": "Du möchtest dieselben Regeln auf die virtuellen Leitungen 0 bis 4 anwenden. Wie beginnt die Auswahl?",
      "login local": "Das Gerät soll Name und Kennwort aus seinen eigenen Benutzerkonten prüfen.",
      "transport input ssh": "An der VTY soll SSH zugelassen und Telnet ausgeschlossen sein.",
      "username": "Für die Anmeldung fehlt noch das Konto der Administratorin. Wie beginnt der passende IOS-Befehl?",
      "show ip ssh": "Du möchtest prüfen, ob der SSH-Server läuft und welche Protokollversion er meldet."
    },
    "extra": {
      "line vty": [
        "Wählt die virtuellen Leitungen für Fernzugriffe aus.",
        "انتخاب خط‌های مجازی برای دسترسی از راه دور"
      ],
      "login local": [
        "Nutzt die lokale Benutzerdatenbank zur Anmeldung.",
        "احراز هویت با حساب‌های محلی"
      ],
      "transport input ssh": [
        "Erlaubt auf den gewählten Leitungen nur eingehende SSH-Verbindungen.",
        "پذیرش تنها اتصال ورودی SSH در خط‌های انتخاب‌شده"
      ],
      "username": [
        "Richtet ein lokales Benutzerkonto ein.",
        "تعریف حساب کاربری محلی"
      ],
      "show ip ssh": [
        "Zeigt Status und Version des SSH-Dienstes an.",
        "نمایش وضعیت و نسخهٔ سرویس SSH"
      ]
    },
    "tasks": [
      {
        "prompt": "Ein Nutzer ist lokal angelegt und SSH ist aktiv. Welche Kombination sorgt auf der VTY für lokale Anmeldung und ausschließlich SSH?",
        "choices": [
          "login local und transport input ssh",
          "login local und transport input telnet",
          "Nur ein MOTD-Banner"
        ],
        "hint": "Trenne die Prüfung der Zugangsdaten vom erlaubten Transportprotokoll.",
        "explain": "Die erste Einstellung wählt die Benutzerdatenbank. Die zweite begrenzt das erlaubte Zugriffsprotokoll."
      }
    ]
  },
  "fachpraxis/swbasis": {
    "cases": {
      "SVI": "Die Konfiguration wechselt mit interface vlan 20 auf eine logische Schnittstelle. Wie heißt diese Schnittstellenart?",
      "ip default-gateway": "Die Switchverwaltung funktioniert lokal. Für Antworten in ein anderes Netz fehlt dem Layer-2-Switch der Standardweg. Welcher Befehl hilft?",
      "Management-IP": "Die Inventarliste fragt nach der konkreten Zieladresse zum Verwalten des Switches.",
      "Access-Port": "Ein Arbeitsplatz soll ungetaggt nur VLAN 30 nutzen. Welcher Porttyp passt?",
      "Management-VLAN": "Welche Bezeichnung passt zu dem eigens für die Geräteverwaltung reservierten VLAN 99?"
    },
    "extra": {
      "SVI": [
        "Virtuelle IP-Schnittstelle eines VLANs auf dem Switch.",
        "رابط مجازی IP برای یک VLAN روی سوئیچ"
      ],
      "ip default-gateway": [
        "Setzt auf dem Layer-2-Switch den Weg zu fremden Netzen für eigenen IP-Verkehr.",
        "تعیین دروازهٔ ترافیک خود سوئیچ لایهٔ دو"
      ],
      "Management-IP": [
        "Adresse, unter der das Gerät verwaltet wird.",
        "آدرس مدیریت خود دستگاه"
      ],
      "Access-Port": [
        "Anschluss für einen gewöhnlichen Client in einem Daten-VLAN.",
        "پورت اتصال یک کاربر عادی به یک VLAN"
      ],
      "Management-VLAN": [
        "Logischer Netzbereich für Verwaltungsverkehr.",
        "بخش منطقی شبکه برای ترافیک مدیریتی"
      ]
    },
    "tasks": [
      {
        "prompt": "Managementnetz 192.168.5.0/26, Router .1. Welche freie IP aus der Auswahl passt für den Switch?",
        "choices": [
          "192.168.5.62",
          "192.168.5.63",
          "192.168.5.64",
          "192.168.5.0"
        ],
        "hint": "Berechne zuerst Netz- und Broadcastadresse und streiche bereits vergebene Adressen.",
        "explain": "Die Hostadressen reichen von .1 bis .62. .63 ist Broadcast, .64 gehört zum nächsten Block."
      }
    ]
  },
  "fachpraxis/subnet": {
    "cases": {
      "VLSM": "Die Abteilungen erhalten passend zum Bedarf /25, /26 und /27 aus einem /24. Wie heißt diese Planung?",
      "Netzadresse": "Welche Rolle hat 192.168.0.128 im Block 192.168.0.128/26?",
      "Broadcastadresse": "Welche Rolle hat 192.168.0.191 im Block 192.168.0.128/26?",
      "Hostbits": "Bei /27 bleiben fünf Stellen zur Unterscheidung der Adressen im Block. Wie heißen sie?",
      "Subnetzmaske": "Was stellt 255.255.255.224 in der IPv4-Konfiguration dar?"
    },
    "extra": {
      "VLSM": [
        "Nutzt im gleichen Adressplan unterschiedlich lange Präfixe.",
        "استفاده از پیشوندهایی با طول متفاوت در یک طرح آدرس‌دهی"
      ],
      "Netzadresse": [
        "Erste Adresse eines gewöhnlichen IPv4-Subnetzes.",
        "نخستین آدرس یک زیرشبکهٔ معمولی IPv4"
      ],
      "Broadcastadresse": [
        "Letzte Adresse eines gewöhnlichen IPv4-Subnetzes.",
        "آخرین آدرس یک زیرشبکهٔ معمولی IPv4"
      ],
      "Hostbits": [
        "Stellen rechts vom Netzpräfix für Adressen innerhalb des Blocks.",
        "بیت‌های سمت راست پیشوند برای آدرس‌های داخل بلوک"
      ],
      "Subnetzmaske": [
        "Bitmuster, das den Netzanteil festlegt.",
        "الگوی بیتی مشخص‌کنندهٔ بخش شبکه"
      ]
    },
    "tasks": [
      {
        "prompt": "Welche kleinste einzelne IPv4-Teilnetzgröße reicht für 50 gewöhnliche Hostadressen?",
        "choices": [
          "/26",
          "/27",
          "/28",
          "/25"
        ],
        "hint": "Verdopple die Blockgröße, bis nach Abzug zweier Adressen genug Platz bleibt.",
        "explain": "Bei /27 bleiben nur 30 nutzbare Adressen. Ein /26 bietet 64 − 2 = 62."
      },
      {
        "prompt": "192.168.0.0/25 und 192.168.0.128/26 sind belegt. Wo beginnt der erste freie /27-Block dahinter?",
        "choices": [
          "192.168.0.192",
          "192.168.0.160",
          "192.168.0.191",
          "192.168.0.224"
        ],
        "hint": "Zeichne die beiden belegten Bereiche und bestimme ihr letztes Oktett.",
        "explain": "Der erste Bereich endet bei .127, der zweite bei .191. Der nächste ausgerichtete Block beginnt bei .192."
      },
      {
        "prompt": "Wie viele gewöhnliche Hostadressen bleiben zusammen in zwei getrennten /27-Netzen?",
        "choices": [
          "60",
          "62",
          "64",
          "30"
        ],
        "hint": "Reserviere in jedem der beiden Netze getrennt die Randadressen.",
        "explain": "Pro Netz bleiben 32 − 2 = 30 nutzbare Adressen. Beide Netze haben eigene Randadressen."
      }
    ]
  },
  "fachpraxis/show": {
    "cases": {
      "show running-config": "Du möchtest eine gerade geänderte, noch ungespeicherte Beschreibung kontrollieren.",
      "show startup-config": "Du kontrollierst vor dem Neustart ausschließlich die gespeicherte Konfiguration.",
      "show ip route": "Du suchst den nächsten Router für ein bestimmtes IPv4-Ziel.",
      "show interfaces": "Ein Link ist aktiv, aber du vermutest Übertragungsfehler. Wo findest du die CRC-Zähler?",
      "show ipv6 interface brief": "Du brauchst alle IPv6-Interface-Adressen mit Status auf einen Blick."
    },
    "extra": {
      "show running-config": [
        "Zeigt die aktuell wirksamen Einstellungen.",
        "نمایش تنظیمات در حال اجرا"
      ],
      "show startup-config": [
        "Zeigt die für den Neustart gespeicherten Einstellungen.",
        "نمایش تنظیمات ذخیره‌شده برای شروع بعدی"
      ],
      "show ip route": [
        "Zeigt die IPv4-Routingtabelle.",
        "نمایش جدول مسیریابی IPv4"
      ],
      "show interfaces": [
        "Liefert detaillierte Portstatistiken und Fehlerzähler.",
        "نمایش آمار رابط و شمارندهٔ خطا"
      ],
      "show ipv6 interface brief": [
        "Listet IPv6-Adressen und Schnittstellenstatus kompakt auf.",
        "خلاصهٔ آدرس‌های IPv6 و وضعیت رابط‌ها"
      ]
    },
    "tasks": [
      {
        "prompt": "Welche Anzeige spricht unmittelbar für eine administrativ deaktivierte Schnittstelle?",
        "choices": [
          "administratively down / down",
          "up / down",
          "up / up"
        ],
        "hint": "Unterscheide einen abgeschalteten Port von einem fehlenden physikalischen Signal.",
        "explain": "Der Zusatz administratively benennt die lokale Abschaltung ausdrücklich."
      }
    ]
  },
  "fachpraxis/tftp": {
    "cases": {
      "TFTP": "Welches einfache Übertragungsprotokoll nutzt der Übungsserver ohne Benutzeranmeldung?",
      "startup-config": "Welcher Konfigurationsdatei entnimmt das Gerät beim regulären Neustart seine Einstellungen?",
      "running-config": "Welche Konfiguration ändert sich sofort nach einem neuen hostname-Befehl?",
      "Backup": "Wie heißt die vor dem Umbau zusätzlich auf dem Laborserver abgelegte Sicherung?",
      "Restore": "Nach einem Gerätewechsel spielst du die geprüfte Sicherungsdatei zurück. Wie heißt der Vorgang?"
    },
    "extra": {
      "TFTP": [
        "Einfaches Verfahren zur Dateiübertragung im isolierten Übungsnetz.",
        "روش سادهٔ انتقال فایل در شبکهٔ تمرینی جدا"
      ],
      "startup-config": [
        "Konfiguration, die beim normalen Start geladen wird.",
        "تنظیمات بارگذاری‌شده هنگام راه‌اندازی معمولی"
      ],
      "running-config": [
        "Konfiguration, die gerade im Arbeitsspeicher aktiv ist.",
        "تنظیمات فعلی در حافظهٔ موقت"
      ],
      "Backup": [
        "Separat aufbewahrte Sicherungskopie.",
        "نسخهٔ پشتیبان جداگانه"
      ],
      "Restore": [
        "Rücksicherung aus einer zuvor gespeicherten Kopie.",
        "بازگردانی از نسخهٔ ذخیره‌شده"
      ]
    },
    "tasks": [
      {
        "prompt": "Du kopierst die startup-config auf den Sicherungsserver. Was fehlt in der Kopie?",
        "choices": [
          "Ungespeicherte Änderungen der laufenden Konfiguration",
          "Alle beim letzten Start geladenen Einstellungen",
          "Grundsätzlich alle Interface-Adressen"
        ],
        "hint": "Vergleiche die letzte gespeicherte Version mit den aktuell aktiven Änderungen.",
        "explain": "Die Quelle ist die gespeicherte Startdatei. Prüfe vor dem Kopieren, ob sie den gewünschten Stand enthält."
      }
    ]
  },
  "fachpraxis/szenario": {
    "cases": {
      "Istzustand": "Bei der Bestandsaufnahme sind 18 PCs direkt mit einem Switch verbunden. Was beschreibt diese Notiz?",
      "Sollzustand": "Nach dem Umbau sollen Gäste und Verwaltung getrennte Netze nutzen. Welchen Zustand beschreibt das?",
      "Physischer Netzplan": "Wo zeichnest du Schrank, Patchpanel und konkrete Portnummern ein?",
      "Logischer Netzplan": "In welchem Dokument suchst du VLAN-IDs, Subnetze und Gateways unabhängig von Kabelwegen?",
      "Abnahmekriterium": "Der Kunde besteht auf einem nachweisbaren Test, dass Gäste das interne Laufwerk nicht erreichen."
    },
    "tasks": [
      {
        "prompt": "Welcher Eintrag ist eine messbare Anforderung?",
        "choices": [
          "Alle 18 Büro-PCs erreichen den Testserver auf TCP-Port 443.",
          "Das Netzwerk wird moderner.",
          "Die Technik soll gut sein."
        ],
        "hint": "Woran könnte ein Abnahmetest erkennen, dass die Anforderung erfüllt ist?",
        "explain": "Gerätezahl, Ziel und Dienst lassen sich einzeln überprüfen."
      },
      {
        "prompt": "Du planst 24 PCs, zwei Drucker und einen Routeranschluss an einem Switch. Wie viele Switchports müssen mindestens nutzbar sein?",
        "choices": [
          "27",
          "24",
          "26",
          "28"
        ],
        "hint": "Zähle jede Leitung, die am Switch einen eigenen Anschluss belegt.",
        "explain": "Jeder PC und jeder Drucker benötigt einen Port. Hinzu kommt die Verbindung zum Router."
      }
    ]
  },
  "fachpraxis/switch": {
    "cases": {
      "MAC-Tabelle": "Der Switch muss nachsehen, an welchem Port der Zieldrucker gelernt wurde.",
      "Access-Port": "Ein normaler PC sendet ungetaggte Frames für genau ein VLAN. Welche Portrolle ist vorgesehen?",
      "Trunk": "Eine Verbindung soll die VLANs 10, 20 und 30 zwischen zwei Switches transportieren.",
      "Management-IP": "Welche Zieladresse nutzt du, um den Switch selbst per SSH zu verwalten?",
      "Konfigurationssicherung": "Vor dem Ändern der Portzuordnung legst du eine Kopie der funktionierenden Einstellungen ab."
    },
    "tasks": [
      {
        "prompt": "VLAN 10 funktioniert zwischen zwei Switches, VLAN 20 nur lokal. Was prüfst du am gemeinsamen Uplink zuerst?",
        "choices": [
          "Ist VLAN 20 auf beiden Seiten zugelassen?",
          "Haben beide Switches denselben Namen?",
          "Haben alle PCs denselben DNS-Cache?"
        ],
        "hint": "Wo passieren beide VLANs dieselbe physische Verbindung?",
        "explain": "Der Uplink trägt bereits Verkehr. Die VLAN-Freigaben können sich trotzdem unterscheiden."
      },
      {
        "prompt": "Der PC wird von VLAN 10 nach VLAN 20 verschoben. Beide VLANs verwenden getrennte IPv4-Subnetze. Was muss am PC geprüft werden?",
        "choices": [
          "Adresse, Maske und Gateway für VLAN 20",
          "Nur der Hostname",
          "Nur die ausgehandelte Portgeschwindigkeit"
        ],
        "hint": "Prüfe, ob die bisherigen IP-Einstellungen noch zum neuen Netz passen.",
        "explain": "Die neue Layer-2-Zuordnung ersetzt keine passende Layer-3-Konfiguration."
      }
    ]
  },
  "fachpraxis/router": {
    "cases": {
      "Routerschnittstelle": "Der Router ist über einen echten Ethernet-Anschluss mit dem Switch verbunden. Was ist dieser physische Anschluss?",
      "Gateway": "Ein Client trägt die Adresse des lokalen Routers als Weg aus dem eigenen Netz ein. Welche Rolle hat sie?",
      "Subinterface": "Ein einziger Routerport bedient VLAN 10 über G0/0.10. Wie heißt diese logische Unterteilung?",
      "Standardroute": "Im Router deckt 0.0.0.0/0 alle nicht genauer erfassten Ziele ab.",
      "Firewallregel": "Gäste dürfen ins Internet, aber nicht zum Dateiserver. Welche Vorgabe filtert den Verkehr?"
    },
    "tasks": [
      {
        "prompt": "G0/0.20 soll getaggte Frames aus VLAN 20 verarbeiten. Welche Zuordnung passt zum Labor?",
        "choices": [
          "encapsulation dot1Q 20",
          "encapsulation dot1Q 10",
          "Nur die Nummer .20 im Namen"
        ],
        "hint": "Prüfe, welcher Teil der Konfiguration tatsächlich einen Tag im Frame auswertet.",
        "explain": "Die Nummer des Subinterfaces ist frei wählbar. Erst die Kapselung ordnet den VLAN-Tag zu."
      }
    ]
  },
  "fachpraxis/dhcp": {
    "cases": {
      "Scope": "Welche Konfigurationseinheit fasst für ein ganzes Subnetz Vergabebereich und Einstellungen zusammen?",
      "Pool": "Aus welchem Vorrat nimmt der Server die nächste freie dynamische IP?",
      "Ausschluss": "Die fest konfigurierte Routeradresse darf niemals dynamisch an Clients gehen. Was richtest du dafür ein?",
      "Reservierung": "Ein Drucker soll per DHCP stets dieselbe Adresse bekommen. Welche Bindung brauchst du?",
      "Relay": "Clients und DHCP-Server stehen in verschiedenen VLANs. Was vermittelt die Anfragen?",
      "Option": "Der Server liefert zusätzlich die Adresse des DNS-Servers. Wie heißt ein solcher Zusatzwert?"
    },
    "tasks": [
      {
        "prompt": "Der DHCP-Bereich umfasst .20 bis .49 einschließlich. Vier Adressen sind ausgeschlossen. Wie viele bleiben zur dynamischen Vergabe?",
        "choices": [
          "26",
          "25",
          "29",
          "30"
        ],
        "hint": "Zähle beide Endpunkte des Bereichs mit und ziehe dann die Ausnahmen ab.",
        "explain": "Zuerst beide Grenzen mitzählen, also 49 − 20 + 1 = 30. Davon vier abziehen."
      },
      {
        "prompt": "Das Gateway eines Clients lautet fälschlich 192.168.5.1 statt 192.168.6.1. Welche DHCP-Angabe muss im betreffenden Scope korrigiert werden?",
        "choices": [
          "Router-Option",
          "Lease-Dauer",
          "DNS-Suffix"
        ],
        "hint": "Welche DHCP-Option liefert den Weg aus dem eigenen Netz?",
        "explain": "Die Router-Option liefert dem Client das Standardgateway."
      }
    ]
  },
  "fachpraxis/test": {
    "cases": {
      "Testfall": "Du schreibst vorab Ausgangslage, einzelne Schritte und erwartetes Ergebnis zusammen. Was entsteht?",
      "Positivtest": "Ein berechtigter Nutzer soll die Datei öffnen können. Welche Testart prüft das?",
      "Negativtest": "Du kontrollierst, ob einem Gast der Zugriff tatsächlich verweigert wird. Welche Testart ist das?",
      "Abweichung": "Der Test fordert eine Sperre, der Zugriff gelingt dennoch. Wie heißt der Unterschied zum Soll?",
      "Abnahmeprotokoll": "Wo dokumentieren Kunde und IT abschließend Ergebnisse und offene Punkte?"
    },
    "tasks": [
      {
        "prompt": "Der Gateway-Ping gelingt, die Webanwendung bleibt unerreichbar. Was belegt der erfolgreiche Test?",
        "choices": [
          "Das Gateway hat auf ICMP geantwortet.",
          "Der DNS-Server arbeitet sicher korrekt.",
          "Der Webdienst ist nachweislich verfügbar."
        ],
        "hint": "Vergleiche das Ziel und das Protokoll des Tests mit denen der Anwendung.",
        "explain": "Der Test betrifft das Gateway und ICMP. Name, Zielroute und Webdienst prüfst du getrennt."
      }
    ]
  },
  "k10-aeup/sprache": {
    "cases": {
      "Quelltext": "Du verschickst den lesbaren Inhalt deiner Datei start.py.",
      "Hochsprache": "Python erlaubt verständliche Anweisungen unabhängig vom konkreten Prozessormodell. Welche Sprachklasse ist das?",
      "Interpreter": "Welches Programm wertet beim Aufruf python start.py die Anweisungen aus?",
      "Editor": "Du brauchst ein Werkzeug zum Schreiben und Einrücken von Code.",
      "Maschinencode": "Welche Befehlsform kann eine CPU unmittelbar ausführen?"
    },
    "extra": {
      "Maschinencode": [
        "Direkt vom Prozessor ausführbare Befehle.",
        "دستورهای قابل اجرای مستقیم توسط پردازنده"
      ]
    },
    "tasks": [
      {
        "prompt": "Welche Datei lässt sich als Python-Quelltext direkt bearbeiten?",
        "choices": [
          "Ein lesbares Programm mit der Endung .py",
          "Eine kompilierte .pyc-Datei",
          "Das ausführbare Binärprogramm"
        ],
        "hint": "Suche die Datei mit den lesbaren Anweisungen für den Interpreter.",
        "explain": "Die .py-Datei enthält die Anweisungen. Eine Ausgabe zeigt nur ein Ergebnis."
      }
    ]
  },
  "k10-aeup/uebersetzung": {
    "cases": {
      "Compiler": "Welche Komponente übersetzt den Quelltext in eine andere Befehlsform?",
      "Bytecode": "Das Modul liegt als .pyc vor. Welche Zwischenform enthält es hauptsächlich?",
      "Laufzeit": "Erst während der Ausführung wird der Benutzer nach seinem Namen gefragt. Welche Phase ist das?",
      "Virtuelle Maschine": "Welche Ausführungsumgebung verarbeitet den Bytecode in CPython?",
      "Syntax": "Bei if x > 0 fehlt der Doppelpunkt. Welche Regelart wurde verletzt?"
    },
    "extra": {
      "Syntax": [
        "Regeln für den Aufbau gültiger Anweisungen.",
        "قواعد نگارش دستورهای معتبر"
      ]
    },
    "tasks": [
      {
        "prompt": "Was geschieht in CPython typischerweise zuerst mit neuem Quelltext vor der Ausführung der Anweisungen?",
        "choices": [
          "Er wird geprüft und in Bytecode übersetzt.",
          "Er wird direkt als CPU-Befehl ausgeführt.",
          "Er wird direkt vom Betriebssystem als Maschinencode geladen."
        ],
        "hint": "Unterscheide den Programmtext, den Zwischencode und die physische CPU.",
        "explain": "CPython übersetzt den Quelltext in Bytecode, den seine virtuelle Maschine ausführt."
      }
    ]
  },
  "k10-aeup/variablen": {
    "cases": {
      "Zuweisung": "In menge = 7 wird ein Name an einen Wert gebunden. Wie heißt der Vorgang?",
      "Ausdruck": "Welcher Art ist der rechte Teil von preis = 3 * 4 + 2?",
      "Bezeichner": "Wie heißt in Python die Rolle des Namens kunden_id?",
      "Objekt": "Zwei Namen verweisen auf dieselbe veränderbare Liste im Speicher. Worauf zeigen beide?",
      "Datentyp": "Was bestimmt, ob + eine Addition oder eine Verkettung bewirkt?"
    },
    "extra": {
      "Datentyp": [
        "Bestimmt mögliche Werte und Operationen.",
        "نوع مقدار و عملیات مجاز روی آن را تعیین می‌کند"
      ]
    },
    "tasks": [
      {
        "prompt": "a = 4, danach b = a und a = a + 3. Welchen Wert hat b?",
        "choices": [
          "4",
          "7",
          "3",
          "11"
        ],
        "hint": "Notiere den Wert jeder Variablen jeweils direkt nach der Zuweisung.",
        "explain": "b behält die ursprüngliche Zahl. Die neue Zuweisung ändert nur die Bindung von a."
      },
      {
        "prompt": "x = 5, y = 2, danach x, y = y, x. Welche Werte haben x und y?",
        "choices": [
          "x = 2 und y = 5",
          "x = 2 und y = 2",
          "x = 5 und y = 5"
        ],
        "hint": "Werte die gesamte rechte Seite aus, bevor du links etwas zuweist.",
        "explain": "Zuerst werden beide rechten Werte ausgewertet, dann den Namen links zugeordnet."
      }
    ]
  },
  "k10-aeup/datentypen": {
    "cases": {
      "int": "Welchen Typ hat das Ergebnis von 13 // 4?",
      "float": "Welchen Typ hat in Python 3 das Ergebnis von 8 / 2?",
      "str": "Die Artikelnummer \"007\" soll ihre führenden Nullen behalten. Welcher Typ passt?",
      "bool": "Welchen Typ hat das Ergebnis von 4 >= 9?",
      "Typumwandlung": "Was geschieht beim Übergang von \"17\" zu 17 mit int(\"17\")?"
    },
    "tasks": [
      {
        "prompt": "Was liefert Python bei int(\"08\") + 2?",
        "choices": [
          "10",
          "\"082\"",
          "8",
          "TypeError"
        ],
        "hint": "Werte zuerst aus, was innerhalb der Klammern steht.",
        "explain": "int wandelt die Zeichenfolge zuerst in die ganze Zahl 8 um. Danach wird addiert."
      },
      {
        "prompt": "Wie lautet die Ausgabe von print(\"4\" * 3) in Python?",
        "choices": [
          "444",
          "12",
          "43"
        ],
        "hint": "Prüfe, welchen Typ der Operand in Anführungszeichen hat.",
        "explain": "Die Multiplikation einer Zeichenfolge mit einer ganzen Zahl wiederholt die Zeichenfolge."
      }
    ]
  },
  "k10-aeup/fehler": {
    "cases": {
      "Syntaxfehler": "Nach der Kopfzeile einer Schleife fehlt ein Doppelpunkt. Schon das Einlesen scheitert.",
      "Laufzeitfehler": "Das Programm startet, bricht aber bei Division durch null ab. Welche Fehlerphase liegt vor?",
      "Logikfehler": "Eine Rechnung zieht den Rabatt zweimal ab. Das Programm läuft normal weiter. Welche Fehlerart liegt vor?",
      "Testfall": "Du legst fest, dass die Eingabe 10 bei doppeltem Preis 20 ergeben muss.",
      "Ausnahme": "ValueError wird in einem except-Block abgefangen. Wie heißt das abfangbare Ereignis?"
    },
    "extra": {
      "Ausnahme": [
        "Ereignis, das den normalen Programmablauf unterbricht und behandelt werden kann.",
        "رخداد قابل مدیریت که روند عادی برنامه را قطع می‌کند"
      ]
    },
    "tasks": [
      {
        "prompt": "Der Preis soll 20 % niedriger werden. Welche Rechnung ist bei preis = 50 richtig?",
        "choices": [
          "preis * 0.8",
          "preis * 0.2",
          "preis - 0.2",
          "preis / 0.8"
        ],
        "hint": "Wie viel Prozent des ursprünglichen Preises sollen übrig bleiben?",
        "explain": "Nach 20 % Rabatt bleiben 80 % des Preises. Das sind 40."
      }
    ]
  },
  "k10-aeup/verzweigung": {
    "cases": {
      "Bedingung": "Welche Rolle spielt alter >= 18 im Kopf einer Verzweigung?",
      "if": "Mit welchem Schlüsselwort beginnst du eine neue Fallunterscheidung?",
      "elif": "Welches Schlüsselwort prüft eine zweite Bedingung nur nach dem Scheitern der ersten?",
      "else": "Welcher Zweig erhält alle bisher nicht erfassten Fälle?",
      "Einrückung": "Woran erkennt Python, dass zwei untereinander stehende Anweisungen zum gleichen Block gehören?"
    },
    "tasks": [
      {
        "prompt": "x = 7. Zuerst wird if x > 5 geprüft, danach elif x > 6. Was läuft?",
        "choices": [
          "Nur der if-Zweig",
          "Beide Zweige",
          "Nur der elif-Zweig",
          "Kein Zweig"
        ],
        "hint": "Eine if-elif-Kette prüft die Bedingungen der Reihe nach.",
        "explain": "In derselben Kette endet die Auswahl nach der ersten wahren Bedingung."
      },
      {
        "prompt": "Für volle Ermäßigung muss alter < 18 gelten. Welche Eingabe prüft die erste ausgeschlossene ganze Zahl?",
        "choices": [
          "18",
          "17",
          "19"
        ],
        "hint": "Teste die beiden unmittelbar benachbarten Werte an der Grenze.",
        "explain": "Die Bedingung enthält kein Gleichheitszeichen. 18 ist bereits ausgeschlossen."
      }
    ]
  },
  "k10-aeup/schleifen": {
    "cases": {
      "for-Schleife": "Du willst jeden Namen einer vorhandenen Liste genau einmal ausgeben. Welche Schleifenart passt am direktesten?",
      "while-Schleife": "Die Eingabe soll sich so lange wiederholen, bis sie gültig ist. Die Anzahl ist unbekannt.",
      "range": "Welche Python-Funktion liefert die Folge 0, 2, 4 mit den Argumenten 0, 6, 2?",
      "Abbruchbedingung": "Bei x >= 10 soll die Wiederholung enden. Welche Rolle hat diese Prüfung?",
      "Schleifenrumpf": "Wie heißt der eingerückte Teil, der bei jedem Durchlauf erneut ausgeführt wird?"
    },
    "extra": {
      "Schleifenrumpf": [
        "Anweisungen, die in jedem Durchlauf ausgeführt werden.",
        "دستورهایی که در هر تکرار اجرا می‌شوند"
      ]
    },
    "tasks": [
      {
        "prompt": "Welche Werte durchläuft range(2, 9, 3)?",
        "choices": [
          "2, 5, 8",
          "2, 5, 8, 11",
          "3, 6, 9",
          "2, 3, 4"
        ],
        "hint": "Addiere ab dem Start die Schrittweite und prüfe vor jedem Schritt die obere Grenze.",
        "explain": "Beginne bei 2 und addiere immer 3. Die obere Grenze 9 ist ausgeschlossen."
      },
      {
        "prompt": "summe startet bei 0. Für jedes i in range(1, 4) wird i zu summe addiert. Welcher Endwert entsteht?",
        "choices": [
          "6",
          "10",
          "3",
          "4"
        ],
        "hint": "Schreibe alle Werte vor der exklusiven Obergrenze auf.",
        "explain": "Die Werte 1, 2 und 3 werden addiert. Die 4 wird nicht mehr durchlaufen."
      }
    ]
  },
  "k10-aeup/listen": {
    "cases": {
      "Liste": "Welche veränderbare Datenstruktur erzeugt [\"rot\", \"blau\"]?",
      "Index": "Wie nennt man die Positionsangabe 2 in namen[2]?",
      "append": "Welche Methode fügt einen Eintrag am Ende an?",
      "len": "Welche Funktion gibt bei [3, 5, 9] die Anzahl 3 zurück?",
      "pop": "Welche Methode entfernt ohne Argument das letzte Element und liefert dessen Wert?"
    },
    "extra": {
      "pop": [
        "Entfernt ein Listenelement und gibt es zurück.",
        "عنصری را از فهرست حذف و برمی‌گرداند"
      ]
    },
    "tasks": [
      {
        "prompt": "a = [4, 7]. Nach a.append(9) wird a[-2] gelesen. Was kommt heraus?",
        "choices": [
          "7",
          "9",
          "4",
          "IndexError"
        ],
        "hint": "Zeichne die Liste nach dem Anhängen und zähle vom Ende aus.",
        "explain": "Die Liste ist jetzt [4, 7, 9]. Minus zwei bezeichnet das vorletzte Element."
      },
      {
        "prompt": "Eine Liste hat drei Elemente. Was bewirkt der Zugriff auf Element [3] in Python?",
        "choices": [
          "IndexError",
          "Er liefert den dritten Eintrag.",
          "Er gibt eine leere Liste zurück."
        ],
        "hint": "Der erste Index einer normalen Python-Liste ist null.",
        "explain": "Die gültigen nichtnegativen Indizes sind hier 0, 1 und 2."
      }
    ]
  },
  "k10-bgwp/kreislauf": {
    "cases": {
      "Haushalt": "Eine Familie stellt Arbeitskraft zur Verfügung und kauft privat Lebensmittel. Welcher Sektor ist das?",
      "Güterstrom": "In welche Stromart gehört die gelieferte Ware vom Händler zum Kunden?",
      "Geldstrom": "Der Kunde überweist den Rechnungsbetrag. Welche Stromart zeigt der Pfeil zur Firma?",
      "Export": "Ein deutscher Hersteller liefert Maschinen nach Italien. Wie heißt das aus deutscher Sicht?",
      "Import": "Ein deutsches Unternehmen bezieht Bauteile aus Schweden. Wie heißt das aus deutscher Sicht?"
    },
    "extra": {
      "Import": [
        "Bezug von Waren oder Dienstleistungen aus dem Ausland.",
        "دریافت کالا یا خدمات از خارج"
      ]
    },
    "tasks": [
      {
        "prompt": "Ein Haushalt bezahlt eine PC-Reparatur. In welche Richtung fließt die Leistung?",
        "choices": [
          "Vom Unternehmen zum Haushalt",
          "Vom Haushalt zum Unternehmen",
          "Von der Bank zum Staat"
        ],
        "hint": "Verfolge den Geldstrom und den Weg der Dienstleistung getrennt.",
        "explain": "Die Reparatur ist die Leistung. Die Zahlung fließt in Gegenrichtung."
      }
    ]
  },
  "k10-bgwp/marktformen": {
    "cases": {
      "Polypol": "Viele kleine Bäckereien verkaufen im betrachteten Markt an viele Kunden.",
      "Oligopol": "Nur wenige große Anbieter konkurrieren um sehr viele Käufer. Welche Marktform liegt angebotsseitig vor?",
      "Monopol": "Im betrachteten Gebiet gibt es genau einen Wasseranbieter und viele Abnehmer.",
      "Nachfrage": "Welcher Marktseite ist die Kaufbereitschaft der Kunden zugeordnet?",
      "Angebot": "Ein Händler würde bei 20 Euro pro Stück 500 Stück verkaufen. Welche Marktgröße beschreibt er?"
    },
    "extra": {
      "Angebot": [
        "Menge, die Verkäufer zu einem Preis verkaufen möchten.",
        "مقداری که فروشندگان با قیمت معین عرضه می‌کنند"
      ]
    },
    "tasks": [
      {
        "prompt": "In einem Markt mit sehr vielen Verkäufern kaufen nur drei Großkunden ein. Welche Seite hat wenige Teilnehmer?",
        "choices": [
          "Nachfrageseite",
          "Angebotsseite",
          "Beide Seiten"
        ],
        "hint": "Auf welcher Marktseite gibt es nur wenige Beteiligte?",
        "explain": "Für die Nachfrageseite zählen die Käufer, nicht die Verkäufer."
      }
    ]
  },
  "k10-bgwp/gruendung": {
    "cases": {
      "Geschäftsidee": "„Wir reparieren Firmenlaptops direkt beim Kunden.“ Was ist der Kern dieses Vorhabens?",
      "Businessplan": "Die Bank möchte ein Dokument mit Marktanalyse, Finanzierung und Umsatzplanung.",
      "Liquidität": "Ein profitabler Betrieb kann heute seine Rechnungen nicht bezahlen. Was fehlt kurzfristig?",
      "Fixkosten": "Die Werkstattmiete bleibt auch ohne Aufträge gleich. Welche Kostenart ist das?",
      "Variable Kosten": "Für jedes reparierte Gerät wird genau ein weiterer Akku benötigt. Welche Kostenart steigt mit der Menge?"
    },
    "extra": {
      "Variable Kosten": [
        "Kosten, die sich mit der Leistungsmenge ändern.",
        "هزینه‌های وابسته به میزان تولید یا خدمات"
      ]
    },
    "tasks": [
      {
        "prompt": "600 € Monatsmiete und 12 € Material je Reparatur. Wie hoch sind diese Gesamtkosten für 20 Reparaturen?",
        "choices": [
          "840 €",
          "612 €",
          "240 €",
          "12 240 €"
        ],
        "hint": "Unterscheide die monatliche Grundlast von den Kosten je Stück.",
        "explain": "Die Miete fällt einmal an. Dazu kommen 20 × 12 € Material."
      }
    ]
  },
  "k10-bgwp/rechtsformen": {
    "cases": {
      "Einzelunternehmen": "Eine Person führt ohne eigene Kapitalgesellschaft einen Laden auf eigene Rechnung. Welche Form passt?",
      "GmbH": "Die Gründer wollen eine Kapitalgesellschaft mit Stammkapital und Geschäftsanteilen. Welche Rechtsform passt?",
      "Stammkapital": "Wie heißt der im Gesellschaftsvertrag festgelegte Kapitalbetrag einer GmbH?",
      "Kommanditist": "Welche Rolle hat in der KG der beschränkt haftende Gesellschafter?",
      "Gesellschaftsvertrag": "In welchem Dokument vereinbaren die Gründer einer GmbH den Gesellschaftszweck und die Geschäftsanteile?"
    },
    "extra": {
      "Gesellschaftsvertrag": [
        "Vereinbarung der Gesellschafter über Grundlagen ihrer Gesellschaft.",
        "توافق شرکا دربارهٔ چارچوب شرکت"
      ]
    },
    "tasks": [
      {
        "prompt": "Zwei Personen wollen gemeinsam Gesellschafter sein. Welche Form scheidet allein wegen dieser Vorgabe aus?",
        "choices": [
          "Einzelunternehmen",
          "GmbH",
          "GbR"
        ],
        "hint": "Achte auf die Zahl der möglichen Inhaber.",
        "explain": "Ein Einzelunternehmen hat genau einen Inhaber. Mitarbeitende sind keine Mitinhaber."
      }
    ]
  },
  "k10-bgwp/vollmacht": {
    "cases": {
      "Vollmacht": "Wie heißt der Oberbegriff für die erteilte Vertretungsmacht?",
      "Prokura": "Eine besonders weitreichende handelsrechtliche Befugnis wird ausdrücklich erteilt und zur Eintragung angemeldet.",
      "Handlungsvollmacht": "Die Mitarbeiterin darf im üblichen Rahmen Waren für den Betrieb einkaufen, besitzt aber keine Prokura. Welche handelsrechtliche Befugnis passt?",
      "Handelsregister": "Wo kann ein Geschäftspartner die eingetragene Prokura nachsehen?",
      "Vollmachtgeber": "Wie heißt die Person, die einem anderen die Vertretungsbefugnis erteilt?"
    },
    "extra": {
      "Vollmachtgeber": [
        "Person, die eine andere zur Vertretung ermächtigt.",
        "شخصی که به دیگری اختیار نمایندگی می‌دهد"
      ]
    },
    "tasks": [
      {
        "prompt": "Ein Mitarbeiter darf nur Büromaterial bestellen. Ein Kauf eines Firmenwagens ist geplant. Was sollte er zuerst tun?",
        "choices": [
          "Eine passende Freigabe und Vertretungsbefugnis klären",
          "Die Bestellgrenze als unbegrenzt behandeln",
          "Nur die Rechnung an die Buchhaltung weiterleiten"
        ],
        "hint": "Vergleiche Gegenstand und Umfang des erteilten Auftrags.",
        "explain": "Eine Berechtigung für eine bestimmte Warenart umfasst nicht automatisch andere Geschäfte."
      }
    ]
  },
  "k10-fuit/geraete": {
    "cases": {
      "Switch": "Zwölf kabelgebundene PCs im gleichen LAN benötigen einen zentralen Verteiler für Ethernet-Frames.",
      "Router": "Zwei unterschiedliche IP-Netze sollen über ein Gerät Pakete austauschen.",
      "Access Point": "Tablets sollen per Funk Zugang zum vorhandenen kabelgebundenen LAN bekommen.",
      "Serverdienst": "Ein Prozess auf einem Rechner beantwortet rund um die Uhr Dateianfragen. Wie heißt diese angebotene Funktion allgemein?",
      "DHCP": "Welches Protokoll liefert einem neuen PC automatisch IP-Adresse, Maske und Gateway?"
    },
    "tasks": [
      {
        "prompt": "Der Router fällt aus. Zwei PCs sind weiterhin mit demselben Switch und VLAN verbunden und haben passende feste IPs. Was bleibt normalerweise möglich?",
        "choices": [
          "Direkter Datenaustausch im eigenen Subnetz",
          "Zugriff über den ausgefallenen Router ins Internet",
          "Automatischer Wechsel in ein anderes VLAN"
        ],
        "hint": "Für welchen Weg braucht ein Host sein Standardgateway?",
        "explain": "Für ein Ziel im eigenen Subnetz senden die PCs direkt über den Switch."
      }
    ]
  },
  "k10-fuit/netzarten": {
    "cases": {
      "PAN": "Ein Smartphone kommuniziert über Bluetooth mit der eigenen Uhr. Welche Reichweite ist gemeint?",
      "LAN": "Mehrere PCs stehen im selben Raum und sind per Ethernet verbunden. Welche räumliche Netzklasse passt?",
      "WLAN": "Das lokale Schulnetz ist über Funk erreichbar. Welche Bezeichnung nennt ausdrücklich die Übertragungsart?",
      "WAN": "Eine Firma verbindet Büros in Hamburg und Madrid. Welche Netzklasse passt?",
      "Campusnetz": "Eine Universität verbindet ihre benachbarten Fakultätsgebäude auf demselben Gelände. Welche Bezeichnung ist am genauesten?"
    },
    "tasks": [
      {
        "prompt": "Ein Büro verbindet Funkgeräte und kabelgebundene PCs im selben Subnetz. Welche Aussage passt?",
        "choices": [
          "Ein LAN kann auch drahtlose Zugänge haben.",
          "Jedes WLAN ist automatisch ein WAN.",
          "Ein LAN braucht immer Internet."
        ],
        "hint": "Achte beim Begriff LAN auf die räumliche Ausdehnung und beim WLAN auf das Übertragungsmedium.",
        "explain": "LAN beschreibt den lokalen Bereich. WLAN bezeichnet die Funkanbindung."
      }
    ]
  },
  "k10-fuit/dienste": {
    "cases": {
      "Client": "Welche Rolle hat der Browser, wenn er eine Datei beim Webserver anfordert?",
      "Peer-to-Peer": "Zwei PCs teilen Ordner direkt und können wechselseitig Dienste anbieten. Welche Architektur ist das?",
      "Verzeichnisdienst": "Eine zentrale Stelle verwaltet Benutzer, Gruppen und Computerkonten. Welche Dienstklasse ist gemeint?",
      "DNS": "Ein Name soll in die IP-Adresse des Schulservers übersetzt werden. Welcher Dienst hilft?",
      "Dateiserver": "Auf welchem Servertyp liegt die gemeinsame Ordnerfreigabe der Klasse?"
    },
    "tasks": [
      {
        "prompt": "Ein PC lädt eine Datei vom Server und stellt selbst einen Drucker bereit. Welche Rollen hat der PC?",
        "choices": [
          "Client und Server für verschiedene Dienste",
          "Nur Client",
          "Nur Server"
        ],
        "hint": "Bestimme für jeden der beiden Dienste getrennt, wer ihn anbietet.",
        "explain": "Die Rolle hängt vom jeweiligen Dienst ab. Der PC fordert eine Datei an und bietet Druck an."
      }
    ]
  },
  "k10-fuit/netzplan": {
    "cases": {
      "BAN": "Mehrere am Körper getragene Sensoren senden Daten an eine Einheit am Gürtel.",
      "CAN": "Welche Abkürzung bezeichnet im Hochschulkontext ein Campus Area Network?",
      "MAN": "Die Stadt vernetzt ihre Ämter über das gesamte Stadtgebiet.",
      "GAN": "Ein Verbund reicht über mehrere Kontinente. Welche Bezeichnung betont die weltweite Reichweite?",
      "SAN": "Server greifen über ein eigenes Netz auf zentrale Speicherblöcke zu.",
      "Intranet": "Ein Portal ist nur für Beschäftigte der Firma zugänglich.",
      "Extranet": "Der Betrieb öffnet einen begrenzten Portalbereich für Lieferanten.",
      "ISP": "Wer stellt dem Betrieb den vertraglich gebuchten Internetzugang bereit?"
    },
    "tasks": [
      {
        "prompt": "Ein externes Partnerportal funktioniert nur in einem freigegebenen Bereich. Welche Eigenschaft entscheidet über die Bezeichnung Extranet?",
        "choices": [
          "Die gezielt erteilten Zugriffsrechte für Partner",
          "Die Anzahl der angeschlossenen Standorte",
          "Die Nutzung eines öffentlichen DNS-Namens"
        ],
        "hint": "Wer gehört zum vorgesehenen Nutzerkreis des Portals?",
        "explain": "Die Reichweite eines Netzes und der berechtigte Personenkreis sind unterschiedliche Kriterien."
      }
    ]
  },
  "k10-fuit/topologien": {
    "cases": {
      "Sterntopologie": "Jeder Arbeitsplatz hat eine eigene Leitung zu genau einem zentralen Verteiler.",
      "Baumtopologie": "Ein Hauptverteiler verbindet mehrere Etagenverteiler mit je eigenen Sternen.",
      "Bustopologie": "Alle Stationen hängen an einem gemeinsamen durchgehenden Hauptkabel.",
      "Ringtopologie": "Jede Station verbindet zwei Nachbarn zu einem geschlossenen Kreis.",
      "Vollvermaschung": "Jeder der fünf Standorte besitzt eine eigene Direktverbindung zu jedem anderen."
    },
    "tasks": [
      {
        "prompt": "Vier Standorte werden vollständig vermascht. Wie viele direkte bidirektionale Verbindungen sind erforderlich?",
        "choices": [
          "6",
          "4",
          "8",
          "12"
        ],
        "hint": "Zähle alle Paare von Standorten. Jede Leitung verbindet zwei Endpunkte.",
        "explain": "Jeder Standort braucht drei Verbindungen. Dabei zählt man jedes Paar zweimal. 4 × 3 ÷ 2 = 6."
      }
    ]
  },
  "k10-fuit/osi": {
    "cases": {
      "Application": "Welche OSI-Schicht beschreibt die Regeln einer HTTP-Anfrage im Browser?",
      "Transport": "Welche Schicht ordnet TCP-Daten anhand der Portnummer einer Verbindung zu?",
      "Network": "Auf welcher Schicht wird das IP-Ziel für die Weiterleitung ausgewertet?",
      "Data Link": "In welcher Schicht wird ein Ethernet-Rahmen anhand seiner Ziel-MAC weitergeleitet?",
      "Physical": "Welche Schicht beschreibt die Lichtimpulse im Glasfaserkabel?",
      "Presentation": "Auf welcher OSI-Schicht ordnest du die gemeinsame Zeichencodierung ein?",
      "Session": "Welche Schicht koordiniert im Modell den Dialog und seine Wiederaufnahmepunkte?"
    },
    "tasks": [
      {
        "prompt": "In welcher Reihenfolge wird beim Senden eine HTTP-Nachricht über TCP, IPv4 und Ethernet verpackt?",
        "choices": [
          "HTTP → TCP → IPv4 → Ethernet",
          "Ethernet → IPv4 → TCP → HTTP",
          "HTTP → Ethernet → TCP → IPv4"
        ],
        "hint": "Folge den Daten vom Programm bis zum Übertragungsmedium.",
        "explain": "Die Anwendungsdaten werden TCP-Nutzlast, dann folgen IP-Paket und Ethernet-Rahmen."
      },
      {
        "prompt": "Warum braucht die Übertragung einer Webseite sowohl Portnummern als auch IP-Adressen?",
        "choices": [
          "IP adressiert das Zielsystem, der Port hilft bei der Dienstzuordnung.",
          "Der Port ersetzt die IP zwischen Routern.",
          "Beide Zahlen identifizieren nur das Kabel."
        ],
        "hint": "Unterscheide den Dienst auf dem Zielgerät vom Empfänger im nächsten lokalen Netz.",
        "explain": "Vermittlung und Transport erfüllen unterschiedliche Aufgaben und ergänzen einander."
      }
    ]
  },
  "k10-fuit/schichten": {
    "cases": {
      "Protokoll": "Sender und Empfänger vereinbaren das Format und die Reihenfolge ihrer Nachrichten. Wie heißt so ein Regelwerk?",
      "Kapselung": "Beim Versand fügt jede Ebene eigene Steuerinformationen hinzu. Wie heißt dieser Vorgang?",
      "TCP-Segment": "Welche Einheit liegt direkt nach dem Hinzufügen des TCP-Headers vor?",
      "IP-Paket": "Welche Einheit enthält die IP-Adressen und wird zwischen Netzen weitergeleitet?",
      "Frame": "Welche vollständige Ethernet-Einheit umfasst Ziel-MAC, Nutzlast und Prüffeld?",
      "FCS": "Welches Feld prüft der Ethernet-Empfänger auf Übertragungsfehler?"
    },
    "tasks": [
      {
        "prompt": "Ein Router leitet ein IPv4-Paket ohne NAT in ein anderes Ethernet-Netz weiter. Was wird für den nächsten Abschnitt neu aufgebaut?",
        "choices": [
          "Der Ethernet-Rahmen",
          "Die ursprüngliche HTTP-Anfrage",
          "Der Dateiinhalt"
        ],
        "hint": "Unterscheide das Ende des gesamten Wegs vom nächsten lokalen Empfänger.",
        "explain": "Die lokale Übertragung endet am Router. Er verpackt das Paket für den nächsten Link erneut."
      }
    ]
  },
  "k10-fuit/zuordnung": {
    "cases": {
      "ASCII": "Der Zeichencode 65 steht im klassischen 7-Bit-Zeichensatz für A. Welcher Code ist gemeint?",
      "EBCDIC": "Ein älteres IBM-Großrechnersystem verwendet für A den Code C1 hex. Welcher Zeichensatz passt?",
      "ASN.1": "Ein Standard soll die abstrakte Struktur von Daten unabhängig von ihrer konkreten Codierung beschreiben.",
      "NetBIOS": "Eine ältere Windows-Anwendung verwendet Namens- und Sitzungsdienste der Network Basic Input/Output System-Schnittstelle.",
      "ICMP": "Welches Protokoll liefert beim IPv4-Ping die Echo-Nachrichten?",
      "RIP": "Welches Distanzvektor-Routingprotokoll bewertet in dieser Auswahl Wege anhand der Hop-Anzahl?"
    },
    "tasks": [
      {
        "prompt": "Was haben ASCII und EBCDIC gemeinsam?",
        "choices": [
          "Beide legen Zahlencodes für Zeichen fest.",
          "Beide wählen den nächsten Router.",
          "Beide prüfen Ethernet-Rahmen."
        ],
        "hint": "Überlege, wozu eine Zuordnungstabelle zwischen Bitmustern und Zeichen dient.",
        "explain": "Dieselben Zeichen können in verschiedenen Zeichensätzen unterschiedliche Zahlenwerte haben."
      }
    ]
  },
  "k10-fuit/nic": {
    "cases": {
      "NIC": "Welche Hardwarekomponente ergänzt den PC um eine weitere Netzwerkschnittstelle?",
      "RJ45": "Wie heißt der übliche achtpolige Ethernet-Stecker im Sprachgebrauch?",
      "PXE": "Ein Rechner ohne lokales Startmedium soll sein Installationsabbild aus dem LAN beziehen.",
      "Magic Packet": "Wie heißt die spezielle Nachricht, die einen passend konfigurierten Rechner aufwecken kann?",
      "Wake-on-LAN": "Welche Funktion musst du für das Aufwecken eines ausgeschalteten Rechners über das Netz unterstützen?",
      "ipconfig /all": "Welcher Windows-Befehl zeigt die physische Adresse und DHCP-Details aller Adapter?"
    },
    "tasks": [
      {
        "prompt": "Ein PC soll über Nacht aus der Ferne aufgeweckt und anschließend über das Netz installiert werden. Welche Reihenfolge passt?",
        "choices": [
          "Wake-on-LAN, dann PXE",
          "PXE, dann Wake-on-LAN",
          "Nur ipconfig /all"
        ],
        "hint": "Unterscheide das Einschalten von der anschließenden Wahl der Startquelle.",
        "explain": "Zuerst muss die Hardware aufwachen. Danach kann die Startumgebung das Abbild anfordern."
      },
      {
        "prompt": "Das Betriebssystem läuft schon. Welche Windows-Ausgabe hilft, zwischen WLAN- und Ethernetadapter zu unterscheiden?",
        "choices": [
          "Adapterbezeichnung und physische Adresse in ipconfig /all",
          "Nur der aktuelle Computername",
          "Die Buildnummer des Betriebssystems"
        ],
        "hint": "Welche Ausgabe trennt die Daten nach den einzelnen Netzwerkschnittstellen?",
        "explain": "Die Ausgabe ist nach Adaptern getrennt und enthält je Schnittstelle eigene Angaben."
      }
    ]
  },
  "k10-fuit/mac": {
    "cases": {
      "MAC-Adresse": "Welche lokale Hardwarekennung steht als Quelle in einem Ethernet-Rahmen?",
      "OUI": "Welcher von der IEEE vergebene Organisationspräfix kann auf einen Hersteller hinweisen?",
      "I/G-Bit": "Welches Bit im ersten Oktett unterscheidet Einzel- von Gruppenadressen?",
      "U/L-Bit": "Welches Bit markiert die lokale statt der universellen Verwaltung der Adresse?",
      "Multicast": "Eine Videokonferenz sendet an eine ausgewählte Empfängergruppe. Wie heißt diese Zustellart?"
    },
    "tasks": [
      {
        "prompt": "Eine Ethernet-MAC-Adresse hat sechs Oktette. Wie viele Bits sind das?",
        "choices": [
          "48",
          "24",
          "32",
          "64"
        ],
        "hint": "Ein Oktett besteht aus acht Bits.",
        "explain": "Jedes Oktett zählt acht Bits. Sechs mal acht ergibt 48."
      }
    ]
  },
  "k10-fuit/duplex": {
    "cases": {
      "Halbduplex": "Zwei Teilnehmer müssen abwechselnd senden und empfangen.",
      "Vollduplex": "Beide Seiten können zur selben Zeit senden und empfangen.",
      "Autonegotiation": "Beide Linkpartner einigen sich beim Anschluss automatisch auf gemeinsame Fähigkeiten.",
      "MTU": "Welcher Grenzwert bestimmt die maximale Größe eines IP-Pakets für die Übertragung ohne Fragmentierung auf diesem Ethernet-Link?",
      "Jumbo-Frame": "Wie nennt man einen Ethernet-Rahmen mit 9000 Byte Nutzlast?"
    },
    "tasks": [
      {
        "prompt": "Ein Ethernet-Link schafft 1 Gbit/s im Vollduplex. Wie viel kann bei gleichzeitiger Übertragung theoretisch je Richtung fließen?",
        "choices": [
          "1 Gbit/s",
          "500 Mbit/s",
          "2 Gbit/s"
        ],
        "hint": "Betrachte beide Übertragungsrichtungen einzeln.",
        "explain": "Beide Richtungen können gleichzeitig je 1 Gbit/s erreichen. 2 Gbit/s ist die Summe."
      },
      {
        "prompt": "Ein 1600 Byte großes IPv4-Paket mit gesetztem DF-Bit trifft auf eine ausgehende MTU von 1500 Byte. Was kann der Router ohne weitere Kapselung tun?",
        "choices": [
          "Das zu große Paket verwerfen und den Absender über die Grenze informieren",
          "Das Paket trotz DF in zwei Teile zerlegen",
          "Die letzten 100 Byte abschneiden"
        ],
        "hint": "Vergleiche die Paketgröße mit der MTU und beachte, was das DF-Bit untersagt.",
        "explain": "Die MTU ist überschritten und DF untersagt die Fragmentierung. Eine ICMP-Rückmeldung kann den Absender informieren."
      }
    ]
  },
  "k10-fuit/kopplung": {
    "cases": {
      "Repeater": "Ein Gerät mit zwei Anschlüssen regeneriert nur die Übertragungssignale.",
      "Hub": "Ein Verteiler wiederholt die empfangenen Bits an alle anderen Ports und lernt keine Adressen.",
      "Bridge": "Welches klassische Zweiportgerät trennt Segmente anhand von MAC-Adressen?",
      "MAC-Tabelle": "Wo wird im Switch gespeichert, dass der Drucker über Port 7 erreichbar ist?",
      "Switch": "Welche übliche Mehrportbrücke verbindet 24 PC-Arbeitsplätze?"
    },
    "extra": {
      "Switch": [
        "Mehrportbrücke, die Rahmen anhand gelernter Adressen weiterleitet.",
        "پل چندپورتی برای هدایت فریم طبق آدرس آموخته‌شده"
      ]
    },
    "tasks": [
      {
        "prompt": "Ein Hub mit acht belegten Ports empfängt an Port 3 ein Signal. Wie viele andere Ports erhalten die Wiederholung?",
        "choices": [
          "7",
          "1",
          "3",
          "8"
        ],
        "hint": "Der Eingangsport wird bei der Verteilung ausgelassen.",
        "explain": "Der Hub gibt das Signal an alle anderen Ports weiter. Der Eingangsport zählt nicht mit."
      }
    ]
  },
  "k10-fuit/switching": {
    "cases": {
      "SAT": "Welche Tabelle lernt die Quelladressen der eingehenden Ethernet-Rahmen?",
      "Flooding": "Die Ziel-MAC ist unbekannt. Wie heißt das Weitergeben über alle zulässigen anderen Ports im VLAN?",
      "Aging": "Ein lange nicht mehr gesehener dynamischer Eintrag verschwindet. Wie heißt dieser Vorgang?",
      "Unicast": "Welche Adressierungsart hat ein Frame mit genau einem einzelnen Empfänger?",
      "Broadcast": "Wie heißt die Adressierungsart mit dem Ziel FF:FF:FF:FF:FF:FF?"
    },
    "extra": {
      "Broadcast": [
        "Sendung an alle Teilnehmer der lokalen Broadcastdomäne.",
        "ارسال به همهٔ اعضای محدودهٔ پخش محلی"
      ]
    },
    "tasks": [
      {
        "prompt": "Eine bekannte Ziel-MAC liegt an demselben Port, an dem der Rahmen ankommt. Was macht eine normale lernende Bridge?",
        "choices": [
          "Sie filtert den Rahmen.",
          "Sie sendet ihn an alle anderen Ports.",
          "Sie sendet ihn an den Router."
        ],
        "hint": "Überlege, ob ein erneutes Senden in dasselbe Segment einen Empfänger zusätzlich erreicht.",
        "explain": "Sender und Ziel sind bereits auf derselben Seite. Eine Weiterleitung ist unnötig."
      }
    ]
  },
  "k10-fuit/schleifen": {
    "cases": {
      "Cut-Through": "Ein Switch beginnt schon nach dem Lesen der Zieladresse mit der Weiterleitung.",
      "Store-and-Forward": "Der Switch wartet auf den ganzen Rahmen und prüft vor der Weiterleitung die FCS.",
      "STP": "Ein Protokoll sperrt einen redundanten Pfad, damit keine aktive Schleife entsteht.",
      "EtherChannel": "Zwei parallele Leitungen werden zu einem logischen Kanal gebündelt. Wie heißt das bei Cisco?",
      "Auto-MDI-X": "Der Port erkennt die benötigte Zuordnung von Sende- und Empfangsadern selbst.",
      "Jitter": "Sprachpakete kommen mit stark schwankenden Verzögerungen an. Wie heißt diese Schwankung?"
    },
    "tasks": [
      {
        "prompt": "Ein Switch soll fehlerhafte Rahmen anhand der FCS verwerfen, bevor irgendein Teil weitergeht. Welche Betriebsart passt?",
        "choices": [
          "Store-and-Forward",
          "Cut-Through ab Ziel-MAC",
          "Weitergabe wie ein Hub"
        ],
        "hint": "Wann liegt auch der letzte Teil des Frames zur Prüfung vor?",
        "explain": "Das Prüffeld steht am Ende. Erst nach Empfang des ganzen Rahmens kann es ausgewertet werden."
      }
    ]
  },
  "k10-fuit/schutz": {
    "cases": {
      "ARP": "Welches Protokoll fragt im LAN nach der MAC-Adresse zu einer IPv4-Adresse?",
      "Port Security": "Ein Geräteport soll nur eine begrenzte Anzahl gelernter MAC-Adressen akzeptieren.",
      "802.1X": "Welcher Standard verlangt vor dem regulären Netzzugang eine portbasierte Authentifizierung?",
      "MAC-Tabelle": "Wo ordnet der Switch dem Drucker einen bestimmten Ausgangsport zu?",
      "Gast-VLAN": "Besucher erhalten einen eigenen logischen Netzbereich. Welche Bezeichnung passt?"
    },
    "extra": {
      "MAC-Tabelle": [
        "Ordnet im Switch MAC-Adressen den Ports und VLANs zu.",
        "نگاشت آدرس‌های مک به پورت و VLAN در سوئیچ"
      ],
      "Gast-VLAN": [
        "Getrennter logischer Netzbereich für Besucher.",
        "شبکهٔ منطقی جدا برای مهمانان"
      ]
    },
    "tasks": [
      {
        "prompt": "Am Arbeitsplatz wird ein identitätsbasierter Netzzugang verlangt. Weshalb reicht ein reines MAC-Limit nicht?",
        "choices": [
          "Es begrenzt Adressen, prüft aber keine Benutzeridentität.",
          "Es vergibt immer öffentliche Adressen.",
          "Es verschlüsselt bereits alle Nutzdaten."
        ],
        "hint": "Unterscheide die Identität eines Nutzers von der Hardwareadresse eines Geräts.",
        "explain": "Adressanzahl und Authentifizierung sind verschiedene Aufgaben. Für die Anmeldung kommt etwa 802.1X infrage."
      }
    ]
  },
  "k10-fuit/router": {
    "cases": {
      "Routingtabelle": "Wo vergleicht der Router die Ziel-IP mit den vorhandenen Präfixen?",
      "Next Hop": "Wie heißt der unmittelbar folgende Router auf einem ausgewählten Weg?",
      "Standardgateway": "Was trägt der PC als gewöhnlichen Weg für unbekannte externe Ziele ein?",
      "Longest Prefix Match": "Nach welchem Prinzip gewinnt eine passende /24-Route gegen eine ebenfalls passende /16-Route?",
      "TTL": "Welches IPv4-Feld wird beim Weiterleiten um eins reduziert?"
    },
    "tasks": [
      {
        "prompt": "Ein IPv4-Paket startet mit TTL 64 und durchläuft drei gewöhnliche Router. Welcher Wert bleibt?",
        "choices": [
          "61",
          "63",
          "64",
          "60"
        ],
        "hint": "Jeder weiterleitende Router verändert den Zähler um eine Einheit.",
        "explain": "Jede Weiterleitung reduziert die TTL hier um eins. Switches auf Layer 2 zählen nicht."
      },
      {
        "prompt": "Für 10.1.4.20 sind 10.1.4.0/24 und 10.1.4.16/28 aktiv. Welchen Eintrag verwendet der Router?",
        "choices": [
          "10.1.4.16/28",
          "10.1.4.0/24",
          "Keinen der beiden"
        ],
        "hint": "Prüfe bei beiden Einträgen, ob das Ziel hineinpasst. Vergleiche die Präfixlängen.",
        "explain": "Der zweite Block umfasst .16 bis .31 und hat mehr übereinstimmende Präfixbits."
      }
    ]
  },
  "k10-fuit/domaenen": {
    "cases": {
      "Kollisionsdomäne": "Was teilen sich alle Stationen an einem alten Halbduplex-Hub hinsichtlich möglicher Zusammenstöße?",
      "Broadcastdomäne": "Welcher Begriff bezeichnet die Reichweite eines einzelnen lokalen Rundrufs?",
      "VLAN": "Mit welcher Technik trennst du zwei logische Layer-2-Netze auf demselben Switch?",
      "Uplink": "Wie heißt die Verbindung vom Etagen-Switch zum zentralen Verteiler?",
      "Router": "Welches Gerät leitet zwischen den Netzen weiter und begrenzt dabei lokale Ethernet-Rundrufe?"
    },
    "extra": {
      "Router": [
        "Verbindet unterschiedliche IP-Netze und begrenzt lokale Broadcasts.",
        "اتصال شبکه‌های IP و محدودکردن پخش محلی"
      ]
    },
    "tasks": [
      {
        "prompt": "Zwei VLANs liegen auf drei über Trunks verbundenen Switches. Wie viele getrennte Broadcastdomänen bilden diese VLANs insgesamt?",
        "choices": [
          "2",
          "1",
          "3",
          "6"
        ],
        "hint": "Zähle die logischen Broadcastbereiche über die Switchgrenzen hinweg.",
        "explain": "Jedes VLAN bleibt über die Switches hinweg ein eigener Broadcastbereich."
      }
    ]
  },
  "k10-fuit/pt": {
    "cases": {
      "Packet Tracer": "Mit welchem Programm öffnest du die .pkt-Labordatei?",
      "G0/0": "Du sollst GigabitEthernet 0/0 im Netzplan abkürzen.",
      "Direkt verbundene Route": "Ein eingeschaltetes Routerinterface erhält IP und Maske. Welche Route zu diesem Netz erscheint mit C?",
      "Port Status": "Welcher Schalter im Config-Fenster muss für den verwendeten Port auf On stehen?",
      "Straight-Through": "Ein Kabel hat an beiden Enden die Belegung T568B. Wie heißt dieser Kabeltyp?"
    },
    "extra": {
      "Straight-Through": [
        "Kupferkabel mit gleicher Kontaktbelegung an beiden Enden.",
        "کابل مسی با آرایش یکسان پین‌ها در دو سر"
      ]
    },
    "tasks": [
      {
        "prompt": "Ein PC hat 192.168.10.8/24. Welches Gateway liegt in seinem lokalen Netz?",
        "choices": [
          "192.168.10.1",
          "192.168.11.1",
          "192.168.10.255"
        ],
        "hint": "Wende die Maske des PCs auf seine Adresse und die möglichen Gateways an.",
        "explain": "Die ersten drei Oktette stimmen überein. .255 ist hier die Broadcastadresse."
      }
    ]
  },
  "k10-fuit/simulation": {
    "cases": {
      "ICMP Echo Request": "Welche ICMP-Nachricht eröffnet den Ping-Test?",
      "Echo Reply": "Welche ICMP-Nachricht schickt das erreichbare Ziel beim erfolgreichen Ping zurück?",
      "PDU": "Wie heißt die Dateneinheit, die du mit „Add Simple …“ im Labor verschickst?",
      "ARP": "Der erste IPv4-Ping wartet auf die Ermittlung der lokalen Ziel-MAC. Welches Protokoll siehst du zuerst?",
      "Simulation": "In welche Betriebsart wechselst du für die Einzelschritte mit Capture/Forward?"
    },
    "extra": {
      "ARP": [
        "Ermittelt im lokalen IPv4-Netz die zugehörige MAC-Adresse.",
        "یافتن آدرس مک متناظر در شبکهٔ محلی IPv4"
      ],
      "Simulation": [
        "Betriebsart zum schrittweisen Verfolgen von Nachrichten.",
        "حالت مشاهدهٔ گام‌به‌گام پیام‌ها"
      ]
    },
    "tasks": [
      {
        "prompt": "Die Simulation zeigt vor dem ersten Ping eine ARP-Anfrage. Warum fehlt sie beim zweiten Ping kurz danach?",
        "choices": [
          "Die Zuordnung steht noch im ARP-Cache.",
          "ICMP überträgt nun ohne Ethernet.",
          "DNS speichert seitdem die lokale MAC-Adresse."
        ],
        "hint": "Welche Information hat der PC kurz zuvor bereits ermittelt?",
        "explain": "Ein noch gültiger Cacheeintrag erspart die erneute Auflösung der lokalen Zieladresse."
      }
    ]
  },
  "k10-fuit/verkabelung": {
    "cases": {
      "Primärverkabelung": "Die Leitung verbindet zwei Gebäude des Firmengeländes.",
      "Sekundärverkabelung": "Eine Steigleitung führt vom Gebäudeverteiler zum Etagenverteiler.",
      "Tertiärverkabelung": "Die feste Leitung reicht vom Etagenverteiler bis zur Bürodose.",
      "Dämpfung": "Das Signal ist am Ende einer langen Leitung schwächer. Wie heißt dieser Verlust?",
      "Patchpanel": "An welchem Bauteil im Schrank enden die festen Leitungen aus den Büros?"
    },
    "extra": {
      "Patchpanel": [
        "Zentraler Abschluss fester Leitungen im Schrank.",
        "محل پایان کابل‌های ثابت در رک"
      ]
    },
    "tasks": [
      {
        "prompt": "In einem Gebäude werden die Etagen zentral per Glasfaser verbunden. Was bestimmt die Verkabelungsebene?",
        "choices": [
          "Die verbundenen Verteiler",
          "Allein der Kabeltyp",
          "Allein die Datenrate"
        ],
        "hint": "Achte auf die räumlichen Grenzen von Gelände, Gebäude und Etage.",
        "explain": "Vom Gebäude- zum Etagenverteiler führt die Sekundärverkabelung unabhängig von der Übertragungsrate."
      }
    ]
  },
  "k10-fuit/rj45": {
    "cases": {
      "Patchkabel": "Der Anschluss zwischen PC und Wanddose soll sich leicht austauschen lassen.",
      "Verlegekabel": "Welche Leitung verläuft fest im Installationskanal zwischen Dose und Schrank?",
      "Patchpanel": "Am Verteiler sollen 24 feste Anschlüsse sauber nummeriert aufgelegt werden. Welches Bauteil bündelt sie?",
      "LSA": "Welche Anschlusstechnik presst einzelne Adern ohne Löten in Schneidkontakte?",
      "Keystone": "Du setzt einen einzelnen austauschbaren Buchseneinsatz in einen passenden Rahmen.",
      "FTTD": "Die Glasfaser reicht direkt bis zum Schreibtisch. Welches Kürzel passt?"
    },
    "tasks": [
      {
        "prompt": "Was gehört zwischen Patchpanel und Switch, wenn die feste Wandverkabelung unverändert bleiben soll?",
        "choices": [
          "Ein austauschbares Patchkabel",
          "Eine weitere fest verlegte Wandstrecke",
          "Eine Verbindung vom Switch zurück zum selben Switch"
        ],
        "hint": "Unterscheide fest verlegte Leitungen von der beweglichen Verbindung im Schrank.",
        "explain": "Am Patchpanel endet die feste Strecke. Ein kurzes flexibles Kabel verbindet sie mit dem gewünschten Port."
      }
    ]
  },
  "k10-fuit/kupfer": {
    "cases": {
      "Twisted Pair": "Bei einem offenen Kabel siehst du jeweils zwei miteinander verdrillte Adern. Wie heißt diese Bauart allgemein?",
      "NEXT": "Der Tester misst das Übersprechen am selben Ende, an dem das Prüfsignal eingespeist wird.",
      "S/FTP": "Welches Kürzel beschreibt ein Gesamtgeflecht und eine Folie um jedes Adernpaar?",
      "U/UTP": "Das Kabel besitzt weder einen Gesamtschirm noch einzeln geschirmte Paare.",
      "Einfügedämpfung": "Der Tester meldet, dass vom eingespeisten Signal am fernen Ende zu wenig ankommt. Welcher Verlust ist gemeint?"
    },
    "extra": {
      "Einfügedämpfung": [
        "Signalverlust auf der Strecke entlang der Leitung.",
        "افت قدرت سیگنال در طول مسیر"
      ]
    },
    "tasks": [
      {
        "prompt": "Warum sollen die Paare an einer Anschlussdose möglichst kurz entdrillt werden?",
        "choices": [
          "Damit die störungsmindernde Wirkung erhalten bleibt",
          "Damit die Leitung eine neue IP erhält",
          "Damit keine Schirmung mehr nötig ist"
        ],
        "hint": "Überlege, welche Wirkung eine gleichmäßige Verdrillung auf Störungen hat.",
        "explain": "Zu weit getrennte Adern begünstigen Störungen und Übersprechen."
      }
    ]
  },
  "k10-fuit/lwl": {
    "cases": {
      "LWL": "Wie lautet der deutsche Oberbegriff für Kabel, die Daten mit Licht übertragen?",
      "Singlemode": "Für eine lange Strecke wird eine Faser mit nur einem geführten Grundmodus gewählt.",
      "Multimode": "Ein kurzer Gebäudelink nutzt OM4. Zu welcher Faserfamilie gehört das Kabel?",
      "Spleiß": "Zwei Glasfasern werden dauerhaft durch Verschmelzen verbunden. Wie heißt die Verbindungsstelle?",
      "LC-Duplex": "Ein Modul hat zwei kleine gekoppelte LC-Anschlüsse zum Senden und Empfangen. Welcher Steckertyp passt?"
    },
    "tasks": [
      {
        "prompt": "Ein Glasfaserlink hat zwei getrennte Fasern und zwei Sende- und Empfangspaare. Wie wird jede Richtung verbunden?",
        "choices": [
          "TX an RX der Gegenseite",
          "TX an TX der Gegenseite",
          "Beide TX an dieselbe Faser ohne weitere Technik"
        ],
        "hint": "Verfolge eine einzelne Faser von der Lichtquelle bis zum Detektor.",
        "explain": "Am anderen Ende muss das gesendete Licht auf einen Empfänger treffen."
      }
    ]
  },
  "k10-fuit/sfp": {
    "cases": {
      "SFP": "Welcher kompakte Modulformfaktor lässt sich in einen dafür vorgesehenen Switch-Schacht stecken?",
      "Transceiver": "Welcher allgemeine Funktionsbegriff fasst Sender und Empfänger eines optischen Moduls zusammen?",
      "1000BASE-SX": "Welcher Gigabit-Standard nutzt hier kurze optische Wellenlängen auf Multimode-Faser?",
      "1000BASE-T": "Du brauchst Gigabit-Ethernet über vier Adernpaare und eine RJ45-Buchse.",
      "Konsolenanschluss": "Am Switch ist noch keine Management-IP eingerichtet. Welcher Anschluss erlaubt die lokale Ersteinrichtung?"
    },
    "tasks": [
      {
        "prompt": "Zwei Module haben dieselbe Bauform. Was musst du zusätzlich vergleichen?",
        "choices": [
          "Standard, Medium, Wellenlänge und Reichweite",
          "Nur die Gehäusefarbe",
          "Nur den Hersteller des Racks"
        ],
        "hint": "Eine passende Mechanik allein sagt noch nichts über die optischen Signale aus.",
        "explain": "Die Bauform allein sagt nichts über die passende optische oder elektrische Übertragung aus."
      }
    ]
  },
  "k10-fuit/poe": {
    "cases": {
      "PoE": "Ein Deckengerät erhält Daten und Strom über dieselbe Ethernet-Leitung. Wie heißt das Verfahren?",
      "PSE": "Welche Rolle übernimmt der Switch, der ein IP-Telefon mit Strom versorgt?",
      "PD": "Welche Rolle hat die Kamera, die elektrische Leistung vom Switch bezieht?",
      "Injektor": "Ein älterer Switch liefert nur Daten. Welches zusätzliche Gerät kann Strom in das Kabel einspeisen?",
      "Leistungsbudget": "Jeder Port wäre einzeln ausreichend, alle Kameras zusammen brauchen aber zu viel Strom. Welchen Gesamtwert prüfst du?"
    },
    "extra": {
      "Leistungsbudget": [
        "Gesamtleistung, die dem Switch für alle versorgten Ports zur Verfügung steht.",
        "توان کلی قابل‌توزیع میان پورت‌ها"
      ]
    },
    "tasks": [
      {
        "prompt": "Ein Switch stellt 90 W bereit. Jedes Gerät benötigt am Switch 15 W. Wie viele sind ohne Reserve maximal möglich, wenn genügend Ports frei sind?",
        "choices": [
          "6",
          "5",
          "7",
          "9"
        ],
        "hint": "Teile das Budget durch die Leistungsaufnahme und prüfe, ob die nächste Einheit noch passt.",
        "explain": "90 W ÷ 15 W = 6. Ein siebtes Gerät würde 105 W erfordern."
      },
      {
        "prompt": "Für vier Geräte werden je 13 W reserviert. Das Budget beträgt 60 W. Kann noch eine Kamera mit 10 W hinzukommen?",
        "choices": [
          "Nein, es fehlen 2 W.",
          "Ja, es bleiben dann 8 W.",
          "Ja, genau 60 W reichen."
        ],
        "hint": "Berechne den Gesamtbedarf, bevor du ihn vom Budget abziehst.",
        "explain": "Viermal 13 W ergibt 52 W. Mit der Kamera wären 62 W nötig."
      }
    ]
  },
  "k10-fuit/planung": {
    "cases": {
      "SV": "Wo laufen die Gebäudeverbindungen eines ganzen Standorts zentral zusammen?",
      "GV": "Welcher Verteiler bündelt die Stockwerke innerhalb eines Gebäudes?",
      "EV": "Welcher Verteiler versorgt die einzelnen Anschlussdosen eines Stockwerks?",
      "Doppeldose": "Für PC und Telefon sollen zwei getrennte Buchsen in einem Wandanschluss bereitstehen.",
      "USV": "Bei einem kurzen Stromausfall soll die Netztechnik weiterlaufen. Welches Gerät überbrückt die Zeit?"
    },
    "tasks": [
      {
        "prompt": "Zwölf Büros erhalten je zwei vollständig belegte Doppeldosen. Wie viele einzeln aufgelegte Anschlüsse brauchst du?",
        "choices": [
          "48",
          "12",
          "24",
          "96"
        ],
        "hint": "Zähle Buchsen, nicht die Gehäuse der Dosen.",
        "explain": "Jedes Büro bekommt vier Anschlüsse. 12 × 2 × 2 = 48."
      }
    ]
  },
  "k10-fuit/ipv4": {
    "cases": {
      "IPv4": "Welches Internetprotokoll verwendet etwa die Adresse 192.0.2.17 mit insgesamt 32 Bits?",
      "Oktett": "Wie heißt eine einzelne Acht-Bit-Gruppe wie die 17 in 192.0.2.17?",
      "Loopback": "Du prüfst mit 127.0.0.1 den eigenen Protokollstapel. Welcher Adresszweck ist das?",
      "RFC 1918": "Welches Dokument beschreibt private Bereiche wie 10.0.0.0/8?",
      "Standardgateway": "Der PC sendet Pakete für externe Ziele an 192.168.1.1. Welche Rolle hat diese Adresse im PC?"
    },
    "extra": {
      "Standardgateway": [
        "Lokaler Router als gewöhnlicher Weg zu anderen Netzen.",
        "روتر محلی برای رسیدن به شبکه‌های دیگر"
      ]
    },
    "tasks": [
      {
        "prompt": "Welche Schreibweise ist eine gültige IPv4-Adresse?",
        "choices": [
          "172.16.0.254",
          "172.16.256.1",
          "172.16.0",
          "172.16.1.1.1"
        ],
        "hint": "Prüfe alle vier Dezimalzahlen auf den zulässigen Wertebereich.",
        "explain": "IPv4 benötigt vier Oktette. Jedes hat einen Wert zwischen 0 und 255."
      }
    ]
  },
  "k10-fuit/maske": {
    "cases": {
      "Präfix": "Wofür steht der Teil /27 hinter einer Adresse?",
      "Subnetzmaske": "Wie heißt die Darstellung 255.255.255.224 in den IPv4-Einstellungen?",
      "Netzadresse": "Welches Ergebnis erhältst du durch bitweises UND von IP und Maske?",
      "Broadcastadresse": "Welche Adresse entsteht bei einem /26, wenn du alle sechs Hostbits auf 1 setzt?",
      "Hostanteil": "Wie heißt der Teil, der sich bei zwei Geräten desselben Subnetzes unterscheidet?"
    },
    "extra": {
      "Hostanteil": [
        "Bits rechts hinter dem Präfix einer Adresse.",
        "بیت‌های سمت راستِ پیشوند آدرس"
      ]
    },
    "tasks": [
      {
        "prompt": "Welches Netz ergibt sich für 192.168.6.150 mit der Maske 255.255.255.192?",
        "choices": [
          "192.168.6.128",
          "192.168.6.64",
          "192.168.6.150",
          "192.168.6.192"
        ],
        "hint": "Ermittle die Schrittweite aus dem ersten unvollständig gesetzten Maskenoktett.",
        "explain": "Die Schrittweite ist 64. 150 liegt im Block von 128 bis 191."
      },
      {
        "prompt": "Welchen Wert hat das letzte Oktett einer /28-Maske?",
        "choices": [
          "240",
          "224",
          "248",
          "252"
        ],
        "hint": "Wie viele Einsen stehen nach den ersten 24 Bits noch in der Maske?",
        "explain": "Vier gesetzte Bits im letzten Oktett ergeben 128 + 64 + 32 + 16 = 240."
      }
    ]
  },
  "k10-fuit/ipv4-uebung": {
    "cases": {
      "Blockgröße": "Ein /23 umfasst 512 Adressen. Welche Größe beschreibt die Zahl 512?",
      "Hostbereich": "Wie heißt im Netz 192.168.4.0/26 das Intervall .1 bis .62?",
      "Schrittweite": "Bei /23 steigen die Netzanfänge im dritten Oktett um 2. Wie heißt dieser Abstand im Oktett?",
      "Netzadresse": "Welche Rolle hat .96 im Block 192.168.7.96/27?",
      "Broadcast": "Welche Rolle hat .127 im Block 192.168.7.96/27?"
    },
    "extra": {
      "Netzadresse": [
        "Unterste Adresse eines gewöhnlichen IPv4-Blocks.",
        "کوچک‌ترین آدرس بلوک معمولی IPv4"
      ],
      "Broadcast": [
        "Oberste Adresse eines gewöhnlichen IPv4-Blocks.",
        "بزرگ‌ترین آدرس بلوک معمولی IPv4"
      ]
    },
    "tasks": [
      {
        "prompt": "Welche ist die letzte nutzbare Hostadresse für 10.1.2.77/27?",
        "choices": [
          "10.1.2.94",
          "10.1.2.95",
          "10.1.2.96",
          "10.1.2.62"
        ],
        "hint": "Ermittle erst den Beginn des nächsten Blocks. Reserviere die Broadcastadresse davor.",
        "explain": "Die Netzgrenzen sind 64 und 96. .95 ist der Broadcast, .94 der letzte Host."
      },
      {
        "prompt": "Sind 10.0.0.62 und 10.0.0.65 bei /26 im selben Subnetz?",
        "choices": [
          "Nein, die Grenze liegt bei .64.",
          "Ja, beide beginnen mit 10.0.0.",
          "Nein, die Grenze liegt bei .128."
        ],
        "hint": "Trage beide Adressen auf einer Linie mit den Blockgrenzen ein.",
        "explain": "/26 hat eine Schrittweite von 64. Die eine Adresse liegt vor, die andere nach der Grenze."
      },
      {
        "prompt": "Wie viele /28-Subnetze passen ohne Überlappung in ein /24?",
        "choices": [
          "16",
          "4",
          "8",
          "32"
        ],
        "hint": "Wie viele zusätzliche Bits können zur Nummerierung der Teilnetze dienen?",
        "explain": "Vier zusätzliche Netzbits erlauben 2 hoch 4 verschiedene Teilnetze."
      }
    ]
  },
  "k10-fuit/ip-praxis": {
    "cases": {
      "nslookup": "Mit welchem Werkzeug fragst du ausdrücklich einen DNS-Server nach einem Namen?",
      "Adresskonflikt": "Zwei PCs haben versehentlich dieselbe statische IPv4-Adresse. Was liegt vor?",
      "Link-Local": "Ein Windows-Client vergibt sich nach erfolgloser DHCP-Suche 169.254.10.8. Welcher Adresstyp ist das?",
      "ping": "Mit welchem Befehl prüfst du per ICMP die Erreichbarkeit von 192.168.1.1?",
      "Standardgateway": "Lokale Ziele sind erreichbar, aber die Angabe für den Weg aus dem Netz fehlt. Was prüfst du am Client?"
    },
    "extra": {
      "ping": [
        "Prüft die Erreichbarkeit mit ICMP-Echo-Nachrichten.",
        "بررسی دسترسی با پیام‌های اکوی ICMP"
      ],
      "Standardgateway": [
        "Routeradresse für Ziele außerhalb des lokalen Subnetzes ohne speziellere Route.",
        "آدرس روتر برای مقصدهای بیرون زیرشبکه بدون مسیر ویژه"
      ]
    },
    "tasks": [
      {
        "prompt": "Ein PC mit automatischer Adressvergabe hat 169.254.8.4 statt der erwarteten 10.0.2.x. Was prüfst du zuerst?",
        "choices": [
          "Erreichbarkeit des DHCP-Dienstes im richtigen VLAN",
          "Die DNS-Suchdomäne",
          "Den Standardport des Webservers"
        ],
        "hint": "Überlege, wann ein Client selbst eine Link-Local-Adresse vergibt.",
        "explain": "Die Link-Local-Adresse deutet auf eine fehlende Zuteilung hin. Prüfe Verbindung, VLAN und DHCP."
      }
    ]
  },
  "k10-fuit/phishing": {
    "cases": {
      "Spear Phishing": "Eine gefälschte Mail nennt deinen aktuellen Projektleiter und genau deinen Auftrag. Welche spezielle Betrugsform ist das?",
      "Social Engineering": "Wie heißt der Oberbegriff für die Manipulation von Menschen durch Vertrauen oder Zeitdruck?",
      "MFA": "Die Anmeldung benötigt ein Kennwort und einen unabhängigen Besitznachweis. Wie heißt das Prinzip?",
      "Zweiter Kanal": "Du prüfst eine ungewöhnliche Mail telefonisch über eine bereits bekannte Nummer. Welches Prinzip nutzt du?",
      "Meldeweg": "Du leitest eine verdächtige Anfrage über das vorgesehene interne Formular an die IT. Was hältst du damit ein?"
    },
    "extra": {
      "Meldeweg": [
        "Vorgesehener Kontakt zur internen Meldung eines Verdachts.",
        "راه مشخص گزارش داخلی مورد مشکوک"
      ]
    },
    "tasks": [
      {
        "prompt": "Eine angebliche Kollegin bittet per E-Mail um eine dringende Freigabe. Was ist ein unabhängiger Prüfweg?",
        "choices": [
          "Rückruf über eine bekannte Nummer im Firmenverzeichnis",
          "Antwort direkt an dieselbe Mailadresse",
          "Anruf der neuen Nummer aus der Mail"
        ],
        "hint": "Woher stammt die Kontaktinformation für die Rückfrage?",
        "explain": "Kontaktangaben in der Nachricht können ebenfalls gefälscht sein."
      },
      {
        "prompt": "Warum ist die korrekte persönliche Anrede kein Beweis für Echtheit?",
        "choices": [
          "Ein Name kann aus öffentlich zugänglichen Angaben stammen.",
          "Nur die IT kennt den Vornamen.",
          "Jede persönliche Anrede ist automatisch signiert."
        ],
        "hint": "Überlege, woher jemand deinen Namen auch ohne persönlichen Kontakt kennen könnte.",
        "explain": "Ein bekanntes Detail schafft Vertrauen, bestätigt aber nicht die Identität des Absenders."
      }
    ]
  },
  "k10-fuit/wlan": {
    "cases": {
      "SSID": "Welche Kennung siehst du als „Schule-Gast“ in der WLAN-Liste?",
      "BSSID": "Zwei Funkzellen tragen denselben Netzwerknamen. Welche Kennung unterscheidet die einzelnen BSS?",
      "Roaming": "Ein Laptop wechselt beim Gang durch das Gebäude zum nächsten Funkzugang im selben WLAN.",
      "WPA3-Personal": "Welche der genannten Sicherheitsvarianten verwendet im persönlichen Modus SAE?",
      "Access Point": "Welches Gerät verbindet die Tablets im Klassenzimmer per Funk mit dem LAN?"
    },
    "extra": {
      "Access Point": [
        "Verbindet drahtlose Endgeräte mit dem lokalen Netz.",
        "اتصال دستگاه‌های بی‌سیم به شبکهٔ محلی"
      ]
    },
    "tasks": [
      {
        "prompt": "Zwei Access Points senden denselben Netzwerknamen. Was kannst du beim Wechsel der Funkzelle beobachten?",
        "choices": [
          "Die BSSID kann wechseln, während die SSID gleich bleibt.",
          "Die SSID muss jedes Mal wechseln.",
          "Beide Geräte brauchen zwingend dieselbe Funk-MAC."
        ],
        "hint": "Unterscheide den Namen des WLANs von der Kennung eines einzelnen Funkzugangs.",
        "explain": "Die SSID benennt das WLAN. Jede Funkzelle kann eine eigene BSSID besitzen."
      },
      {
        "prompt": "Ein Gerät sieht die SSID, scheitert aber bereits an der WLAN-Anmeldung. Was untersuchst du zuerst?",
        "choices": [
          "Zugangsdaten und unterstützten Sicherheitsmodus",
          "Nur den Druckertreiber",
          "Die MX-Einträge des Schulservers"
        ],
        "hint": "Bis zu welcher Stufe ist der Verbindungsaufbau schon gelungen?",
        "explain": "Eine sichtbare Kennung bestätigt den Funkempfang. Für die Anmeldung müssen auch die Sicherheitsparameter passen."
      }
    ]
  },
  "k10-fuit/funk": {
    "cases": {
      "Funkkanal": "Zwei benachbarte Geräte senden beide auf Nummer 6 im 2,4-GHz-Band. Was bezeichnet die 6?",
      "dBm": "In welcher Einheit zeigt der Empfänger einen Leistungspegel von −62 an?",
      "Airtime": "Ein langsamer Client belegt das Funkmedium besonders lange. Welche Ressource verbraucht er?",
      "Durchsatz": "Beim Kopieren misst du tatsächlich 85 Mbit/s Nutzdaten. Welche Größe ist das?",
      "Frequenzband": "Wozu zählen 2,4 GHz und 5 GHz bei der Planung eines WLANs?"
    },
    "extra": {
      "Frequenzband": [
        "Größerer Frequenzbereich mit mehreren möglichen Kanälen.",
        "محدودهٔ فرکانسی شامل چندین کانال"
      ]
    },
    "tasks": [
      {
        "prompt": "Der Empfang ist stark, aber zur Pause sinkt der Durchsatz stark. Was prüfst du als Erstes?",
        "choices": [
          "Kanalauslastung und verfügbare Sendezeit",
          "Die Gültigkeit des WLAN-Kennworts",
          "Die Länge des DHCP-Lease"
        ],
        "hint": "Betrachte die gleichzeitige Nutzung des gemeinsamen Übertragungsmediums.",
        "explain": "Viele aktive Clients teilen die Sendezeit. Ein guter Pegel garantiert keinen freien Kanal."
      }
    ]
  },
  "k10-ittechnik/entwicklung": {
    "cases": {
      "Relais": "Ein magnetisch betätigter Kontakt klickt bei jedem Schaltvorgang.",
      "Transistor": "Welches einzelne Halbleiterbauteil kann ohne bewegliche Kontakte schalten?",
      "Integrierte Schaltung": "Wie lautet der Oberbegriff für viele gemeinsam auf einem Chip gefertigte elektronische Bauteile?",
      "Mikroprozessor": "Gesucht ist eine auf einem Chip realisierte, programmierbare CPU.",
      "Elektronenröhre": "Ein historischer Rechner benutzt beheizte Bauteile mit Elektroden im Glaskolben."
    },
    "extra": {
      "Elektronenröhre": [
        "Älteres elektronisches Schaltelement mit Elektroden im Glaskolben.",
        "قطعهٔ قدیمی کلیدزنی با الکترود در محفظهٔ شیشه‌ای"
      ]
    },
    "tasks": [
      {
        "prompt": "Welcher Vorteil ergibt sich beim Übergang vom mechanischen Relais zum Transistor?",
        "choices": [
          "Schalten ohne bewegliche Kontakte",
          "Zwingend größere Bauteile",
          "Kein Energiebedarf mehr"
        ],
        "hint": "Was begrenzt das schnelle Schalten von beweglichen Kontakten?",
        "explain": "Ein Transistor steuert den Strom elektronisch. Es muss kein mechanischer Kontakt bewegt werden."
      }
    ]
  },
  "k10-ittechnik/eva": {
    "cases": {
      "Eingabe": "Ein Thermometer liefert dem Programm einen Messwert. Welcher EVA-Schritt ist das?",
      "Verarbeitung": "Das Programm berechnet aus zehn Werten den Mittelwert.",
      "Ausgabe": "Ein Bildschirm zeigt das fertige Diagramm an.",
      "Arbeitsspeicher": "Wo liegen die Zwischenergebnisse des laufenden Programms typischerweise kurzfristig?",
      "Massenspeicher": "Auf welchem Speichertyp bleibt die gespeicherte Datei nach dem Ausschalten erhalten?"
    },
    "extra": {
      "Massenspeicher": [
        "Bewahrt Daten auch nach dem Ausschalten auf.",
        "ذخیرهٔ پایدار اطلاعات پس از خاموشی"
      ]
    },
    "tasks": [
      {
        "prompt": "Welche Reihenfolge entspricht EVA am Fahrkartenautomaten?",
        "choices": [
          "Ziel wählen → Preis berechnen → Preis anzeigen",
          "Preis anzeigen → Ziel wählen → Preis berechnen",
          "Preis berechnen → Preis anzeigen → Ziel wählen"
        ],
        "hint": "Verfolge den Weg von der Auswahl des Ziels bis zur Anzeige des Preises.",
        "explain": "Die Auswahl liefert Daten, die Verarbeitung berechnet den Preis und der Bildschirm gibt ihn aus."
      }
    ]
  },
  "k10-ittechnik/mainboard": {
    "cases": {
      "CPU-Sockel": "Der neue Prozessor passt mechanisch nicht in die vorgesehene Aufnahme.",
      "DIMM-Steckplatz": "Wo rastet ein gewöhnliches Desktop-RAM-Modul ein?",
      "Formfaktor": "ATX und microATX unterscheiden sich unter anderem in Abmessungen und Befestigungspunkten. Wie heißt diese Eigenschaft?",
      "UEFI": "Wo änderst du vor dem Betriebssystemstart die Bootreihenfolge?",
      "PCIe-Steckplatz": "Für die neue Netzwerkkarte suchst du einen freien x4-Anschluss auf der Platine."
    },
    "extra": {
      "PCIe-Steckplatz": [
        "Anschluss auf der Platine für Erweiterungskarten.",
        "محل اتصال کارت‌های توسعه روی بورد"
      ]
    },
    "tasks": [
      {
        "prompt": "Ein neuer Prozessor passt mechanisch in den Sockel. Welche Prüfung fehlt noch?",
        "choices": [
          "CPU-Unterstützung durch Board und Firmware",
          "Nur die Zahl der Speicherbänke",
          "Nur die Baugröße der Hauptplatine"
        ],
        "hint": "Wo veröffentlicht der Mainboardhersteller die Liste unterstützter Prozessoren?",
        "explain": "Ein passender Sockel allein garantiert keine Unterstützung durch das konkrete Board und dessen Firmware."
      }
    ]
  },
  "k10-ittechnik/chipsatz": {
    "cases": {
      "Chipsatz": "Welcher Oberbegriff bezeichnet die Gruppe der unterstützenden Controller auf älteren Mainboards?",
      "Northbridge": "Welcher Baustein verband im klassischen Zweibrückenmodell CPU und RAM?",
      "Southbridge": "Welcher Baustein betreute klassisch langsamere Peripherie wie USB?",
      "Speichercontroller": "Welche Funktion steuert die direkten Zugriffe auf den RAM bei einer modernen CPU?",
      "PCIe": "Welche serielle Verbindung stellt einer Grafikkarte beispielsweise 16 Lanes bereit?"
    },
    "extra": {
      "PCIe": [
        "Serielle Verbindung für schnelle Komponenten, etwa Grafikkarten.",
        "اتصال سریال قطعات سریع مانند کارت گرافیک"
      ]
    },
    "tasks": [
      {
        "prompt": "Auf einem Blockschaltbild verläuft die Verbindung vom RAM direkt zur CPU. Was folgt daraus?",
        "choices": [
          "Der Speichercontroller kann in der CPU liegen.",
          "Der RAM hängt zwingend an der Southbridge.",
          "Das Board hat keine Ein- und Ausgänge."
        ],
        "hint": "Verfolge die direkte Linie im Blockschaltbild.",
        "explain": "Bei vielen modernen Plattformen liegt der Speichercontroller im Prozessor."
      }
    ]
  },
  "k10-ittechnik/schnittstellen": {
    "cases": {
      "PCIe-Lane": "Was zählt die 4 bei einer PCIe-x4-Verbindung?",
      "USB-Host": "Welche Rolle übernimmt der PC, der ein angeschlossenes USB-Gerät erkennt und den Transfer koordiniert?",
      "USB-C": "Wie heißt die beidseitig einsteckbare ovale USB-Steckerform?",
      "Bandbreite": "Welche Größe beschreibt die maximal mögliche Datenmenge pro Zeiteinheit?",
      "USB-Hub": "Ein einziger USB-Anschluss soll vier Eingabegeräte aufnehmen. Welches Gerät hilft?"
    },
    "extra": {
      "USB-Hub": [
        "Erweitert einen USB-Anschluss um zusätzliche Ports.",
        "افزایش تعداد پورت‌های یک اتصال USB"
      ]
    },
    "tasks": [
      {
        "prompt": "Eine x16-Karte steckt in einem mechanisch passenden Slot mit nur vier angebundenen Lanes. Wie viele Lanes sind höchstens nutzbar?",
        "choices": [
          "4",
          "8",
          "16",
          "20"
        ],
        "hint": "Unterscheide die mechanische Steckplatzlänge von den tatsächlich beschalteten Leitungen.",
        "explain": "Die elektrische Anbindung begrenzt die nutzbare Breite der Verbindung."
      }
    ]
  },
  "k10-projekt/merkmale": {
    "cases": {
      "Projektziel": "„Bis Juni arbeiten alle 20 PCs mit der neuen Software.“ Was beschreibt dieser Satz?",
      "Meilenstein": "„Pilotbetrieb freigegeben“ ist ein Prüftermin ohne eigene Bearbeitungsdauer.",
      "Arbeitspaket": "Eine Person übernimmt die klar abgegrenzte Aufgabe, zehn PCs zu inventarisieren.",
      "Ressourcen": "Welcher Oberbegriff umfasst verfügbare Personen, Geräte und Geldmittel?",
      "Projektlaufzeit": "Wie heißt der gesamte Kalenderzeitraum zwischen Projektbeginn und Übergabe?"
    },
    "extra": {
      "Projektlaufzeit": [
        "Zeitraum vom Start bis zum Abschluss.",
        "مدت زمان شروع تا پایان پروژه"
      ]
    },
    "tasks": [
      {
        "prompt": "Welche Formulierung ist am besten überprüfbar?",
        "choices": [
          "Bis Freitag sind zehn Clients installiert und getestet.",
          "Die IT soll besser werden.",
          "Wir bemühen uns um eine schnelle Einführung."
        ],
        "hint": "Welche Aussage ermöglicht eine eindeutige Entscheidung beim Test?",
        "explain": "Menge, Termin und überprüfbares Ergebnis ermöglichen eine klare Abnahme."
      }
    ]
  },
  "k10-projekt/erfolg": {
    "cases": {
      "Risiko": "Die Lieferung könnte zwei Wochen zu spät eintreffen. Wie heißt diese Unsicherheit?",
      "Abnahme": "Der Auftraggeber bestätigt formal, dass das gelieferte Ergebnis die Kriterien erfüllt.",
      "Soll-Ist-Vergleich": "Geplant waren 20 Geräte, tatsächlich sind 14 fertig. Welche Auswertung machst du?",
      "Änderungsantrag": "Ein neuer Standort soll nachträglich in den vereinbarten Umfang aufgenommen werden. Wie wird dies formell beantragt?",
      "Gegenmaßnahme": "Für einen möglichen Ausfall wird vorsorglich ein Ersatzgerät beschafft. Welche Rolle hat diese Maßnahme?"
    },
    "extra": {
      "Gegenmaßnahme": [
        "Geplanter Schritt zur Verringerung eines Risikos.",
        "اقدام برای کاهش خطر"
      ]
    },
    "tasks": [
      {
        "prompt": "Geplant sind 40 Stunden, verbraucht wurden 50. Wie hoch ist die Überschreitung bezogen auf den Plan?",
        "choices": [
          "25 %",
          "10 %",
          "20 %",
          "50 %"
        ],
        "hint": "Setze die Differenz ins Verhältnis zum ursprünglichen Plan.",
        "explain": "Die Differenz beträgt zehn Stunden. 10 ÷ 40 × 100 = 25 %."
      }
    ]
  },
  "k10-projekt/phasen": {
    "cases": {
      "Initiierung": "Der Auftraggeber klärt, warum die Umstellung notwendig ist und wer sie beauftragt.",
      "Planung": "Das Team legt Termine und Verantwortliche für alle Arbeitspakete fest.",
      "Steuerung": "Nach einem Lieferverzug verschiebt die Leitung gezielt Aufgaben, um den Endtermin zu halten.",
      "Projektabschluss": "Nach der Abnahme übergibt das Team die Dokumentation und wertet die Erfahrungen aus.",
      "Durchführung": "Der Techniker baut die im Plan vorgesehenen Switches tatsächlich ein."
    },
    "extra": {
      "Durchführung": [
        "Umsetzung der geplanten Arbeitspakete.",
        "اجرای بسته‌های کاری برنامه‌ریزی‌شده"
      ]
    },
    "tasks": [
      {
        "prompt": "Die Umsetzung ist fertig. Was fehlt für einen geordneten Abschluss?",
        "choices": [
          "Ergebnis prüfen, abnehmen lassen und übergeben",
          "Nur den Projektplan archivieren",
          "Direkt mit der nächsten Umsetzung beginnen"
        ],
        "hint": "Wer bestätigt die Erfüllung der vereinbarten Anforderungen?",
        "explain": "Zum Abschluss gehören der Nachweis der Zielerreichung und die Übergabe."
      }
    ]
  },
  "k10-pug/motive": {
    "cases": {
      "Auszubildende": "Lina lernt im Betrieb den Beruf Fachinformatikerin. Welche Rolle hat sie?",
      "Ausbildender Betrieb": "Wer übernimmt als Vertragspartner die Organisation der Ausbildung auf Unternehmensseite?",
      "Ausbildungsordnung": "Wo stehen die bundesweit festgelegten Anforderungen an den Ausbildungsberuf?",
      "Berufliche Handlungsfähigkeit": "Ein Azubi kann einen Kundenauftrag selbstständig planen, durchführen und prüfen. Welche Fähigkeit zeigt er?",
      "Ausbilder": "Welche beauftragte Person im Betrieb erklärt dem Azubi die Arbeitsschritte und begleitet seine Übung?"
    },
    "extra": {
      "Ausbilder": [
        "Person, die im Betrieb die Ausbildung anleitet.",
        "فرد مسئول آموزش در شرکت"
      ]
    },
    "tasks": [
      {
        "prompt": "Was zeigt am besten selbstständige berufliche Handlungsfähigkeit?",
        "choices": [
          "Eine Aufgabe planen, ausführen und das Ergebnis prüfen",
          "Nur einen Befehl auswendig nennen",
          "Eine Anweisung ohne Kontrolle wiederholen"
        ],
        "hint": "Achte auf die Schritte vor und nach der eigentlichen Ausführung.",
        "explain": "Zur vollständigen Handlung gehört auch die Bewertung des eigenen Ergebnisses."
      }
    ]
  },
  "k10-pug/vertrag": {
    "cases": {
      "Textform": "Eine lesbare Erklärung ist dauerhaft gespeichert und nennt die erklärende Person. Welche Form ist gemeint?",
      "Probezeit": "Welche vereinbarte Anfangsphase dient dem gegenseitigen Kennenlernen?",
      "Ausbildungsvergütung": "Wie heißt die im Ausbildungsvertrag geregelte monatliche Zahlung?",
      "Vertragsabfassung": "Wie heißt die Dokumentation der wesentlichen Inhalte des geschlossenen Ausbildungsvertrags?",
      "Ausbildungsdauer": "Welcher Vertragsbestandteil beschreibt die gesamte vereinbarte Länge der Ausbildung?"
    },
    "extra": {
      "Ausbildungsdauer": [
        "Vereinbarter Zeitraum der gesamten Berufsausbildung.",
        "مدت توافق‌شده برای کل دوره"
      ]
    },
    "tasks": [
      {
        "prompt": "Welche Angabe beantwortet die Frage, wann das Ausbildungsverhältnis planmäßig endet?",
        "choices": [
          "Beginn und vereinbarte Dauer",
          "Höhe der Vergütung",
          "Länge der täglichen Pause"
        ],
        "hint": "Suche die Angaben, aus denen sich der vorgesehene Zeitraum zusammensetzt.",
        "explain": "Der geplante Zeitraum ergibt sich aus dem Anfang und der gesamten vereinbarten Dauer."
      }
    ]
  },
  "k10-pug/dual": {
    "cases": {
      "Duales System": "Betrieb und Schule vermitteln gemeinsam die beruflichen Fähigkeiten. Wie heißt diese Ausbildungsform?",
      "Berufsschule": "An welchem Lernort steht Unterricht in Lernfeldern und allgemeinbildenden Fächern im Mittelpunkt?",
      "Betrieblicher Ausbildungsplan": "Wo siehst du konkret, wann du in deiner Firma die Netzwerkabteilung durchläufst?",
      "Blockunterricht": "Die Klasse besucht die Schule mehrere Wochen am Stück. Wie heißt diese Unterrichtsform?",
      "Ausbildungsrahmenplan": "Auf welcher übergeordneten Grundlage erstellt der Betrieb seinen eigenen zeitlichen Ausbildungsplan?"
    },
    "extra": {
      "Ausbildungsrahmenplan": [
        "Übergeordnete Grundlage für die zeitliche und sachliche Gliederung im Betrieb.",
        "چارچوب کلی زمان‌بندی و محتوای آموزش در شرکت"
      ]
    },
    "tasks": [
      {
        "prompt": "Warum kann das gleiche Lernfeld in zwei Ausbildungsbetrieben an unterschiedlichen Stationen vorkommen?",
        "choices": [
          "Jeder Betrieb setzt den gemeinsamen Rahmen in seinem betrieblichen Plan um.",
          "Die Schule bestimmt allein jede Abteilung.",
          "Der Blockunterricht ersetzt jede betriebliche Station."
        ],
        "hint": "Unterscheide gemeinsame Lernziele und betriebliche Einsatzplanung.",
        "explain": "Der gemeinsame Ausbildungsrahmen wird auf die betrieblichen Abläufe übertragen."
      }
    ]
  },
  "k10-pug/jugend": {
    "cases": {
      "Jugendlicher": "Eine Person ist 17 Jahre alt. Welcher Altersbegriff passt im behandelten Gesetz?",
      "Arbeitszeit": "Von der Anwesenheit werden die Ruhepausen abgezogen. Welche Zeit bleibt?",
      "Schichtzeit": "Welche Zeit erhältst du, wenn du die Arbeit und die darin liegenden Ruhepausen zusammenzählst?",
      "Ruhepause": "Die vereinbarte Mittagspause unterbricht die Tätigkeit zur Erholung. Welcher Begriff passt?",
      "Ruhezeit": "Wie heißt die arbeitsfreie Zeit vom Feierabend bis zum nächsten Arbeitsbeginn?"
    },
    "extra": {
      "Ruhezeit": [
        "Arbeitsfreie Zeit zwischen zwei Arbeitseinsätzen.",
        "زمان استراحت میان دو نوبت کاری"
      ]
    },
    "tasks": [
      {
        "prompt": "Jemand ist von 08:00 bis 16:00 Uhr im Betrieb und hat zusammen 60 Minuten Pause. Wie lang ist die reine Arbeitszeit?",
        "choices": [
          "7 Stunden",
          "8 Stunden",
          "9 Stunden",
          "6 Stunden"
        ],
        "hint": "Berechne die Anwesenheitsdauer und ziehe die Pausen ab.",
        "explain": "Die Schicht dauert acht Stunden. Eine Stunde Pause zählt hier nicht als Arbeitszeit."
      }
    ]
  },
  "it-systeme/osi": {
    "cases": {
      "Application": "Der Webclient sendet einen HTTP-GET-Aufruf. Wo liegen dessen fachliche Regeln im OSI-Modell?",
      "Presentation": "Umlaute erscheinen falsch, weil Sender und Empfänger die Bytes unterschiedlich interpretieren. Welche Schicht beschreibt die Darstellung?",
      "Session": "Ein Dialog wird ab einem vereinbarten Synchronisationspunkt fortgesetzt. Welche Schicht ist im Modell dafür zuständig?",
      "Transport": "Bei einem TCP-Datenstrom müssen fehlende Teile erneut gesendet und richtig einsortiert werden.",
      "Network": "Ein Router wählt anhand des Zielpräfixes die ausgehende Schnittstelle. Welche Ebene ist gemeint?",
      "Data Link": "Ein Switch trennt zwei logische Bereiche über VLAN-Tags. Auf welcher Ebene geschieht das?",
      "Physical": "Die Glasfaser ist geknickt und es kommt kein Licht an. Welche Ebene prüfst du?"
    },
    "tasks": [
      {
        "prompt": "Ein Ethernet-Switch wertet die Ziel-MAC aus. Ein Router prüft die Ziel-IP. Welche Reihenfolge der OSI-Schichten ergibt sich?",
        "choices": [
          "2, dann 3",
          "3, dann 2",
          "1, dann 4",
          "4, dann 7"
        ],
        "hint": "Ordne jeder Adresse die Schicht zu, auf der sie ausgewertet wird.",
        "explain": "MAC-Adressen gehören zur Sicherungsschicht, IP-Adressen zur Vermittlungsschicht."
      },
      {
        "prompt": "Ein PC erhält die richtige IP zum Servernamen, aber der TCP-Verbindungsaufbau scheitert. Welche Prüfung grenzt das Problem direkt ein?",
        "choices": [
          "Erreichbarkeit des konkreten TCP-Zielports prüfen",
          "Nur die DNS-Abfrage wiederholen",
          "Die Dateiendung ändern"
        ],
        "hint": "Ordne die Beobachtungen nacheinander der Namensauflösung und dem Verbindungsaufbau zu.",
        "explain": "Die Auflösung hat bereits ein Ergebnis geliefert. Der nächste Test sollte den Transport zum Dienst betreffen."
      }
    ]
  },
  "it-systeme/ip": {
    "cases": {
      "Schnittstelle": "Ein Laptop bietet WLAN und einen Ethernetanschluss. Wie heißt jeder dieser Netzwerkzugänge allgemein?",
      "Subnetzmaske": "Welche Einstellung hilft dem PC zu entscheiden, ob ein Ziel im eigenen IPv4-Subnetz liegt?",
      "Standardroute": "Welche Route wird verwendet, wenn nur 0.0.0.0/0 zum Ziel passt?",
      "ARP": "Mit welchem Verfahren ermittelt der PC die MAC-Adresse seines lokalen IPv4-Gateways?",
      "Netzadresse": "Welche Rolle hat 10.1.4.0 im Netz 10.1.4.0/24?",
      "Routingtabelle": "Wo stehen alle bekannten Zielnetze und die zugehörigen Wege eines Routers?"
    },
    "tasks": [
      {
        "prompt": "PC 10.1.1.9/24 sendet an 10.1.2.9. Welche lokale Ziel-MAC nutzt er beim üblichen Weg über sein Gateway?",
        "choices": [
          "MAC des lokalen Gateway-Ports",
          "MAC des entfernten Ziel-PCs",
          "Eigene MAC als Ziel"
        ],
        "hint": "Prüfe mit der Maske, ob der Zielrechner im lokalen Netz liegt.",
        "explain": "Das Ziel liegt in einem anderen Netz. Der erste Ethernet-Rahmen geht daher an den lokalen Router."
      },
      {
        "prompt": "Wie viele nutzbare IPv4-Adressen hat ein übliches /29-Subnetz?",
        "choices": [
          "6",
          "8",
          "14",
          "4"
        ],
        "hint": "Berechne die Blockgröße und reserviere die beiden Randadressen.",
        "explain": "Drei Hostbits ergeben acht Adressen. Netzadresse und Broadcast werden abgezogen."
      }
    ]
  },
  "it-systeme/subnet": {
    "cases": {
      "Präfix": "Wie heißt die Angabe /26 in 192.168.3.74/26?",
      "Netzadresse": "Welche Funktion hat .64 im Subnetz 192.168.3.64/26?",
      "Broadcast": "Welche Rolle spielt .127 im Subnetz 192.168.3.64/26?",
      "Hostanteil": "Welche sechs Bits können sich innerhalb eines /26 von Gerät zu Gerät unterscheiden?",
      "Blockgröße": "Ein /26 enthält insgesamt 64 Adressen. Welche Größe hast du damit bestimmt?",
      "Subnetzmaske": "Was ist 255.255.255.192 in der Konfiguration eines Hosts?"
    },
    "tasks": [
      {
        "prompt": "172.16.8.200/26 liegt in welchem Bereich nutzbarer Hosts?",
        "choices": [
          ".193 bis .254",
          ".192 bis .255",
          ".129 bis .190",
          ".201 bis .254"
        ],
        "hint": "Suche den Block mit der .200 und nimm seine beiden Randadressen heraus.",
        "explain": "200 liegt im Block von 192 bis 255. Die beiden Randadressen sind für Netz und Broadcast reserviert."
      },
      {
        "prompt": "Wie viele gleich große /27-Blöcke passen in 192.168.0.0/24?",
        "choices": [
          "8",
          "3",
          "6",
          "16"
        ],
        "hint": "Bestimme die Differenz der Präfixlängen.",
        "explain": "Drei zusätzliche Netzbits ergeben 2 hoch 3 Blöcke."
      },
      {
        "prompt": "Welche Netzadresse gehört zu 172.16.7.91/23?",
        "choices": [
          "172.16.6.0",
          "172.16.7.0",
          "172.16.8.0",
          "172.16.0.0"
        ],
        "hint": "Betrachte das dritte Oktett und bilde dort Blöcke von zwei.",
        "explain": "Bei /23 beträgt der Abstand im dritten Oktett zwei. Der Block mit 7 beginnt bei 6."
      },
      {
        "prompt": "Ein Netz soll 126 PCs und ein Gateway mit insgesamt 127 nutzbaren Adressen aufnehmen. Welches kleinste gewöhnliche IPv4-Netz genügt?",
        "choices": [
          "/24",
          "/25",
          "/26",
          "/27"
        ],
        "hint": "Vergleiche die benötigte Hostzahl mit der Blockgröße abzüglich der Randadressen.",
        "explain": "Ein /25 reicht für 126 nutzbare Adressen. Das Gateway benötigt eine weitere, daher ist ein größerer Block nötig."
      }
    ]
  },
  "it-systeme/vlan": {
    "cases": {
      "VLAN": "Zwei Abteilungen erhalten auf demselben Switch getrennte Layer-2-Bereiche. Wie heißt ein solcher Bereich?",
      "Access-Port": "Ein gewöhnlicher Drucker soll nur ungetaggten Verkehr in VLAN 15 austauschen. Welchen Porttyp konfigurierst du?",
      "Trunk": "Ein einziger Uplink soll mehrere VLANs getaggt übertragen.",
      "802.1Q": "Welcher Standard legt den üblichen VLAN-Tag im Ethernet-Rahmen fest?",
      "Inter-VLAN-Routing": "Ein Rechner aus VLAN 10 muss einen Server in VLAN 20 erreichen. Welche Layer-3-Funktion wird benötigt?"
    },
    "tasks": [
      {
        "prompt": "Zwei PCs liegen in verschiedenen VLANs am selben Switch. Was fehlt für regulären IP-Verkehr zwischen ihnen bei passenden Adressen und erlaubter Kommunikation?",
        "choices": [
          "Eine passende Layer-3-Verbindung",
          "Nur ein zweites Patchkabel zwischen den PCs",
          "Eine gemeinsame DNS-Suchdomäne"
        ],
        "hint": "VLANs bilden getrennte Broadcastbereiche. Wo könnte die Weiterleitung dazwischen stattfinden?",
        "explain": "Ein Switch trennt die VLANs auf Layer 2. Den Übergang ermöglichen Routing und passende Gateways."
      },
      {
        "prompt": "Das gleiche VLAN 30 existiert auf zwei Switches. Lokal funktioniert es, über den Trunk nicht. Welche Einstellung kann genau dieses Verhalten erklären?",
        "choices": [
          "VLAN 30 fehlt auf der Liste der erlaubten VLANs.",
          "Die PCs haben unterschiedliche Namen.",
          "Die Switches stehen in verschiedenen Schränken."
        ],
        "hint": "Verfolge den Pfad ab dem ersten Port, der mehrere VLANs transportiert.",
        "explain": "Ein Trunk transportiert nur die dafür zugelassenen VLANs."
      }
    ]
  },
  "it-systeme/dhcp": {
    "cases": {
      "Discover": "Ein neuer Client sucht zunächst nach verfügbaren DHCP-Servern.",
      "Offer": "Ein Server schlägt dem Client erstmals eine freie Adresse vor.",
      "Request": "Der Client wählt eines der Angebote aus und fordert diese Adresse an.",
      "Acknowledge": "Der Server bestätigt die Zuteilung zum Abschluss des normalen DORA-Ablaufs.",
      "Lease": "Nach acht Stunden läuft die Gültigkeitsdauer einer Zuteilung ab. Wie heißt die befristete Zuweisung?",
      "DHCP-Relay": "Welcher Vermittler ermöglicht die zentrale Adressvergabe über Subnetzgrenzen?"
    },
    "tasks": [
      {
        "prompt": "Ein Drucker verwendet manuell die .25 mitten im dynamischen Pool. Wie vermeidest du, dass der Server .25 auch einem Laptop anbietet?",
        "choices": [
          "Die .25 von der dynamischen Vergabe ausschließen",
          "Die Lease-Zeit halbieren",
          "Dem Laptop denselben Namen geben"
        ],
        "hint": "Wie lässt sich verhindern, dass der Server die manuell vergebene Adresse nochmals anbietet?",
        "explain": "Die manuelle Adresse muss außerhalb der frei vergebenen Adressen liegen."
      }
    ]
  },
  "it-systeme/dns": {
    "cases": {
      "Resolver": "Welche Komponente nimmt die DNS-Anfrage des Clients zur Auflösung entgegen und ermittelt die Antwort?",
      "Cache": "Nach der ersten Anfrage kommt die Antwort aus einem lokalen Zwischenspeicher.",
      "A / AAAA": "Welche beiden Recordtypen liefern IPv4- und IPv6-Adressen zu einem Namen?",
      "TTL": "Der DNS-Server gibt 300 Sekunden als maximale Zwischenspeicherdauer an. Welches Feld ist das?",
      "MX-Record": "Welcher DNS-Eintrag nennt den zuständigen Mailserver einer Domain?",
      "DHCP": "Welcher Dienst kann dem PC bei der IP-Vergabe die Adresse seines DNS-Servers mitliefern?"
    },
    "tasks": [
      {
        "prompt": "Ein DNS-Eintrag hat eine TTL von 300 Sekunden und ist seit 120 Sekunden unverändert im Cache. Wie lange gilt er dort regulär noch?",
        "choices": [
          "180 Sekunden",
          "120 Sekunden",
          "300 Sekunden",
          "420 Sekunden"
        ],
        "hint": "Die Gültigkeitsdauer läuft seit der Speicherung im Cache.",
        "explain": "Ziehe die bereits vergangene Zeit von der ursprünglichen Gültigkeitsdauer ab."
      },
      {
        "prompt": "Ein DNS-Eintrag für eine IPv6-Adresse fehlt. Welchen Typ ergänzt du?",
        "choices": [
          "AAAA",
          "A",
          "MX",
          "CNAME"
        ],
        "hint": "Achte darauf, welche IP-Version der Eintrag abbilden soll.",
        "explain": "AAAA bildet einen Namen direkt auf eine IPv6-Adresse ab. A liefert eine IPv4-Adresse."
      }
    ]
  },
  "it-systeme/routing": {
    "cases": {
      "Routingtabelle": "Wo suchst du auf dem Router nach Präfix, Ausgang und nächstem Ziel für ein Paket?",
      "Next Hop": "Wie heißt die unmittelbar anzusteuernde Routeradresse auf dem Weg zum entfernten Netz?",
      "Standardroute": "Die Route ::/0 greift als letzter Ausweg für IPv6-Ziele. Welche Funktion erfüllt sie?",
      "Statische Route": "Ein Administrator trägt den Weg zu 10.20.0.0/16 von Hand ein. Was beschreibt die Art seiner Einrichtung?",
      "Longest Prefix Match": "Warum wird bei zwei passenden Einträgen die Route 10.20.5.0/24 vor 10.20.0.0/16 gewählt?"
    },
    "tasks": [
      {
        "prompt": "Welcher aktive Eintrag gewinnt für 10.4.18.6 bei normaler Zielpräfixwahl?",
        "choices": [
          "10.4.16.0/20",
          "10.4.0.0/16",
          "10.0.0.0/8",
          "0.0.0.0/0"
        ],
        "hint": "Prüfe erst, welche Bereiche passen. Vergleiche dann ihre Präfixlängen.",
        "explain": "Der /20-Block umfasst im dritten Oktett 16 bis 31 und hat das längste passende Präfix."
      },
      {
        "prompt": "Für 192.168.3.8 gibt es nur 192.168.4.0/24 und 0.0.0.0/0. Welcher aktive Weg greift?",
        "choices": [
          "0.0.0.0/0",
          "192.168.4.0/24",
          "Keiner, weil das Ziel privat ist"
        ],
        "hint": "Was geschieht, wenn kein spezifisches Netz zum Ziel passt?",
        "explain": "Der /24-Eintrag passt im dritten Oktett nicht. Die Standardroute passt auf jedes IPv4-Ziel."
      }
    ]
  },
  "it-systeme/nat": {
    "cases": {
      "NAT": "Ein Router ersetzt eine interne IPv4-Adresse durch eine öffentliche Adresse ohne Portänderung. Welcher Oberbegriff passt?",
      "PAT": "Mehrere Rechner verwenden dieselbe öffentliche IP und werden über verschiedene übersetzte Ports unterschieden. Welche Variante ist das?",
      "Private Adresse": "Wie ist 172.20.8.6 nach RFC 1918 einzuordnen?",
      "Portweiterleitung": "Eine feste Regel ordnet einen eingehenden Dienstport einem bestimmten internen Server zu.",
      "Zuordnungstabelle": "Wo merkt sich der Router die Verbindung zwischen internem und übersetztem Endpunkt für die Rückantwort?"
    },
    "tasks": [
      {
        "prompt": "Zwei PCs verbinden sich gleichzeitig mit demselben Webserver über eine öffentliche IPv4-Adresse. Was kann PAT zur Unterscheidung ändern?",
        "choices": [
          "Den externen Quellport",
          "Die MAC des Webservers",
          "Den DNS-Namen des Servers"
        ],
        "hint": "Die öffentliche IP-Adresse ist identisch. Welches Feld kann Verbindungen trotzdem unterscheiden?",
        "explain": "Unterschiedliche Portzuordnungen ermöglichen die korrekte Zuordnung der Antworten."
      }
    ]
  },
  "it-systeme/ipv6": {
    "cases": {
      "Hexadezimal": "Welches Zahlensystem erklärt die Ziffernfolge db8 in einer IPv6-Adresse?",
      "Nullkompression": "Wie heißt die Verkürzung mehrerer aufeinanderfolgender Nullblöcke zu ::?",
      "Link-Local": "Ein Gerät verwendet fe80::42 nur auf seinem lokalen Link. Welcher Adresstyp ist das?",
      "Global Unicast": "Welcher IPv6-Adresstyp ist für weltweit eindeutige, grundsätzlich global routbare Einzelziele vorgesehen?",
      "Loopback": "Ein Programm testet mit ::1 den eigenen Rechner."
    },
    "tasks": [
      {
        "prompt": "Wie lautet die kürzeste übliche Schreibweise von 2001:0db8:0000:0000:0000:0000:0000:0005?",
        "choices": [
          "2001:db8::5",
          "2001::db8::5",
          "2001:db8:5",
          "2001:db8::50"
        ],
        "hint": "Streiche führende Nullen und suche die längste zusammenhängende Nullfolge.",
        "explain": "Führende Nullen entfallen. Die längste zusammenhängende Nullfolge darf einmal durch :: ersetzt werden."
      },
      {
        "prompt": "Wie viele Nullblöcke ersetzt :: in 2001:db8:1::7?",
        "choices": [
          "4",
          "3",
          "5",
          "6"
        ],
        "hint": "Zähle alle sichtbaren Gruppen und ergänze auf die vollständige Anzahl.",
        "explain": "Vier der acht 16-Bit-Blöcke sind sichtbar. Die übrigen vier wurden zusammengefasst."
      }
    ]
  },
  "it-systeme/topo": {
    "cases": {
      "Stern": "Ein zentraler Switch verbindet alle Arbeitsplätze direkt mit jeweils einem eigenen Kabel.",
      "Bus": "Alle Stationen sind an dieselbe Hauptleitung angeschlossen.",
      "Ring": "Im Plan ist jede Station mit zwei Nachbarn zu einem geschlossenen Kreis verbunden.",
      "Mesh": "Die Funkknoten besitzen mehrere alternative direkte Verbindungen untereinander. Welche Topologie ist das?",
      "Redundanz": "Wie heißt das Entwurfsprinzip, einen zweiten unabhängigen Weg für Ausfälle bereitzuhalten?"
    },
    "tasks": [
      {
        "prompt": "In einem einfachen Stern fällt der zentrale Switch komplett aus. Welche Wirkung ist zu erwarten?",
        "choices": [
          "Die angeschlossenen Geräte verlieren ihren Weg zueinander.",
          "Nur das letzte angeschlossene Gerät ist betroffen.",
          "Ein Ersatzpfad entsteht automatisch."
        ],
        "hint": "Welcher gemeinsame Zwischenpunkt liegt auf allen Wegen zwischen zwei Endgeräten?",
        "explain": "Im einfachen Stern führen alle Wege über denselben zentralen Knoten."
      },
      {
        "prompt": "Eine Sternverkabelung erhält eine zweite unabhängige Anbindung für den zentralen Verteiler. Was bleibt ohne zweiten Verteiler ein einzelner Ausfallpunkt?",
        "choices": [
          "Der zentrale Verteiler selbst",
          "Jedes Endgerät für alle anderen",
          "Nur eine der beiden Anbindungen"
        ],
        "hint": "Überlege, welche Komponente beiden Wegen noch gemeinsam ist.",
        "explain": "Der zweite Weg deckt einen Leitungsdefekt ab, aber keinen Ausfall des einzigen Verteilers."
      }
    ]
  },
  "it-systeme/troubleshoot": {
    "cases": {
      "Link": "Die Anzeige am Port bleibt dunkel. Welche grundlegende Verbindung prüfst du zuerst?",
      "ICMP": "Welches Protokoll erzeugt beim klassischen IPv4-Ping die Echo-Antwort?",
      "Namensauflösung": "Ein Dienst ist per IP, aber nicht mit seinem DNS-Namen erreichbar. Welche Funktion prüfst du gezielt?",
      "Hypothese": "„Vermutlich ist die Maske falsch“ ist zunächst welche Art von Aussage?",
      "Fehlerprotokoll": "Wo hältst du Uhrzeit, Testergebnis und vorgenommene Änderungen für die Übergabe fest?"
    },
    "tasks": [
      {
        "prompt": "Ein Webdienst antwortet mit HTTP 503. Wo würdest du als Nächstes gezielt prüfen?",
        "choices": [
          "Webdienst und abhängige Dienste",
          "Die Link-Aushandlung am Client",
          "Die lokale ARP-Tabelle"
        ],
        "hint": "Welche Netzwerkschritte haben bereits funktioniert, wenn eine HTTP-Antwort ankommt?",
        "explain": "Eine HTTP-Antwort ist angekommen. Der antwortende Dienst meldet ein Verfügbarkeitsproblem."
      }
    ]
  },
  "it-systeme/security": {
    "cases": {
      "Vertraulichkeit": "Unbefugte sollen keine Personaldaten lesen können. Welches Schutzziel betrifft das?",
      "Integrität": "Eine Bestellmenge wurde unerlaubt verändert. Welches Schutzziel ist verletzt?",
      "Verfügbarkeit": "Der Server liefert trotz korrekter Daten stundenlang keine Antworten. Was ist beeinträchtigt?",
      "Least Privilege": "Eine Praktikantin erhält nur die für ihre konkrete Aufgabe erforderlichen Zugriffsrechte. Welches Prinzip ist das?",
      "Restore": "Eine gelöschte Datei wird erfolgreich aus der Sicherung zurückgeholt. Wie heißt der Vorgang?"
    },
    "tasks": [
      {
        "prompt": "Ein Gast darf einen Drucker nutzen, aber keine Dokumente anderer Personen öffnen. Welche Freigabe passt?",
        "choices": [
          "Druckrecht ohne Zugriff auf die Dateiablage",
          "Vollzugriff auf alle Laufwerke",
          "Lokale Administratorrechte"
        ],
        "hint": "Betrachte die Berechtigung für jede einzelne Ressource getrennt.",
        "explain": "Die Aufgabe erfordert nur den Druckdienst. Weitere Rechte wären unnötig."
      }
    ]
  },
  "it-technik/iotcps": {
    "cases": {
      "IoT": "Ein vernetzter Zähler sendet seine Messwerte an eine App, ohne selbst einzugreifen. Welcher Oberbegriff passt?",
      "CPS": "Eine Anlage verbindet Software und physische Maschine zu einem geregelten Gesamtsystem. Wie heißt diese Systemklasse?",
      "Sensor": "Welches Element erfasst die aktuelle Raumtemperatur?",
      "Aktor": "Der Controller öffnet das Heizventil. Welche Rolle spielt das Ventil?",
      "Rückkopplung": "Die gemessene Wirkung der Heizung fließt in die nächste Entscheidung ein. Wie heißt dieses Prinzip?"
    },
    "tasks": [
      {
        "prompt": "Was macht aus der reinen Temperaturanzeige einen Regelkreis?",
        "choices": [
          "Heizung nach Messwert schalten und die Wirkung erneut messen",
          "Eine Heizung nach einer festen Uhrzeit schalten",
          "Messdaten laufend protokollieren"
        ],
        "hint": "Prüfe, ob das Ergebnis die nächste Aktion beeinflusst.",
        "explain": "Durch die erneute Messung beeinflusst das Ergebnis die nächste Stellentscheidung."
      },
      {
        "prompt": "Eine Pumpe reagiert auf einen Füllstand, der trotz Pumpen nie erneut ermittelt wird. Welches Glied fehlt für eine Rückkopplung?",
        "choices": [
          "Erneute Messung der Wirkung",
          "Ein fest eingestelltes Zeitintervall",
          "Ein zweiter Aktor"
        ],
        "hint": "Verfolge, wie der aktuelle Messwert die nächste Pumpenentscheidung beeinflusst.",
        "explain": "Der Regler braucht Informationen über den Zustand nach dem Eingriff."
      }
    ]
  },
  "it-technik/sensor": {
    "cases": {
      "Analogsignal": "Ein Temperaturfühler liefert eine stufenlos veränderliche Spannung.",
      "Digitalsignal": "Der Taster wird nur als 0 oder 1 eingelesen. Welche Signalart liegt vor?",
      "ADC": "Was verwandelt eine Eingangsspannung in einen Zahlenwert für das Programm?",
      "Messbereich": "Der Sensor ist für −10 bis +60 °C ausgelegt. Was beschreiben diese Grenzen?",
      "Treiberstufe": "Zwischen dem schwachen GPIO-Signal und einem leistungsstärkeren Motor wird eine zusätzliche Ansteuerung benötigt."
    },
    "tasks": [
      {
        "prompt": "Ein idealer 10-Bit-ADC liefert wie viele unterschiedliche Digitalwerte?",
        "choices": [
          "1024",
          "1023",
          "100",
          "10"
        ],
        "hint": "Unterscheide die Zahl der möglichen Bitmuster vom höchsten Wert bei Zählung ab null.",
        "explain": "Zehn Bits bilden 2 hoch 10 Kombinationen. Die Werte reichen von 0 bis 1023."
      },
      {
        "prompt": "Ein Sensor erfasst 0 bis 100 °C. Welche Aussage zu 120 °C ist begründet?",
        "choices": [
          "Der Wert liegt außerhalb des spezifizierten Messbereichs.",
          "Der Wert wird grundsätzlich exakt gemessen.",
          "Ein ADC verdoppelt automatisch den Messbereich."
        ],
        "hint": "Unterscheide den Messbereich von der Auflösung innerhalb dieses Bereichs.",
        "explain": "Die Umwandlung in einen Zahlenwert erweitert die spezifizierten Sensorgrenzen nicht."
      }
    ]
  },
  "it-technik/esp32": {
    "cases": {
      "Mikrocontroller": "Welcher Bausteintyp enthält CPU, Speicher und Peripherie für eine kompakte Steuerung?",
      "GPIO": "Wie heißt ein frei als digitaler Ein- oder Ausgang nutzbarer Anschluss?",
      "Pinout": "Wo suchst du die Zuordnung zwischen der Beschriftung der Platine und den tatsächlichen Pins?",
      "setup()": "Welche Arduino-Funktion soll nach dem Reset die Schnittstellen einmal initialisieren?",
      "loop()": "Wo läuft beim Arduino-Programm die wiederholte Abfrage des Sensors?"
    },
    "tasks": [
      {
        "prompt": "Die Startmeldung soll nur einmal nach jedem Reset erscheinen. Wo gehört sie bei einem Arduino-Sketch hin?",
        "choices": [
          "In setup() nach der seriellen Initialisierung",
          "Als unbedingte Ausgabe in loop()",
          "Vor jedem Lesen eines Pins"
        ],
        "hint": "Welche Programmteile laufen nach dem Start, welche werden immer wieder aufgerufen?",
        "explain": "setup() läuft einmal pro Start, loop() wird wiederholt."
      },
      {
        "prompt": "Ein Sensor soll fortlaufend alle 500 ms eingelesen werden. Wie viele Messungen pro Sekunde sind das im gleichmäßigen Betrieb?",
        "choices": [
          "2",
          "5",
          "50",
          "500"
        ],
        "hint": "Welche Funktion wird nach dem Start immer wieder ausgeführt?",
        "explain": "Eine Sekunde umfasst 1000 ms. 1000 geteilt durch 500 ergibt zwei Intervalle."
      }
    ]
  },
  "it-technik/pull": {
    "cases": {
      "Pull-up": "Ein Widerstand zieht den offenen Eingang auf die positive Versorgungsspannung.",
      "Pull-down": "Ein Widerstand hält den unbetätigten Eingang auf Masse.",
      "Floating": "Der offene Eingang hat keinen definierten Pegel und wechselt scheinbar zufällig.",
      "Aktiv-low": "Ein gedrückter Taster wird im Programm als LOW erkannt. Wie heißt diese Logik?",
      "GND": "Welche Bezeichnung trägt der gemeinsame Bezugspunkt mit 0 Volt?"
    },
    "tasks": [
      {
        "prompt": "Ein Eingang hat einen Pull-down. Der Taster verbindet ihn beim Drücken mit der positiven Logikspannung. Was liest du bei offenem und dann gedrücktem Taster?",
        "choices": [
          "LOW, dann HIGH",
          "HIGH, dann LOW",
          "Immer LOW",
          "Immer HIGH"
        ],
        "hint": "Verfolge die Verbindung des Eingangs bei geschlossenem Schalter.",
        "explain": "Offen zieht der Widerstand den Eingang auf Masse. Gedrückt wird er mit dem hohen Pegel verbunden."
      },
      {
        "prompt": "Ein offener Eingang liefert zufällige Werte. Warum hilft ein passender Pull-Widerstand?",
        "choices": [
          "Er gibt dem offenen Eingang einen definierten Ruhepegel.",
          "Er erhöht die Taktrate des Controllers.",
          "Er verhindert mechanisches Prellen vollständig."
        ],
        "hint": "Überlege, welches Potential bei offenem Schalter ohne Widerstand anliegt.",
        "explain": "Ein Ruhepegel stabilisiert den offenen Eingang. Mechanische Kontaktwechsel erfordern zusätzliches Entprellen."
      }
    ]
  },
  "it-technik/prellen": {
    "cases": {
      "Prellen": "Beim Schließen eines mechanischen Tasters entstehen in Millisekunden mehrere Kontaktwechsel.",
      "Entprellzeit": "Ein neuer Pegel muss erst 25 ms unverändert bleiben. Was beschreiben diese 25 ms?",
      "Rohzustand": "Wie heißt der unmittelbar eingelesene Tasterwert vor jeder Filterung?",
      "Flanke": "Welchen einzelnen Übergang erkennt der Zähler beim Wechsel von LOW nach HIGH?",
      "Nicht blockierend": "Der Taster wird zeitgesteuert geprüft, während das Display weiter aktualisiert wird. Wie arbeitet das Programm?"
    },
    "tasks": [
      {
        "prompt": "Ein neuer Tasterpegel gilt nach 20 ms Stabilität. Der letzte Wechsel war bei 107 ms. Wann darf er frühestens übernommen werden?",
        "choices": [
          "127 ms",
          "120 ms",
          "107 ms",
          "87 ms"
        ],
        "hint": "Beginne die Wartezeit nach der letzten Pegeländerung.",
        "explain": "Die Frist beginnt nach dem letzten Wechsel, also 107 + 20 = 127 ms."
      },
      {
        "prompt": "Eine lange Taste zählt bei jeder Schleifenrunde erneut. Was soll der Zähler nach dem Entprellen erfassen?",
        "choices": [
          "Nur den Übergang von losgelassen zu gedrückt",
          "Jedes Lesen desselben Pegels",
          "Beide Flanken jeweils als neuen Tastendruck"
        ],
        "hint": "Unterscheide eine Änderung des Zustands vom dauerhaft gehaltenen Zustand.",
        "explain": "Eine einzelne aktive Flanke steht für den Beginn eines Tastendrucks."
      }
    ]
  },
  "it-technik/baud": {
    "cases": {
      "Baudrate": "Das Messgerät zeigt 4800 Symbole je Sekunde. Welche Größe misst es?",
      "Bitrate": "Jedes Symbol trägt zwei Bits. Welche Größe erhältst du durch Verdoppeln der Symbolrate?",
      "UART": "Welcher Schnittstellenbaustein verarbeitet asynchrone serielle Rahmen ohne eigene Taktleitung?",
      "8N1": "Welche Kurzschreibweise passt zu acht Datenbits, keinem Prüfbit und einem Stoppbit?",
      "TX / RX": "Welche Anschlüsse müssen zwischen zwei passenden Geräten jeweils vom Sender zum Empfänger führen?"
    },
    "tasks": [
      {
        "prompt": "UART mit 8N1 und einem Startbit. Wie viele Leitungsbits braucht ein vollständiges Zeichen?",
        "choices": [
          "10",
          "8",
          "9",
          "11"
        ],
        "hint": "Zähle auch die Leitungsbits vor und nach dem Nutzinhalt mit.",
        "explain": "Ein Startbit, acht Datenbits und ein Stoppbit ergeben zehn Bits. Ein Paritätsbit entfällt."
      },
      {
        "prompt": "Eine binäre UART sendet bei 9600 bit/s durchgehend in 8N1 mit einem Startbit. Wie viele Nutzzeichen pro Sekunde sind maximal möglich?",
        "choices": [
          "960",
          "1200",
          "9600",
          "480"
        ],
        "hint": "Bestimme erst die Länge eines ganzen Rahmens und teile dann die Bitrate durch diese Länge.",
        "explain": "Ein Zeichen benötigt zehn Leitungsbits. 9600 ÷ 10 ergibt 960 Zeichen pro Sekunde."
      },
      {
        "prompt": "Im Sketch steht Serial.begin(115200), der Monitor steht auf 9600. Was prüfst du bei unleserlichen Zeichen zuerst?",
        "choices": [
          "Monitor auf 115200 stellen und Testzeile senden",
          "Monitor auf 57600 stellen",
          "Zahl der Datenbits verdoppeln"
        ],
        "hint": "Vergleiche die Einstellung auf der sendenden Seite mit der am Empfang.",
        "explain": "Die eingestellten Übertragungsgeschwindigkeiten müssen übereinstimmen."
      },
      {
        "prompt": "Eine Übertragung codiert zwei Bits je Symbol. Was ergibt sich bei 2400 Baud?",
        "choices": [
          "4800 bit/s",
          "1200 bit/s",
          "2400 bit/s",
          "9600 bit/s"
        ],
        "hint": "Welchen Informationsgehalt hat ein einzelnes Symbol in diesem Beispiel?",
        "explain": "2400 Symbole pro Sekunde mal zwei Bits je Symbol ergeben 4800 Bit pro Sekunde."
      },
      {
        "prompt": "Wie viele Datenbits enthält ein Rahmen in 7E1?",
        "choices": [
          "7",
          "8",
          "9",
          "10"
        ],
        "hint": "Trenne in der Schreibweise die Felder für Nutzdaten, Parität und Abschluss.",
        "explain": "Die erste Zahl zählt ausschließlich Datenbits. E steht für gerade Parität, die letzte 1 für ein Stoppbit."
      },
      {
        "prompt": "Eine Datei enthält 1152 Byte. Pro Byte werden zehn Leitungsbits gesendet. Wie lange dauert es ohne Pausen bei 115200 bit/s?",
        "choices": [
          "100 ms",
          "10 ms",
          "1 s",
          "80 ms"
        ],
        "hint": "Rechne die gesamte Datei in Leitungsbits um und teile durch die Bitrate.",
        "explain": "1152 × 10 = 11520 Bits. Geteilt durch 115200 bit/s ergibt das 0,1 Sekunden."
      },
      {
        "prompt": "Beide Geräte verwenden dieselbe Baudrate. Der Sender sendet 8E1, der Empfänger erwartet 8N1. Was unterscheidet sich?",
        "choices": [
          "Die Verwendung eines Paritätsbits",
          "Die Zahl der Nutzbits",
          "Die Zahl der Stoppbits"
        ],
        "hint": "Vergleiche die beiden Rahmenformate Zeichen für Zeichen.",
        "explain": "E steht für gerade Parität. N bedeutet, dass kein Paritätsbit übertragen wird."
      }
    ]
  },
  "it-technik/wlan": {
    "cases": {
      "SSID": "Welchen Netznamen trägt der Sketch beim Verbindungsaufbau ein?",
      "Station": "Der ESP32 meldet sich als gewöhnlicher WLAN-Client am Schulnetz an. Welche Rolle hat er?",
      "Access Point": "Der ESP32 bietet selbst ein Funknetz an, mit dem sich das Handy verbindet. Welche Rolle hat er?",
      "RSSI": "Welche Empfangskenngröße liefert im Beispiel einen Wert von −71 dBm?",
      "Reconnect": "Nach einer Unterbrechung versucht das Gerät erneut, sich mit dem bekannten Netz zu verbinden."
    },
    "tasks": [
      {
        "prompt": "Der ESP32 hat eine gültige IP. Eine MQTT-Verbindung scheitert trotzdem. Was prüfst du als Nächstes?",
        "choices": [
          "Adresse und Erreichbarkeit des Brokers",
          "Nur die serielle Baudrate",
          "Nur die lokale WLAN-Kanalnummer"
        ],
        "hint": "Unterscheide die lokale Netzverbindung vom Zugang zum Broker.",
        "explain": "Eine WLAN-Verbindung garantiert noch keine Verbindung zum Anwendungsdienst."
      },
      {
        "prompt": "Ein Sketch wartet endlos auf das WLAN und misst nichts mehr. Was verbessert das Verhalten?",
        "choices": [
          "Verbindungsversuch zeitlich begrenzen und später erneut versuchen",
          "Noch länger in derselben Schleife warten",
          "Alle Messungen in die Warteschleife sperren"
        ],
        "hint": "Überlege, wie lange eine einzelne Aufgabe die Verarbeitung blockieren darf.",
        "explain": "Ein Zeitlimit lässt das Programm andere Aufgaben weiter bearbeiten."
      }
    ]
  },
  "it-technik/mqtt": {
    "cases": {
      "Broker": "Der zentrale Vermittler nimmt Nachrichten entgegen und verteilt sie an passende Abonnenten.",
      "Publisher": "Ein Sensor sendet seinen Messwert an den Vermittler. Welche Rolle hat er dabei?",
      "Subscriber": "Ein Dashboard abonniert die Temperaturmeldungen. Welche Rolle hat es dabei?",
      "Topic": "Wie heißt der Pfad halle/raum3/temperatur bei MQTT?",
      "QoS": "Welche Einstellung unterscheidet Zustellstufen wie „höchstens einmal“ und „mindestens einmal“?",
      "Retained": "Ein neues Abonnement soll den letzten hinterlegten Wert sofort erhalten. Welche Nachrichtenoption hilft?"
    },
    "tasks": [
      {
        "prompt": "Ein Dashboard abonniert exakt raum/1/temp. Welche Nachricht erhält es ohne weitere Abonnements?",
        "choices": [
          "raum/1/temp",
          "raum/1/Temp",
          "raum/2/temp",
          "raum/1/temp/status"
        ],
        "hint": "Vergleiche die Topic-Ebenen und die Groß- und Kleinschreibung genau.",
        "explain": "Der exakte Topic-Name einschließlich Groß- und Kleinschreibung muss übereinstimmen."
      },
      {
        "prompt": "QoS 1 kann eine Nachricht erneut zustellen. Wie vermeidest du, dass ein einzelner Messvorgang doppelt gezählt wird?",
        "choices": [
          "Ereignis-ID speichern und bereits verarbeitete IDs erkennen",
          "Jede Nachricht zweimal addieren",
          "Den Topic-Namen immer gleich lassen"
        ],
        "hint": "Woran kann der Empfänger eine bereits bearbeitete Nachricht erkennen?",
        "explain": "Die Anwendung kann Wiederholungen am selben Ereignisschlüssel erkennen."
      }
    ]
  },
  "pug/struktur": {
    "cases": {
      "Grundgesetz": "In welchem Dokument findest du Artikel 20 als Teil der deutschen Verfassung?",
      "Demokratieprinzip": "Die Staatsgewalt wird durch das Volk legitimiert. Welches Staatsstrukturprinzip ist das?",
      "Sozialstaat": "Der Staat übernimmt Verantwortung für soziale Sicherung. Welches Prinzip ist gemeint?",
      "Bundesstaat": "Bund und Länder haben eigene staatliche Zuständigkeiten.",
      "Republik": "Das Staatsoberhaupt erhält sein Amt nicht durch Erbfolge. Welches Staatsprinzip passt?",
      "Rechtsstaat": "Eine Behörde muss sich an geltendes Recht halten und ihre Entscheidung ist gerichtlich überprüfbar."
    },
    "tasks": [
      {
        "prompt": "Ein Gericht prüft, ob eine Behörde bei einem Bescheid das Gesetz beachtet hat. Welches Prinzip erklärt diese Überprüfung?",
        "choices": [
          "Rechtsstaatlichkeit",
          "Monarchie",
          "Freie Preisbildung"
        ],
        "hint": "Welche staatliche Aufgabe ist die unabhängige Kontrolle einer Entscheidung?",
        "explain": "Staatliches Handeln ist an Recht gebunden und kann gerichtlich überprüft werden."
      }
    ]
  },
  "pug/demo": {
    "cases": {
      "Volkssouveränität": "Von wem alle Staatsgewalt ausgeht, wird mit welchem Prinzip beschrieben?",
      "Wahl": "Bürgerinnen und Bürger bestimmen durch ihre Stimmen die Zusammensetzung eines Parlaments.",
      "Mehrheitsprinzip": "Ein Beschluss benötigt im Beispiel mehr Ja- als Nein-Stimmen. Welches Entscheidungsprinzip gilt?",
      "Minderheitenschutz": "Auch die unterlegene Gruppe darf ihre politischen Rechte weiter ausüben.",
      "Opposition": "Wie nennt man die parlamentarischen Kräfte außerhalb der Regierungsmehrheit, die alternative Vorschläge vertreten?",
      "Meinungsfreiheit": "Ein Bürger äußert öffentlich sachliche Kritik an der Regierung. Welche Freiheit nutzt er?"
    },
    "tasks": [
      {
        "prompt": "Eine Abstimmung endet mit 31 Ja- und 29 Nein-Stimmen. Es zählt die einfache Mehrheit der abgegebenen Ja- und Nein-Stimmen. Was folgt?",
        "choices": [
          "Der Vorschlag ist angenommen, Minderheitenrechte bleiben bestehen.",
          "Die Minderheit verliert ihr Rederecht.",
          "Der Vorschlag braucht zwingend Einstimmigkeit."
        ],
        "hint": "Vergleiche die gültigen Stimmen für und gegen den Vorschlag.",
        "explain": "Mehr Ja- als Nein-Stimmen genügen unter der genannten Regel. Die Abstimmung beseitigt keine Grundrechte."
      }
    ]
  },
  "pug/direkt": {
    "cases": {
      "Repräsentation": "Gewählte Abgeordnete treffen für die Bevölkerung Entscheidungen. Welches Prinzip ist das?",
      "Mandat": "Wie heißt der Auftrag, den eine gewählte Abgeordnete erhält?",
      "Parlament": "In welchem gewählten Organ werden Bundesgesetze beraten und beschlossen?",
      "Sachabstimmung": "Die Frage auf dem Stimmzettel betrifft eine Maßnahme statt einer Person. Welche Abstimmungsart ist das allgemein?",
      "Bürgerbegehren": "Eine Gruppe sammelt Unterschriften, um eine kommunale Abstimmung zu beantragen. Wie heißt der Antrag?",
      "Volksentscheid": "Bei welcher direkten Entscheidung auf Landesebene stimmen Wahlberechtigte über einen Gesetzesvorschlag ab?"
    },
    "tasks": [
      {
        "prompt": "Was ist ein Beispiel für eine repräsentative Entscheidung?",
        "choices": [
          "Der gewählte Gemeinderat beschließt ein Bauvorhaben.",
          "Die Wahlberechtigten stimmen direkt über das Vorhaben ab.",
          "Alle Einwohner nehmen an einer unverbindlichen Umfrage teil."
        ],
        "hint": "Wer trifft hier die verbindliche Entscheidung?",
        "explain": "Bei der repräsentativen Entscheidung handeln gewählte Vertreter."
      }
    ]
  },
  "pug/gewalt": {
    "cases": {
      "Legislative": "Welcher Staatsgewalt ordnest du die Gesetzgebung zu?",
      "Exekutive": "Welcher der drei Staatsgewalten ist eine Landesregierung zuzuordnen?",
      "Judikative": "Ein unabhängiges Gericht entscheidet über eine Klage. Welcher Gewalt gehört es an?",
      "Kontrolle": "Abgeordnete verlangen Auskunft über eine Regierungsentscheidung. Welche Aufgabe erfüllen sie damit?",
      "Verwaltung": "Welche organisatorische Ebene bearbeitet im Rathaus konkrete Anträge und erlässt Bescheide?",
      "Gewaltenverschränkung": "Das Parlament wählt den Regierungschef. Wie heißt dieses Zusammenwirken verschiedener Gewalten?"
    },
    "tasks": [
      {
        "prompt": "Welche Zuordnung ist richtig?",
        "choices": [
          "Parlament beschließt, Verwaltung setzt um, Gericht prüft.",
          "Gericht beschließt Gesetze, Parlament vollzieht Urteile.",
          "Verwaltung entscheidet abschließend über jede Klage."
        ],
        "hint": "Überlege, wer Gesetze erlässt, wer sie anwendet und wer Streitfälle entscheidet.",
        "explain": "Die drei Aufgaben heißen Gesetzgebung, Vollziehung und Rechtsprechung."
      }
    ]
  },
  "pug/bericht": {
    "cases": {
      "Ausbildungsnachweis": "Wie heißt die fachliche Dokumentation der tatsächlich erlernten Tätigkeiten im offiziellen Sprachgebrauch?",
      "Berichtsheft": "Welche gebräuchliche Alltagsbezeichnung nutzt der Ausbilder für diese laufende Dokumentation?",
      "Unterweisung": "Eine Fachkraft zeigt dem Azubi Schritt für Schritt, wie ein Patchpanel aufgelegt wird.",
      "Ausbildungsplan": "Welches Dokument legt vorab fest, wann einzelne Lernbereiche im Betrieb vorgesehen sind?",
      "Elektronischer Nachweis": "Die Einträge werden in einem digitalen Portal geführt und dort bestätigt. Welche Form liegt vor?",
      "Zulassung": "Wie heißt die Entscheidung, dass die Voraussetzungen zur Prüfungsteilnahme erfüllt sind?"
    },
    "definitions": {
      "Ausbildungsnachweis": [
        "Offizielle Bezeichnung für die Dokumentation der erlernten Tätigkeiten.",
        "نام رسمی سند ثبت فعالیت‌های انجام‌شده در دورهٔ آموزش."
      ],
      "Berichtsheft": [
        "Gebräuchlicher Alltagsname für das Dokument, in dem Azubis ihre Tätigkeiten festhalten.",
        "نام رایج و روزمرهٔ دفتر ثبت فعالیت‌های کارآموزان."
      ]
    },
    "tasks": [
      {
        "prompt": "Im Ausbildungsnachweis steht nur „Netzwerk“. Welche zwei Angaben zeigen, was du tatsächlich gelernt hast?",
        "choices": [
          "Konfigurationsschritte und Ergebnis der Funktionsprüfung",
          "Inventarnummer und Standort des Rechners",
          "Beginn und Ende der Schicht"
        ],
        "hint": "Welcher Eintrag zeigt, was jemand selbst konkret gelernt oder erprobt hat?",
        "explain": "Tätigkeit und Kontrolle zeigen, was du gelernt hast. Ein Beispiel wäre „VLANs eingerichtet und die Erreichbarkeit je Port geprüft.“"
      }
    ]
  },
  "k12-server/serverdienst": {
    "cases": {
      "Serverdienst": "Wie nennt man die vom Rechner im Netz angebotene Funktion der Namensauflösung allgemein?",
      "Client": "Ein Laptop fordert eine Datei vom Netzlaufwerk an. Welche Rolle übernimmt er dabei?",
      "Dienstkonto": "Ein Hintergrundprozess benötigt eine eigene Identität für den Zugriff auf die Datenbank.",
      "Wartungsfenster": "Die IT plant das Update im abgesprochenen Zeitraum zwischen 20 und 21 Uhr.",
      "Berechtigung": "Wodurch darf eine angemeldete Person eine Datei lesen, aber nicht ändern?",
      "Funktionstest": "Nach der Einrichtung öffnet ein Testbenutzer tatsächlich die benötigte Freigabe. Was ist das?"
    },
    "tasks": [
      {
        "prompt": "Ein Dateidienst läuft laut Prozessliste. Welcher Test belegt den Nutzen für die Zielgruppe am besten?",
        "choices": [
          "Mit berechtigtem Testkonto vom Client eine Testdatei öffnen",
          "Nur den Server anpingen",
          "Nur die CPU-Auslastung ansehen"
        ],
        "hint": "Was würde ein berechtigter Nutzer im Alltag tatsächlich mit dem Dienst tun?",
        "explain": "Erst der Zugriff vom Client prüft den benötigten Dienst einschließlich Berechtigungen."
      }
    ]
  },
  "k12-server/virtualisierung": {
    "cases": {
      "Host": "Welches physische System stellt mehreren virtuellen Rechnern CPU und Arbeitsspeicher zur Verfügung?",
      "Hypervisor": "Welche Schicht verteilt die physischen Ressourcen auf virtuelle Rechner?",
      "VM": "Ein Gast besitzt eine virtuelle Festplatte und bootet einen eigenen Betriebssystemkern.",
      "Container": "Eine Anwendung ist isoliert verpackt und nutzt gemeinsam mit anderen den Kernel des Hosts.",
      "Snapshot": "Vor einem Update wird ein abhängiger Zwischenstand zum schnellen Zurücksetzen angelegt.",
      "Overcommitment": "Gastmaschinen erhalten zusammen mehr virtuellen Speicher zugesagt, als physisch vorhanden ist."
    },
    "tasks": [
      {
        "prompt": "Ein Host besitzt 32 GiB RAM. Vier VMs erhalten je 10 GiB zugesagt. Wie groß ist die Differenz zur physischen Kapazität ohne Hostbedarf?",
        "choices": [
          "8 GiB",
          "2 GiB",
          "10 GiB",
          "40 GiB"
        ],
        "hint": "Addiere die zugesagten Speichergrößen und vergleiche sie mit der Hardware.",
        "explain": "Die Zusagen ergeben 40 GiB. Das sind 8 GiB mehr als der physische Speicher."
      }
    ]
  },
  "k12-server/identitaet": {
    "cases": {
      "Authentifizierung": "Eine Mitarbeiterin weist ihre Identität mit einer Chipkarte nach.",
      "Autorisierung": "Nach erfolgreicher Anmeldung wird geprüft, ob sie den Ordner bearbeiten darf.",
      "Verzeichnisdienst": "Wo werden Konten und Gruppen für viele Rechner zentral verwaltet?",
      "Gruppe": "Alle Mitarbeitenden des Einkaufs erhalten Rechte über dieselbe Mitgliedschaft.",
      "Least Privilege": "Welche Regel begrenzt die Rechte eines Kontos auf die für die Aufgabe benötigten Befugnisse?",
      "Kontenlebenszyklus": "Wie heißt der gesamte Ablauf von der Einrichtung über Rollenwechsel bis zur Stilllegung eines Kontos?"
    },
    "tasks": [
      {
        "prompt": "Eine Mitarbeiterin wechselt vom Vertrieb in den Einkauf. Was gehört zur Rechteprüfung?",
        "choices": [
          "Alte Zugriffe überprüfen und unnötige entfernen, neue gezielt gewähren",
          "Alle bisherigen Rechte pauschal behalten",
          "Das Konto eines Kollegen übernehmen"
        ],
        "hint": "Welche bisherigen Rechte braucht die Person nach dem Wechsel noch?",
        "explain": "Beim Rollenwechsel müssen nicht mehr benötigte und neu benötigte Rechte gemeinsam betrachtet werden."
      }
    ]
  },
  "k12-server/automation": {
    "cases": {
      "Skript": "Eine Datei enthält die wiederholt auszuführenden Administrationsbefehle.",
      "Parameter": "Beim Start übergibst du den Namen der gewünschten Abteilung als veränderliche Eingabe.",
      "Validierung": "Die Eingabe wird vor jeder Änderung auf ein zulässiges Format geprüft.",
      "Idempotenz": "Ein zweiter identischer Lauf erzeugt weder neue Konten noch weitere Änderungen. Welche Eigenschaft ist das?",
      "Rückgabewert": "Das aufrufende Programm erhält nach dem Lauf den Statuscode 0.",
      "Protokoll": "Wo liest du nach, wann welche Konten geändert wurden?"
    },
    "tasks": [
      {
        "prompt": "Ein Skript soll denselben Ordner bei wiederholtem Aufruf nicht mehrfach anlegen. Was ist sinnvoll?",
        "choices": [
          "Vorher prüfen, ob der gewünschte Zustand schon besteht",
          "Bei jedem Lauf eine neue Nummer anhängen",
          "Alle anderen Ordner löschen"
        ],
        "hint": "Überlege, was bei einer zweiten Ausführung bereits existiert.",
        "explain": "Die Zustandsprüfung verhindert unerwünschte zusätzliche Änderungen."
      }
    ]
  },
  "k12-server/monitoring": {
    "cases": {
      "Messwert": "Das Monitoring erfasst um 10 Uhr eine Auslastung von 71 %. Was ist diese einzelne Beobachtung?",
      "Grenzwert": "Bei 85 % soll die Überwachung reagieren. Welche Funktion hat die Zahl 85?",
      "Alarm": "Eine automatische Warnmeldung erreicht den Bereitschaftsdienst.",
      "Trend": "Der Speicherverbrauch steigt seit vier Wochen jeden Tag leicht. Wie heißt diese Entwicklung?",
      "Verfügbarkeit": "Welche Kennzahl ergibt sich aus der nutzbaren Zeit im Verhältnis zur vereinbarten Gesamtzeit?",
      "Alarmmüdigkeit": "Das Team beachtet nach hunderten unnötigen Meldungen auch wichtige Warnungen kaum noch."
    },
    "tasks": [
      {
        "prompt": "Ein Dienst war in 100 vereinbarten Stunden 90 Minuten ausgefallen. Wie hoch war die Verfügbarkeit ohne weitere Ausnahmen?",
        "choices": [
          "98,5 %",
          "99,1 %",
          "90 %",
          "99,85 %"
        ],
        "hint": "Wandle zuerst alle Zeitangaben in dieselbe Einheit um.",
        "explain": "90 Minuten sind 1,5 Stunden. 98,5 von 100 Stunden waren nutzbar."
      }
    ]
  },
  "k12-server/backup": {
    "cases": {
      "Backup": "Ein zweites System bewahrt eine wiederherstellbare Kopie der Nutzdaten auf.",
      "Restore": "Du holst den versehentlich gelöschten Projektordner aus der Sicherung zurück.",
      "RPO": "Höchstens 15 Minuten an Änderungen dürfen verloren gehen. Welches Ziel beschreibt das?",
      "RTO": "Spätestens zwei Stunden nach Ausfall muss der Dienst wieder laufen. Welches Ziel ist das?",
      "Vollsicherung": "Jeden Sonntag werden alle ausgewählten Daten unabhängig vom letzten Lauf gesichert.",
      "Inkrementell": "Montags werden nur Änderungen seit dem letzten Sicherungslauf kopiert. Dienstags nur die seit Montag. Welches Verfahren ist das?"
    },
    "tasks": [
      {
        "prompt": "Sonntag Vollsicherung, Montag bis Mittwoch täglich inkrementell. Welche Stände brauchst du für Mittwochabend im klassischen Kettenmodell?",
        "choices": [
          "Sonntag sowie Montag, Dienstag und Mittwoch",
          "Nur Mittwoch",
          "Nur Sonntag und Mittwoch"
        ],
        "hint": "Eine inkrementelle Sicherung bezieht sich jeweils auf die vorherige Sicherung.",
        "explain": "Jede inkrementelle Sicherung enthält nur Änderungen seit dem vorherigen Sicherungslauf."
      },
      {
        "prompt": "Eine Sicherung erfolgt um 08:00 und 12:00 Uhr. Ausfall um 11:30 Uhr. Wie viel Arbeit fehlt schlimmstenfalls seit der letzten nutzbaren Kopie von 08:00 Uhr?",
        "choices": [
          "3 Stunden 30 Minuten",
          "30 Minuten",
          "4 Stunden 30 Minuten"
        ],
        "hint": "Bestimme die Zeit zwischen dem letzten erfolgreichen Sicherungspunkt und dem Ausfall.",
        "explain": "Die nächste Sicherung wurde noch nicht erstellt. Entscheidend ist die Zeit seit 08:00 Uhr."
      }
    ]
  },
  "k12-security/schutzziele": {
    "cases": {
      "Vertraulichkeit": "Ein Unbefugter liest die Gehaltsliste, ohne sie zu ändern. Welches Ziel ist verletzt?",
      "Integrität": "Der gespeicherte Rechnungsbetrag weicht nach einer unzulässigen Änderung vom Original ab.",
      "Verfügbarkeit": "Ein Ausfall verhindert den Zugriff auf das Bestellsystem. Welches Ziel ist betroffen?",
      "Schutzbedarf": "Die Abteilung stuft die Anforderungen an den Schutz ihrer Personaldaten als hoch ein. Was hat sie bewertet?",
      "Schaden": "Durch die Störung gehen Aufträge im Wert von 5000 Euro verloren. Was beziffert dieser Betrag?",
      "Schutzmaßnahme": "Die IT richtet eine zusätzliche Zugangskontrolle für den Serverraum ein. Wie heißt dieser Schritt allgemein?"
    },
    "tasks": [
      {
        "prompt": "Berechtigte können die Datei lesen, aber ein Preis wurde unbemerkt verändert. Welches Ziel ist unmittelbar verletzt?",
        "choices": [
          "Integrität",
          "Verfügbarkeit",
          "Vertraulichkeit"
        ],
        "hint": "Welches Schutzziel betrifft die Korrektheit gespeicherter Werte?",
        "explain": "Es geht um die Korrektheit des Inhalts. Die Datei ist weiterhin erreichbar."
      },
      {
        "prompt": "Eine Datei war für Unbefugte lesbar und wurde zusätzlich verändert. Welche zwei Ziele sind betroffen?",
        "choices": [
          "Vertraulichkeit und Integrität",
          "Nur Verfügbarkeit",
          "Nur Integrität"
        ],
        "hint": "Prüfe getrennt, wer die Datei lesen und wer sie verändern konnte.",
        "explain": "Mitlesen betrifft die Vertraulichkeit, Verändern die Integrität."
      }
    ]
  },
  "k12-security/risiko": {
    "cases": {
      "Bedrohung": "Ein möglicher Wassereinbruch gefährdet den Serverraum. Welcher Risikofaktor ist das äußere Ereignis?",
      "Schwachstelle": "Die Server stehen ungeschützt direkt auf dem Kellerboden. Welche Rolle spielt dieser Umstand?",
      "Eintrittswahrscheinlichkeit": "Ein Ausfall wird mit einer Chance von 5 % pro Jahr eingeschätzt. Was beschreibt die Zahl?",
      "Schadensausmaß": "Im schlimmsten betrachteten Fall würden Kosten von 80 000 Euro entstehen. Welche Größe wurde geschätzt?",
      "Restrisiko": "Auch mit einer zweiten Leitung könnten beide Wege gleichzeitig ausfallen. Wie heißt das verbleibende Risiko?",
      "Risikoakzeptanz": "Die verantwortliche Leitung entscheidet bewusst, ein kleines verbleibendes Risiko zu tragen."
    },
    "tasks": [
      {
        "prompt": "Risiko A hat 10 % Wahrscheinlichkeit und 5000 € Schaden, Risiko B 2 % und 50 000 €. Welches hat im einfachen Modell den höheren Erwartungswert?",
        "choices": [
          "B mit 1000 €",
          "A mit 5000 €",
          "Beide mit 500 €"
        ],
        "hint": "Berechne für jedes Risiko das Produkt aus Wahrscheinlichkeit und Auswirkung.",
        "explain": "Wahrscheinlichkeit mal Schaden ergibt für A 500 € und für B 1000 € im betrachteten Zeitraum."
      }
    ]
  },
  "k12-security/firewall": {
    "cases": {
      "Firewall": "Welche Komponente setzt Regeln für zulässige Netzwerkverbindungen zwischen zwei Bereichen durch?",
      "Quelle": "Im Paket vom Laptop zum Webserver ist der Laptop der Absender. Welches Regelfeld enthält seine IP?",
      "Ziel": "Welches Regelfeld enthält im ausgehenden Paket die Adresse des angesprochenen Webservers?",
      "Port": "Welche Art von Angabe ist die Zahl 443 hinter TCP?",
      "Stateful Inspection": "Eine Antwort wird einer bereits zugelassenen Verbindung zugeordnet. Welche Filtertechnik berücksichtigt diesen Zustand?",
      "Segmentierung": "Gäste, Produktion und Verwaltung werden in getrennte Netzbereiche aufgeteilt. Welche Maßnahme ist das?"
    },
    "tasks": [
      {
        "prompt": "Nur der interne Webdienst des angegebenen Servers soll über HTTPS per TCP erreichbar sein. Welche Regel passt am engsten?",
        "choices": [
          "Freigegebene Clients zum Webserver auf TCP-Zielport 443",
          "Alle Clients zu allen Servern auf allen Ports",
          "Nur Anfragen mit TCP-Quellport 443"
        ],
        "hint": "Achte auf Richtung, beteiligte Systeme und die Rolle des Dienstports.",
        "explain": "Der Dienst lauscht am Zielport. Die Regel begrenzt zusätzlich die beteiligten Systeme."
      }
    ]
  },
  "k12-security/kryptografie": {
    "cases": {
      "Symmetrisch": "Beide Seiten verwenden für die Datenverschlüsselung und Entschlüsselung dasselbe Geheimnis. Welche Verfahrensart ist das?",
      "Asymmetrisch": "Ein Verfahren arbeitet mit einem öffentlichen und einem privaten Schlüssel. Welche Verfahrensart liegt vor?",
      "Hashwert": "Ein Download wird mit einem vertrauenswürdig veröffentlichten Prüfwert verglichen. Wie heißt dieser berechnete Wert?",
      "Digitale Signatur": "Der Hersteller bestätigt eine Datei so, dass sich Ursprung und Unverändertheit mit seinem öffentlichen Schlüssel prüfen lassen. Was hat er erstellt?",
      "Privater Schlüssel": "Welcher Teil eines Schlüsselpaares muss beim Unterzeichner geheim bleiben?",
      "Zertifikat": "Welches digital bestätigte Dokument verbindet einen öffentlichen Schlüssel mit einer Identität?"
    },
    "tasks": [
      {
        "prompt": "Eine Datei und ihr Prüfwert stammen beide aus derselben unbekannten Quelle. Was belegt ein übereinstimmender Hash allein?",
        "choices": [
          "Die Datei passt zum vorliegenden Prüfwert.",
          "Der Herausgeber ist sicher bekannt.",
          "Die Datei ist verschlüsselt."
        ],
        "hint": "Wer könnte sowohl die Datei als auch den mitgelieferten Vergleichswert verändert haben?",
        "explain": "Für eine Aussage zur Herkunft brauchst du eine vertrauenswürdige Referenz oder eine verifizierte Signatur."
      }
    ]
  },
  "k12-security/patch": {
    "cases": {
      "Patch": "Der Hersteller liefert eine konkrete Korrektur für einen Programmfehler aus.",
      "Inventar": "Wo prüfst du, welche Geräte noch die betroffene Version verwenden?",
      "Pilotgruppe": "Zunächst erhalten nur zehn repräsentative Arbeitsplätze das Update. Wie heißt diese Auswahl?",
      "Rollback": "Nach einer Störung wird die zuvor getestete Version wiederhergestellt.",
      "Abhängigkeit": "Die neue Anwendung benötigt vorab eine bestimmte Bibliotheksversion. Was ist das für eine Beziehung?",
      "Change": "Wie heißt der formell geplante und freigegebene Änderungsvorgang im Servicemanagement?"
    },
    "tasks": [
      {
        "prompt": "Nach dem Update der Pilotgruppe scheitert eine Kernfunktion. Was ist vor dem breiten Rollout sinnvoll?",
        "choices": [
          "Verteilung pausieren, Fehler bewerten und Rückweg prüfen",
          "Sofort überall installieren",
          "Die Testprotokolle verwerfen"
        ],
        "hint": "Die Pilotphase soll Folgeschäden für weitere Geräte begrenzen.",
        "explain": "Die begrenzte Pilotgruppe soll Auswirkungen sichtbar machen, solange nur wenige Systeme betroffen sind."
      }
    ]
  },
  "k12-security/notfall": {
    "cases": {
      "Vorfall": "Eine Meldung weist auf einen möglichen Verlust vertraulicher Daten hin. Wie ordnest du das Ereignis ein?",
      "Meldeweg": "Welche Festlegung sagt, wen der Service Desk im Verdachtsfall benachrichtigt?",
      "Eindämmung": "Ein betroffenes Gerät wird nach Abstimmung isoliert, damit sich der Schaden nicht ausbreitet. Was ist das Ziel?",
      "Notfallplan": "Wo stehen vorab Rollen, Ersatzverfahren und Prioritäten bei einem schweren Ausfall?",
      "Wiederanlauf": "Nach der Freigabe gehen geprüfte Systeme in festgelegter Reihenfolge wieder in Betrieb.",
      "Nachbereitung": "Nach der Störung untersucht das Team den Ablauf und verbessert die Verfahren. Welche Phase ist das?"
    },
    "tasks": [
      {
        "prompt": "Eine Störung ist gemeldet und der Schaden eingedämmt. Was ist vor der Rückgabe an die Nutzer wichtig?",
        "choices": [
          "Wiederhergestellte Dienste und Zugriffe kontrolliert testen",
          "Nur den Startzeitpunkt der Dienste protokollieren",
          "Ungeprüft alle Zugriffe freigeben"
        ],
        "hint": "Welche Informationen braucht das Team, um die Ursache nachvollziehen zu können?",
        "explain": "Ein gestarteter Dienst kann weiterhin fehlerhaft sein. Prüfe die fachliche Funktion und die Berechtigungen."
      }
    ]
  },
  "k12-projekt/anforderungen": {
    "cases": {
      "Ist-Zustand": "Die Analyse zeigt, dass derzeit alle Tickets per Mail eingehen.",
      "Soll-Zustand": "Künftig sollen alle Standorte mit einem gemeinsamen Ticketsystem arbeiten. Welches Gesamtbild beschreibt das?",
      "Funktionale Anforderung": "„Das System versendet eine Eingangsbestätigung.“ Welche Anforderungsart beschreibt das Verhalten?",
      "Qualitätsanforderung": "„Die Suche soll auch unter Last schnell reagieren.“ Welche Anforderungsart beschreibt die Güte?",
      "Rahmenbedingung": "Das Projekt muss mit dem bereits vorhandenen Server auskommen. Was begrenzt die Lösung?",
      "Abnahmekriterium": "Vorab wird festgelegt, dass die Abnahme nur bei zehn erfolgreich importierten Testkonten erfolgt. Welche Rolle spielt diese Grenze?"
    },
    "tasks": [
      {
        "prompt": "Welche Anforderung ist unter definierten Testbedingungen messbar?",
        "choices": [
          "95 von 100 Abfragen dauern höchstens zwei Sekunden.",
          "Die Suche ist komfortabel.",
          "Die Suche ist ziemlich schnell."
        ],
        "hint": "Welche der Aussagen lässt sich unter gleichen Bedingungen wiederholt testen?",
        "explain": "Anzahl, Messgröße und Zeitgrenze erlauben eine eindeutige Prüfung."
      },
      {
        "prompt": "Ein Ziel lautet „Die Anmeldung soll schneller werden“. Welche Rückfrage klärt die Abnahme am besten?",
        "choices": [
          "Welche maximale Anmeldezeit gilt bei welcher Last?",
          "Welche Programmiersprache wird verwendet?",
          "Wann wurde der alte Server gekauft?"
        ],
        "hint": "Welche messbare Größe und welcher Grenzwert fehlen noch?",
        "explain": "Messgrenze und Testbedingungen machen den Erfolg überprüfbar."
      }
    ]
  },
  "k12-projekt/varianten": {
    "cases": {
      "Variante": "Cloudbetrieb und Eigenbetrieb sind zwei mögliche Lösungswege. Wie heißt jeder einzelne Weg im Vergleich?",
      "Muss-Kriterium": "Die Lösung muss zwingend mit dem vorhandenen Verzeichnisdienst funktionieren. Welches Kriterium schließt ungeeignete Angebote aus?",
      "Gewicht": "Für die Zuverlässigkeit werden 40 % der Gesamtwertung festgelegt. Was ist dieser Anteil?",
      "Bewertungsskala": "Das Team definiert vorab die Bedeutung der Punkte 0 bis 5. Was wird festgelegt?",
      "Nutzwert": "Wie heißt die Summe der gewichteten Einzelbewertungen einer Lösung?",
      "Sensitivität": "Das Team verändert die Gewichtung leicht und beobachtet, ob der Sieger wechselt. Welche Eigenschaft der Entscheidung prüft es?"
    },
    "tasks": [
      {
        "prompt": "Eine Variante erhält 4 Punkte für Qualität mit 60 % und 2 für Kosten mit 40 %. Wie hoch ist der gewichtete Wert?",
        "choices": [
          "3,2",
          "3,0",
          "2,8",
          "6,0"
        ],
        "hint": "Gewichte beide Punktzahlen einzeln und addiere erst danach.",
        "explain": "4 × 0,6 + 2 × 0,4 = 2,4 + 0,8 = 3,2."
      }
    ]
  },
  "k12-projekt/planung": {
    "cases": {
      "Arbeitspaket": "„Zehn Testkonten anlegen“ erhält einen Verantwortlichen und ein definiertes Ergebnis. Was entsteht?",
      "Aufwand": "Zwei Personen arbeiten jeweils drei Stunden. Welche Größe beträgt sechs Personenstunden?",
      "Dauer": "Die beiden arbeiten parallel von 9 bis 12 Uhr. Welche Größe beträgt drei Stunden?",
      "Abhängigkeit": "Die Migration kann erst nach der Freigabe der Tests beginnen. Welche Beziehung besteht?",
      "Meilenstein": "„Testphase freigegeben“ markiert einen wichtigen Zeitpunkt im Terminplan.",
      "Plan-Ist-Vergleich": "Für die Einrichtung waren zehn Stunden vorgesehen, tatsächlich waren es zwölf. Wie heißt diese Gegenüberstellung?"
    },
    "tasks": [
      {
        "prompt": "Aufgabe A dauert 2 Tage. Danach laufen B mit 3 Tagen und C mit 5 Tagen parallel. Nach beiden folgt D mit 1 Tag. Gesamtdauer ohne Puffer?",
        "choices": [
          "8 Tage",
          "11 Tage",
          "6 Tage",
          "7 Tage"
        ],
        "hint": "Zeichne zwei parallele Balken ab dem Ende von A. Wann ist der letzte beendet?",
        "explain": "Nach A bestimmt der längere Parallelzweig den Termin. 2 + 5 + 1 = 8."
      }
    ]
  },
  "k12-projekt/wirtschaft": {
    "cases": {
      "Investition": "Die Firma kauft einmalig einen neuen Server für das Projekt.",
      "Betriebskosten": "Strom, Support und Wartung fallen jedes Jahr an. Welche Kostenart ist das?",
      "Stundensatz": "Eine Technikerstunde wird mit 60 Euro kalkuliert. Was sind die 60 Euro pro Stunde?",
      "Netto-Einsparung": "Von der jährlichen Bruttoersparnis ziehst du die neuen laufenden Kosten ab. Was bleibt?",
      "Amortisationszeit": "Nach drei Jahren decken die kumulierten Einsparungen den Kaufpreis. Was sind diese drei Jahre?",
      "TCO": "Welche Kenngröße umfasst Anschaffung und laufende Kosten über die gesamte betrachtete Nutzungsdauer?"
    },
    "tasks": [
      {
        "prompt": "Anschaffung 3600 €, jährliche Ersparnis 1500 €, zusätzliche Jahreskosten 300 €. Wann ist die Investition im einfachen Modell zurückverdient?",
        "choices": [
          "Nach 3 Jahren",
          "Nach 2,4 Jahren",
          "Nach 12 Jahren",
          "Nach 2 Jahren"
        ],
        "hint": "Bestimme zuerst die jährliche Nettoersparnis.",
        "explain": "Netto bleiben jährlich 1200 €. 3600 ÷ 1200 ergibt drei Jahre."
      },
      {
        "prompt": "Variante A kostet 3000 € plus 400 € jährlich, B kostet 2000 € plus 800 € jährlich. Was ist über drei Jahre ohne weitere Kosten günstiger?",
        "choices": [
          "A um 200 €",
          "B um 1000 €",
          "Beide gleich teuer"
        ],
        "hint": "Berechne für jede Variante den Anschaffungspreis plus die Kosten über die gesamte Laufzeit.",
        "explain": "A kostet 4200 €, B kostet 4400 €. Der niedrigere Kaufpreis allein entscheidet nicht."
      }
    ]
  },
  "k12-projekt/test": {
    "cases": {
      "Testfall": "Was entsteht, wenn du Startbedingungen, Eingaben, Schritte und das erwartete Ergebnis zusammen beschreibst?",
      "Voraussetzung": "Vor Beginn des Tests muss ein Gastkonto eingerichtet sein. Welche Rolle spielt dies im Testablauf?",
      "Testdaten": "Für den Import verwendest du 50 erfundene Kundensätze. Wie heißt dieses Material?",
      "Negativtest": "Du gibst absichtlich ein ungültiges Datum ein und erwartest eine Ablehnung.",
      "Soll-Ergebnis": "Wie heißt die bereits vor der Durchführung aufgeschriebene erwartete Systemreaktion?",
      "Abnahmeprotokoll": "Wo halten Auftraggeber und Projektteam fest, ob die Ergebnisse akzeptiert wurden und welche Mängel bleiben?"
    },
    "tasks": [
      {
        "prompt": "Ein unberechtigter Gast erhält wie vorgesehen „Zugriff verweigert“. Wie bewertest du den Test?",
        "choices": [
          "Bestanden, weil die erwartete Sperre greift",
          "Fehlgeschlagen, weil eine Meldung erschien",
          "Nicht auswertbar, weil der Gast fehlt"
        ],
        "hint": "Vergleiche das tatsächliche Ergebnis mit dem erwarteten Verhalten bei fehlenden Rechten.",
        "explain": "Beim Negativtest ist die erwartete Ablehnung das Soll-Ergebnis."
      }
    ]
  },
  "k12-projekt/dokumentation": {
    "cases": {
      "Technische Dokumentation": "Die IT benötigt Netzplan, Portbelegung und Schritte zur Wiederherstellung. Welches Dokument hilft?",
      "Benutzeranleitung": "Mitarbeitende brauchen eine verständliche Schrittfolge zum ersten Anmelden. Was schreibst du?",
      "Übergabe": "Betrieb und Projektteam übertragen die Verantwortung für das fertige System. Wie heißt dieser Vorgang?",
      "Einweisung": "Eine Fachkraft zeigt dem Kunden am Bildschirm, wie er einen Bericht erzeugt.",
      "Projektbewertung": "Das Team vergleicht nach Abschluss Ziele, Termine und tatsächliche Kosten. Was führt es durch?",
      "Lessons Learned": "Welche Sammlung enthält übertragbare Erkenntnisse für das nächste Projekt?"
    },
    "tasks": [
      {
        "prompt": "Die IT hat den technischen Netzplan. Die Anwender können sich noch nicht anmelden. Welche Ergänzung hilft ihnen unmittelbar?",
        "choices": [
          "Kurzanleitung zum Anmelden mit einer Einweisung",
          "Eine zweite Liste aller Switchports",
          "Nur die Einkaufskalkulation"
        ],
        "hint": "Welche konkreten Schritte muss eine neue Benutzerin selbst durchführen?",
        "explain": "Die Dokumentation muss zur Aufgabe der Zielgruppe passen."
      }
    ]
  },
  "ihk-methoden/uml": {
    "cases": {
      "Modell": "Du zeichnest nur die für die Fragestellung wichtigen Teile des realen Ablaufs. Was entsteht?",
      "Aktion": "Ein abgerundetes Rechteck enthält „Ticket zuweisen“. Wie heißt dieser Schritt in einem Aktivitätsdiagramm?",
      "Bedingung": "An einer ausgehenden Kante steht [vollständig]. Was bedeutet diese Beschriftung?",
      "Startknoten": "Ein ausgefüllter Kreis markiert, wo die Aktivität beginnt.",
      "Entscheidungsknoten": "Eine Raute verzweigt den Ablauf abhängig vom Prüfergebnis. Wie heißt dieser Knoten?"
    },
    "extra": {
      "Startknoten": [
        "Kennzeichnet den Beginn des Ablaufs.",
        "نشان‌دهندهٔ آغاز جریان"
      ],
      "Entscheidungsknoten": [
        "Wählt anhand von Bedingungen einen weiteren Pfad.",
        "انتخاب مسیر بعدی براساس شرط"
      ]
    },
    "tasks": [
      {
        "prompt": "In einem UML-Aktivitätsdiagramm soll je nach Prüfergebnis nur ein Zweig laufen. Was passt?",
        "choices": [
          "Entscheidung mit den Bedingungen [gültig] und [ungültig]",
          "Start zweier paralleler Pflichtaufgaben",
          "Zwei unbeschriftete Endknoten ohne Prüfung"
        ],
        "hint": "Überlege, ob mehrere Pfade gleichzeitig aktiv sein dürfen.",
        "explain": "Die Bedingungen schließen sich gegenseitig aus und wählen genau einen Weg."
      }
    ]
  },
  "ihk-methoden/bpmn": {
    "cases": {
      "Ereignis": "Ein Kreis markiert den Eingang einer Bestellung. Welche Elementart ist das?",
      "Gateway": "Eine Raute entscheidet zwischen Genehmigen und Ablehnen. Welcher BPMN-Baustein ist das?",
      "Nachrichtenfluss": "Welche Verbindung zeigt, dass zwei getrennte Teilnehmer-Pools eine Bestätigung austauschen?",
      "Sequenzfluss": "Ein durchgezogener Pfeil führt im selben Pool von Prüfen zu Bearbeiten.",
      "Lane": "Der Pool ist in waagerechte Zuständigkeitsbereiche für Vertrieb und Lager geteilt. Wie heißt ein solcher Bereich?"
    },
    "extra": {
      "Sequenzfluss": [
        "Verbindet Schritte innerhalb eines Prozesses in einem Pool.",
        "نمایش ترتیب مراحل در یک فرایند داخل یک پول"
      ],
      "Lane": [
        "Unterteilung eines Pools nach Zuständigkeiten.",
        "تقسیم یک پول براساس مسئولیت‌ها"
      ]
    },
    "tasks": [
      {
        "prompt": "Zwei Abteilungen stehen in getrennten Lanes desselben Pools. Welche Verbindung beschreibt den nächsten Arbeitsschritt?",
        "choices": [
          "Sequenzfluss über die Lane-Grenze",
          "Nachrichtenfluss innerhalb desselben Pools",
          "Ein zweites Startereignis ohne Verbindung"
        ],
        "hint": "Bleiben beide Aktivitäten innerhalb der gleichen Prozessgrenze?",
        "explain": "Die Lanes gehören zum selben Prozess. Nachrichtenflüsse verbinden getrennte Teilnehmer."
      }
    ]
  },
  "ihk-methoden/ki": {
    "cases": {
      "Prompt": "Du gibst einem Sprachmodell Ziel, Kontext und gewünschtes Ausgabeformat. Wie heißt diese Eingabe?",
      "Halluzination": "Ein Modell nennt ein überzeugend klingendes Buch, das niemals erschienen ist.",
      "Validierung": "Du prüfst die erzeugte Aussage anhand des Originalhandbuchs. Welcher Arbeitsschritt ist das?",
      "Datenschutz": "Du entfernst vor der Eingabe die Kundennamen und privaten Kontaktdaten. Welches Thema steht dahinter?",
      "Trainingsdaten": "Welche Beispiele hat das Modell bereits beim Lernen zur Mustererkennung verwendet?"
    },
    "extra": {
      "Datenschutz": [
        "Verantwortungsvoller Umgang mit personenbezogenen Informationen.",
        "حفاظت از اطلاعات شخصی افراد"
      ],
      "Trainingsdaten": [
        "Beispiele, aus denen das Modell Muster gelernt hat.",
        "نمونه‌هایی که مدل الگوها را از آن‌ها آموخته است"
      ]
    },
    "tasks": [
      {
        "prompt": "Ein KI-Text verweist auf eine angebliche Handbuchstelle. Was ist ein belastbarer Nachweis?",
        "choices": [
          "Die betreffende Aussage im echten Handbuch der passenden Version finden",
          "Die gleiche KI mehrfach fragen",
          "Die Antwort nur länger formulieren lassen"
        ],
        "hint": "Überlege, wie sich die angegebene Fundstelle unabhängig nachprüfen lässt.",
        "explain": "Wiederholung ist keine unabhängige Bestätigung. Entscheidend ist der Abgleich mit der Originalquelle."
      },
      {
        "prompt": "Du möchtest mit einem externen KI-Dienst ein Supportbeispiel formulieren. Welche Eingabe vermeidet unnötige Kundendaten?",
        "choices": [
          "Ein anonymisiertes Beispiel mit erfundenen Testwerten",
          "Das vollständige unveränderte Kundenprofil",
          "Der echte Name zusammen mit der privaten Anschrift"
        ],
        "hint": "Welche Informationen dürfen den Betrieb verlassen und welche lassen sich durch Beispieldaten ersetzen?",
        "explain": "Ein synthetischer Fall kann die technische Frage abbilden, ohne Daten des Kunden weiterzugeben."
      }
    ]
  }
};
