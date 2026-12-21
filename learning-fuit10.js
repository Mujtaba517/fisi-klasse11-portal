'use strict';
// A chapter may include existing lessons. Preserve their keys so saved progress survives.
const FU10 = (() => {
 const c=CATALOG.find(x=>x.id==='k10-fuit');
 const chapters=[
  ['Grundbegriffe','مفاهیم پایه','geraete netzarten dienste netzplan topologien'],
  ['OSI','مدل OSI','osi schichten zuordnung'],
  ['Netzwerkgeräte','تجهیزات شبکه','nic mac duplex'],
  ['Repeater, Hub, Bridge, Switch','تکرارکننده، هاب، پل و سوئیچ','kopplung switching schleifen schutz'],
  ['Router','روتر','router domaenen'],
  ['Übungsaufgabe PT','تمرین Packet Tracer','pt simulation'],
  ['Verkabelung','کابل‌کشی','verkabelung rj45 kupfer lwl sfp poe planung'],
  ['IPv4','آدرس‌دهی IPv4','ipv4 maske'],
  ['Übungen IPv4','تمرین‌های IPv4','ipv4-uebung ip-praxis'],
  ['Spear Phishing','فیشینگ هدفمند','phishing'],
  ['WLAN','شبکهٔ بی‌سیم','wlan funk']
 ].map(([de,fa,keys],index)=>({de,fa,keys:keys.split(' '),extra:index>=7}));
 const references={
  lan:['Cisco · LAN','https://www.cisco.com/site/us/en/learn/topics/networking/what-is-a-lan-local-area-network.html'],
  osi:['IETF · RFC 1122','https://www.rfc-editor.org/rfc/rfc1122.html'],
  mac:['IETF · RFC 9542','https://www.rfc-editor.org/rfc/rfc9542.html'],
  sw:['Cisco · Ethernet Switching','https://www.cisco.com/c/en/us/support/docs/lan-switching/ethernet/12006-chapter22.html'],
  route:['IETF · RFC 1812','https://www.rfc-editor.org/rfc/rfc1812.html'],
  cable:['Cisco · Gigabit Ethernet SFP','https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/gigabit-ethernet-gbic-sfp-modules/datasheet-c78-366584.pdf'],
  power:['Cisco · Power over Ethernet','https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/guide-c07-744813.html'],
  ip:['IETF · RFC 1918','https://www.rfc-editor.org/rfc/rfc1918.html'],
  cidr:['IETF · RFC 4632','https://www.rfc-editor.org/rfc/rfc4632.html'],
  phishing:['Verbraucherzentrale · Phishing','https://www.verbraucherzentrale.de/wissen/digitale-welt/phishingradar/phishingmails-woran-sie-sie-erkennen-und-worauf-sie-achten-muessen-6073'],
  radio:['Cisco · Wireless RF','https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html'],
  dai:['Cisco · Dynamic ARP Inspection','https://www.cisco.com/c/en/us/support/docs/switches/lan-switch-software/222274-troubleshoot-dynamic-arp-inspection-dai.html'],
  wlan:['BSI · Gäste-WLAN','https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Publikationen/Broschueren/Wegweiser_Checklisten_Flyer/SfS-Anleitung_Gaeste_WLAN.pdf?__blob=publicationFile&v=9']
 };
 const images={
  "roles":{"de": "Gleichberechtigte PCs tauschen Daten aus. Ein Client fragt beim Server einen Dienst an.", "fa": "دو کامپیوتر هم‌نقش داده مبادله می‌کنند. کلاینت از سرور خدمات می‌خواهد.", "vector": true},
  "access":{"de": "Ein Gast sieht die Website, ein Partner das Extranet. Beschäftigte erreichen das Intranet über ein VPN.", "fa": "مهمان وب‌سایت و شریک کاری اکسترانت را می‌بیند. کارمند از راه VPN به شبکهٔ داخلی می‌رسد.", "vector": true},
  "osi-stack":{"de": "Beim Senden geht es von 7 nach 1, beim Empfangen von 1 nach 7.", "fa": "فرستنده از لایهٔ ۷ به ۱ می‌رود و گیرنده از ۱ به ۷.", "vector": true},
  "osi-map":{"de": "Sieben OSI-Schichten und ihre Zuordnung zu den vier TCP/IP-Ebenen", "fa": "ارتباط هفت لایهٔ OSI با چهار لایهٔ TCP/IP", "vector": true},
  "phone-model":{"de": "Am Telefon entscheidet die Person über den Inhalt. Die Übersetzung ändert die Sprache, das Telefon überträgt den Ton.", "fa": "شخص پیام را انتخاب می‌کند، مترجم زبان را تغییر می‌دهد و تلفن صدا را منتقل می‌کند.", "vector": true},
  "speaker-a":{"de": "Gesprächspartner A · Inhalt wählen", "fa": "طرف اول گفت‌وگو · انتخاب پیام", "src": "assets/fu10/speaker-a.jpg", "width": 535, "height": 494},
  "speaker-b":{"de": "Gesprächspartner B · Inhalt verstehen", "fa": "طرف دوم گفت‌وگو · درک پیام", "src": "assets/fu10/speaker-b.jpg", "width": 264, "height": 198},
  "translator-a":{"de": "Sprachmittlung auf der Senderseite", "fa": "ترجمه در سمت فرستنده", "src": "assets/fu10/translator-a.jpg", "width": 433, "height": 244},
  "translator-b":{"de": "Sprachmittlung auf der Empfängerseite", "fa": "ترجمه در سمت گیرنده", "src": "assets/fu10/translator-b.jpg", "width": 564, "height": 564},
  "phone-a":{"de": "Telefon auf der Senderseite", "fa": "تلفن فرستنده", "src": "assets/fu10/phone-a.jpg", "width": 500, "height": 500},
  "phone-b":{"de": "Telefon auf der Empfängerseite", "fa": "تلفن گیرنده", "src": "assets/fu10/phone-b.jpg", "width": 472, "height": 472},
  "encap":{"de": "TCP verpackt die Nutzdaten. Darum liegen IP-Paket und Ethernet-Rahmen.", "fa": "داده در قطعهٔ TCP قرار می‌گیرد. بستهٔ IP و قاب اترنت آن را در بر می‌گیرند.", "vector": true},
  "mac48":{"de": "Sechs Bytes einer global vergebenen MAC-Adresse im MA-L-Beispiel", "fa": "شش بایت آدرس مک با پیشوند سازنده در مثال MA-L", "vector": true},
  "mac-bits":{"de": "Im ersten Byte 02 ist U/L gesetzt und I/G bleibt 0. Die Adresse ist lokal und individuell.", "fa": "در بایت اول 02 بیت U/L یک و I/G صفر است. آدرس محلی و تکی است.", "vector": true},
  "gateway-check":{"de": "Gleiche die Änderung mit der Dokumentation ab. Auch ein Routertausch kann sie erklären.", "fa": "تغییر را با مستندات مقایسه کن. تعویض روتر هم می‌تواند دلیل آن باشد.", "vector": true},
  "lanrack":{"de": "Das kurze Patchkabel verbindet das Patchpanel oben mit dem Switch unten.", "fa": "پچ‌کابل کوتاه، پچ‌پنل بالا را به سوئیچ پایین وصل می‌کند.", "src": "assets/fu10/lanrack.webp", "width": 1536, "height": 1024, "ai": true},
  "poe-budget":{"de": "Vier Access Points und zwei Telefone belegen 94 von 100 Watt. Für 10 weitere Watt reicht die Reserve nicht.", "fa": "چهار اکسس‌پوینت و دو تلفن ۹۴ وات از ۱۰۰ وات را می‌گیرند. برای دستگاه ۱۰ واتی جای کافی نیست.", "vector": true},
  "octet":{"de": "Der Wert 192 im ersten Oktett entsteht aus 128 und 64.", "fa": "عدد ۱۹۲ در بخش اول آدرس از جمع ۱۲۸ و ۶۴ ساخته می‌شود.", "vector": true},
  "and26":{"de": "Letztes Oktett bei /26 · Nur die beiden linken Bits gehören noch zum Netz.", "fa": "در آخرین بایت با پیشوند ‎/26‎ فقط دو بیت سمت چپ به شبکه تعلق دارند.", "vector": true},
  "block27":{"de": "Ausschnitt aus dem letzten Oktett · .101 liegt zwischen Netzadresse .96 und Broadcast .127.", "fa": "بخشی از بایت آخر · آدرس ‎.101‎ بین آدرس شبکهٔ ‎.96‎ و برودکست ‎.127‎ است.", "vector": true},
  "two-lans":{"de": "Die beiden PCs liegen in verschiedenen /26-Netzen und brauchen einen Router.", "fa": "این دو کامپیوتر در دو شبکهٔ ‎/26‎ جدا قرار دارند و به روتر نیاز دارند.", "vector": true},
  "red-flags":{"de": "Warnzeichen bei einer Zahlungsanfrage · Prüfe die Änderung über einen unabhängigen Kontaktweg.", "fa": "نشانه‌های خطر در درخواست پرداخت · تغییر را از راه تماس مستقل بررسی کن.", "vector": true},
  "accesspoint":{"de": "Ein WLAN-Access-Point an der Zimmerdecke", "fa": "اکسس‌پوینت وای‌فای روی سقف کلاس", "src": "assets/fu10/accesspoint.webp", "width": 1536, "height": 1024, "ai": true},
  "roaming":{"de": "Beim Wechsel zwischen zwei Funkzellen kann die SSID gleich bleiben, die BSSID wechselt.", "fa": "هنگام جابه‌جایی بین دو محدودهٔ پوشش، نام شبکه می‌تواند ثابت بماند و BSSID تغییر می‌کند.", "vector": true},
  "vlan-path":{"de": "Das Gastnetz erlaubt Internetzugang und sperrt den internen Server.", "fa": "شبکهٔ مهمان به اینترنت دسترسی دارد و راه رسیدن به سرور داخلی بسته است.", "vector": true},
  "signal":{"de": "Beispielmessung · Hinter zwei Wänden ist das Signal mit −78 dBm schwächer als im Flur mit −52 dBm.", "fa": "نمونهٔ اندازه‌گیری · سیگنال ‎−78 dBm‎ پشت دو دیوار از سیگنال ‎−52 dBm‎ در راهرو ضعیف‌تر است.", "vector": true},
  "shield":{"de": "Kupferkabel im Querschnitt · Braun markiert das äußere Geflecht, Blau die Folie um jedes Adernpaar.", "fa": "برش کابل مسی · حلقهٔ قهوه‌ای محافظ بافته‌شدهٔ بیرونی و حلقه‌های آبی فویل دور هر زوج‌اند.", "src": "assets/fu10/shield.png", "width": 582, "height": 133},
  "patch-pins":{"de": "Links liegen die Pins gerade gegenüber. Rechts kreuzt A auf B die Paare 1/2 und 3/6.", "fa": "سمت چپ اتصال مستقیم است. سمت راست در اتصال A به B زوج‌های ۱ و ۲ با ۳ و ۶ جابه‌جا شده‌اند.", "vector": true},
  "light-pattern":{"de": "Lichtverteilung am Faserende · Oben Singlemode, unten Multimode", "fa": "الگوی نور در انتهای فیبر · بالا تک‌حالته و پایین چندحالته", "src": "assets/fu10/light-pattern.jpg", "width": 415, "height": 864},
  "autohaus":{"de": "Autohaus · Beide Switches sind über 30 m Glasfaser verbunden. Jeder PC und jeder Drucker hat eine eigene Leitung.", "fa": "نمایشگاه خودرو · دو سوئیچ با ۳۰ متر فیبر به هم وصل‌اند. هر کامپیوتر و چاپگر کابل جدا دارد.", "vector": true},
  "hotel":{"de": "Hotel · Vom Gebäudeverteiler führt eine eigene Leitung zu jedem Etagenverteiler.", "fa": "هتل · از توزیع‌کنندهٔ ساختمان برای توزیع‌کنندهٔ هر طبقه یک مسیر جدا کشیده شده است.", "vector": true},
  "campus":{"de": "Fitnessstudio und Schwimmbad · 82 und 68 Anschlusspunkte ergeben 150. Die Gebäude verbindet Glasfaser.", "fa": "باشگاه و استخر · ۸۲ و ۶۸ نقطهٔ اتصال، در مجموع ۱۵۰ نقطه. فیبر دو ساختمان را به هم وصل می‌کند.", "vector": true},
  "netz":{"src": "assets/fu10/netz.png", "width": 862, "height": 558, "de": "Vernetzte Arbeitsplätze", "fa": "کامپیوترهای متصل به شبکه"},
  "buero":{"src": "assets/fu10/buero.png", "width": 1296, "height": 860, "de": "Büro und Lager mit Switches, Access Points und zentralen Diensten", "fa": "نقشهٔ دفتر و انبار با سوئیچ، اکسس‌پوینت و سرور"},
  "lanwan":{"src": "assets/fu10/lanwan.png", "width": 880, "height": 274, "de": "Zwei LANs über eine WAN-Verbindung", "fa": "دو شبکهٔ محلی با یک ارتباط گسترده"},
  "p2p":{"src": "assets/fu10/p2p.png", "width": 690, "height": 180, "de": "Punkt-zu-Punkt-Verbindung", "fa": "ارتباط نقطه‌به‌نقطه"},
  "bus":{"src": "assets/fu10/bus.png", "width": 590, "height": 441, "de": "Bus mit einer gemeinsamen Leitung", "fa": "ساختار خطی با کابل مشترک"},
  "ring":{"src": "assets/fu10/ring.png", "width": 540, "height": 527, "de": "Ring mit je zwei Nachbarn", "fa": "حلقه با دو همسایه برای هر دستگاه"},
  "stern":{"src": "assets/fu10/stern.png", "width": 600, "height": 524, "de": "Stern mit zentralem Switch", "fa": "ستاره با سوئیچ مرکزی"},
  "baum":{"src": "assets/fu10/baum.png", "width": 842, "height": 438, "de": "Baum mit mehreren Raum-Switches", "fa": "درخت با سوئیچ‌های جدا برای اتاق‌ها"},
  "masche":{"src": "assets/fu10/masche.png", "width": 390, "height": 494, "de": "Teilvermaschung mit alternativen Wegen", "fa": "اتصال مش جزئی با مسیرهای جایگزین"},
  "mail":{"src": "assets/fu10/mail.jpg", "width": 225, "height": 225, "de": "Mailprogramm für den Versand", "fa": "برنامهٔ ارسال ایمیل"},
  "web":{"src": "assets/fu10/web.jpg", "width": 300, "height": 249, "de": "Browser als Webclient", "fa": "مرورگر به‌عنوان کلاینت وب"},
  "kapsel":{"src": "assets/fu10/kapsel.jpg", "width": 435, "height": 325, "de": "Verschachtelte Hüllen als Bild für die Kapselung", "fa": "عروسک‌های تودرتو برای درک بسته‌بندی داده"},
  "leitung":{"src": "assets/fu10/leitung.jpg", "width": 349, "height": 387, "de": "Übertragungsmedium mit Stecker", "fa": "کابل و سوکت انتقال"},
  "nic":{"src": "assets/fu10/nic.png", "width": 239, "height": 146, "de": "Ethernet-Karte mit RJ45-Buchse für Kupferkabel", "fa": "کارت اترنت مسی با سوکت RJ45"},
  "nic2":{"src": "assets/fu10/nic2.png", "width": 254, "height": 147, "de": "Netzwerkkarte mit optischem Anschluss", "fa": "کارت شبکه با اتصال نوری"},
  "duplex":{"src": "assets/fu10/duplex.png", "width": 263, "height": 172, "de": "Geschwindigkeit und Duplex in den Adaptereigenschaften", "fa": "گزینهٔ سرعت و حالت دوطرفه در تنظیمات کارت"},
  "hub":{"src": "assets/fu10/hub.png", "width": 724, "height": 482, "de": "Hub mit vier PCs und einem Server", "fa": "هاب با چهار کامپیوتر و یک سرور"},
  "bridge":{"src": "assets/fu10/bridge.png", "width": 785, "height": 598, "de": "Bridge zwischen zwei Segmenten", "fa": "پل بین دو قسمت شبکه"},
  "repeater":{"src": "assets/fu10/repeater.png", "width": 657, "height": 372, "de": "Repeater zwischen zwei Leitungsabschnitten", "fa": "تکرارکننده میان دو مسیر"},
  "switch":{"src": "assets/fu10/switch.png", "width": 963, "height": 522, "de": "Drei Switches mit je einer eigenen Lerntabelle", "fa": "سه سوئیچ با جدول‌های جدا"},
  "stp":{"src": "assets/fu10/stp.png", "width": 809, "height": 307, "de": "Drei Verbindungen bilden eine Schleife", "fa": "حلقهٔ سه سوئیچ"},
  "router":{"src": "assets/fu10/router.png", "width": 460, "height": 234, "de": "Zwei LANs mit einem Router dazwischen", "fa": "دو شبکهٔ محلی با روتر میانی"},
  "dom":{"src": "assets/fu10/dom.png", "width": 290, "height": 157, "de": "Vier LANs an zwei über eine separate Strecke verbundenen Routern", "fa": "چهار شبکهٔ محلی و دو روتر متصل به یکدیگر"},
  "dom-a":{"src": "assets/fu10/dom-a.png", "width": 334, "height": 142, "de": "A · Gemeinsames Medium der drei Hubs", "fa": "الف · مسیر مشترک سه هاب"},
  "dom-b":{"src": "assets/fu10/dom-b.png", "width": 334, "height": 217, "de": "B · Zwei Hubs und ein zentraler Switch", "fa": "ب · دو هاب و یک سوئیچ مرکزی"},
  "dom-c":{"src": "assets/fu10/dom-c.png", "width": 334, "height": 202, "de": "C · Drei Switches und ein Router", "fa": "ج · سه سوئیچ و یک روتر"},
  "pt":{"src": "assets/fu10/pt.png", "width": 1620, "height": 946, "de": "Packet Tracer · PC0 bis PC3, Switch0 bis Switch2, Router0 und Server0", "fa": "نقشهٔ تمرین با چهار کامپیوتر، سه سوئیچ، یک روتر و یک سرور"},
  "rj45":{"src": "assets/fu10/rj45.jpg", "width": 360, "height": 193, "de": "RJ45-Stecker am Patchkabel", "fa": "سوکت RJ45 روی پچ‌کابل"},
  "pins":{"src": "assets/fu10/pins.jpg", "width": 389, "height": 327, "de": "Stirnseite mit acht Kontakten", "fa": "نمای روبه‌رو با هشت پایه"},
  "dose":{"src": "assets/fu10/dose.jpg", "width": 954, "height": 637, "de": "RJ45-Doppeldose", "fa": "پریز شبکهٔ دوبل"},
  "dose-innen":{"src": "assets/fu10/dose-innen.jpg", "width": 590, "height": 394, "de": "Anschlussseite der Dose", "fa": "پشت پریز برای اتصال سیم‌ها"},
  "keystone":{"src": "assets/fu10/keystone.jpg", "width": 450, "height": 312, "de": "Keystone-Modul", "fa": "ماژول کیستون"},
  "lsa":{"src": "assets/fu10/lsa.jpg", "width": 622, "height": 367, "de": "Adern auf den Schneidklemmen", "fa": "سیم‌های قرارگرفته روی تیغه‌ها"},
  "panel":{"src": "assets/fu10/panel.jpg", "width": 886, "height": 494, "de": "Patchpanel mit festen Leitungen", "fa": "پچ‌پنل و کابل‌های ثابت"},
  "patch":{"src": "assets/fu10/patch.jpg", "width": 800, "height": 473, "de": "Verlegte Kabel und ihre Befestigung", "fa": "کابل‌های نصب‌شده و مهار آن‌ها"},
  "paare":{"src": "assets/fu10/paare.jpg", "width": 600, "height": 364, "de": "Die vier verdrillten Adernpaare", "fa": "چهار زوج سیم تابیده"},
  "strecke":{"src": "assets/fu10/strecke.png", "width": 602, "height": 207, "de": "Vom Switch über Patchpanel und Dose zum PC", "fa": "از سوئیچ از راه پچ‌پنل و پریز تا کامپیوتر"},
  "kern":{"src": "assets/fu10/kern.jpg", "width": 713, "height": 713, "de": "Kern und optischer Mantel einer Faser", "fa": "هسته و غلاف فیبر نوری"},
  "fasern":{"src": "assets/fu10/fasern.jpg", "width": 540, "height": 906, "de": "Verschiedene Bauformen von Lichtwellenleitern", "fa": "چند نوع کابل فیبر نوری"},
  "sc":{"src": "assets/fu10/sc.jpg", "width": 849, "height": 367, "de": "SC · Rechteckiges Gehäuse", "fa": "سوکت چهارگوش SC"},
  "st":{"src": "assets/fu10/st.jpg", "width": 880, "height": 279, "de": "ST · Runder Verschluss", "fa": "سوکت گرد ST"},
  "e2000":{"src": "assets/fu10/e2000.jpg", "width": 796, "height": 357, "de": "E-2000 · Schutzklappe", "fa": "سوکت E-2000 با درپوش"},
  "lc":{"src": "assets/fu10/lc.jpg", "width": 550, "height": 159, "de": "LC · Kleine Bauform", "fa": "سوکت کوچک LC"},
  "lc-duplex":{"src": "assets/fu10/lc-duplex.jpg", "width": 504, "height": 575, "de": "LC-Duplex von vorne", "fa": "نمای روبه‌روی LC دوبل"},
  "module":{"src": "assets/fu10/module.jpg", "width": 550, "height": 800, "de": "Optische Transceiver für verschiedene Strecken", "fa": "ماژول‌های نوری برای مسیرهای مختلف"},
  "sfp":{"src": "assets/fu10/sfp.jpg", "width": 641, "height": 344, "de": "Modul im Steckplatz des Geräts", "fa": "ماژول در جایگاه دستگاه"},
  "optik":{"src": "assets/fu10/optik.jpg", "width": 659, "height": 357, "de": "Anschluss der Faser am Transceiver", "fa": "اتصال فیبر به ماژول"},
  "ports":{"src": "assets/fu10/ports.jpg", "width": 550, "height": 64, "de": "Switch mit Kupfer- und Glasfaserports", "fa": "سوئیچ با پورت‌های مسی و نوری"}
 };
 // Text pairs use German | Persian. Each step may include a diagram placed beside its explanation.
 function unit(key,ref,minutes,{title,definition,goal,steps,example,mistake,summary,terms,question,options,answer,hints,feedback}){
  const record={minutes,source:references[ref],answer};
  for(const [i,lang] of ['de','fa'].entries()){
   const pair=s=>s.split('|')[i];
   const sections=steps.map(([heading,text,pictures])=>({title:pair(heading),body:pair(text),pictures}));
   record[lang]=c[lang][key]={title:pair(title),cardPrompt:lang==='de'?'Erkläre in eigenen Worten, worum es bei „'+pair(title)+'“ geht.':'موضوع «'+pair(title)+'» را با زبان خودت توضیح بده.',goal:pair(goal),definition:pair(definition),sections,
    explanation:sections.map(s=>s.body).join('\n\n'),example:pair(example),mistake:pair(mistake),summary:pair(summary),
    terms:terms.map(t=>{const parts=t.split('|');return [parts[0],parts[i+1]]}),
    q:pair(question),options:options.map(pair),answer,hints:hints.map(pair),feedback:pair(feedback)};
  }
  REVISED[c.id+'/'+key]=record;
 }
 unit('dienste','lan',6,{
  title:'Clients, Server und Dienste|کلاینت، سرور و خدمات شبکه',
  definition:'Ein Client fordert etwas an. Ein Server nimmt die Anfrage entgegen und liefert das Ergebnis. Diese Wörter beschreiben Rollen. Ein Rechner kann beide Rollen übernehmen.|کلاینت چیزی درخواست می‌کند و سرور به آن پاسخ می‌دهد. این دو نام، نقش دستگاه را نشان می‌دهند. یک کامپیوتر می‌تواند هر دو نقش را داشته باشد.',
  goal:'Erkläre den Weg von der Anmeldung bis zum Öffnen einer Datei.|مسیر ورود به سیستم تا باز کردن یک فایل را توضیح بده.',
  steps:[
   ['Peer-to-Peer oder Client-Server?|ارتباط مستقیم یا سرور مرکزی؟','Zwei private Laptops können direkt einen Ordner teilen. Das heißt Peer-to-Peer. Wird der freigebende Laptop ausgeschaltet, fehlt der Ordner. In einer Praxis lassen sich Konten, Rechte und Backups zentral zuverlässiger verwalten.|دو لپ‌تاپ می‌توانند پوشه‌ای را مستقیم به اشتراک بگذارند. این روش Peer-to-Peer نام دارد. اگر لپ‌تاپ میزبان خاموش شود، دسترسی قطع می‌شود. در مطب بهتر است حساب‌ها، اجازه‌ها و پشتیبان‌گیری مرکزی باشد.'],
   ['Wie kommt der PC ins Netz?|کامپیوتر چگونه وارد شبکه می‌شود؟','DHCP liefert eine IP-Konfiguration mit Maske, meist auch Gateway und DNS-Server. DNS findet zu einem Namen die passende Adresse. Der Verzeichnisdienst verwaltet Konten und Gruppen. Der Dateiserver prüft, welche Ordner das Konto lesen darf.|سرویس DHCP آدرس IP، ماسک و معمولاً دروازه و سرور DNS را می‌دهد. DNS آدرس مربوط به نام را پیدا می‌کند. سرویس دایرکتوری حساب‌ها و گروه‌ها را نگه می‌دارد. فایل‌سرور اجازهٔ خواندن پوشه را بررسی می‌کند.'],
   ['Was läuft auf den Servern?|سرورها چه کارهایی دارند؟','Ein Dateiserver teilt Dateien. Ein Datenbankserver beantwortet gezielte Abfragen, etwa nach freien Terminen. Ein Webserver liefert die Seite dazu. Ein Mailserver nimmt Nachrichten über SMTP an und stellt sie zum Abruf etwa über IMAP bereit.|فایل‌سرور فایل‌ها را در دسترس می‌گذارد. سرور دیتابیس به پرسش‌هایی مثل وقت‌های خالی پاسخ می‌دهد. وب‌سرور صفحهٔ نوبت‌دهی را می‌فرستد. سرور ایمیل پیام را با SMTP می‌گیرد و مثلاً با IMAP در دسترس می‌گذارد.','buero'],
   ['Drei Vorteile im Büro|سه فایده در اداره','Alle arbeiten an derselben aktuellen Datei, nutzen gemeinsam den Drucker und stimmen sich per Nachricht ab. Ein Heimrouter vereint meist Router, Switch, Access Point, DHCP und Firewall. Je nach Anschluss steckt auch ein Modem darin.|همه روی نسخهٔ به‌روز فایل کار می‌کنند، از یک چاپگر استفاده می‌کنند و با پیام هماهنگ می‌شوند. روتر خانگی معمولاً نقش روتر، سوئیچ، اکسس‌پوینت، DHCP و فایروال را دارد. گاهی مودم هم داخل آن است.']
  ],
  example:'Eine Praxis hat zwei PCs am Empfang und je einen in vier Behandlungszimmern. Dazu kommen fünf Drucker und ein Diagnosegerät. Das sind 6 + 5 + 1 = 12 Anschlüsse, noch ohne Server, Router und Reserve. Die zentralen Zugriffsrechte sprechen für Client-Server.|در پذیرش دو کامپیوتر و در چهار اتاق معاینه هر کدام یک کامپیوتر هست. پنج چاپگر و یک دستگاه تشخیص را هم اضافه کن. جمعاً ۱۲ اتصال لازم است. سرور، روتر و پورت ذخیره جدا حساب می‌شوند. برای تعیین دسترسی‌ها مدل مرکزی مناسب است.',
  mistake:'Ein zentraler Speicher ist noch keine Sicherung. Gelöschte Dateien müssen aus einer getrennten Kopie wiederherstellbar sein.|ذخیرهٔ مرکزی به‌تنهایی پشتیبان‌گیری نیست. فایل حذف‌شده باید از یک نسخهٔ جدا بازیابی شود.',
  summary:'Frage bei jedem Dienst, was der Client anfordert und wer die Antwort liefert.|برای هر سرویس مشخص کن کلاینت چه می‌خواهد و چه کسی پاسخ می‌دهد.',
  terms:['Client|Fordert einen Dienst an.|درخواست‌کنندهٔ خدمت.','Peer-to-Peer|Gleichberechtigte Rechner teilen direkt Ressourcen.|دستگاه‌های هم‌سطح منابع را مستقیم شریک می‌کنند.','Verzeichnisdienst|Verwaltet Identitäten und Gruppen.|مدیریت حساب‌ها و گروه‌ها.','DNS|Löst Hostnamen in Adressen auf.|نام میزبان را به آدرس تبدیل می‌کند.','Dateiserver|Stellt Dateien mit Zugriffsrechten bereit.|فایل‌ها را طبق اجازه در دسترس می‌گذارد.'],
  question:'Der Server ist über seine IP erreichbar, über seinen Namen aber nicht. Was prüfst du zuerst?|سرور با IP باز می‌شود ولی با نام باز نمی‌شود. ابتدا چه را بررسی می‌کنی؟',
  options:['Druckertreiber|درایور چاپگر','DNS-Auflösung|تبدیل نام در DNS','Kabelkategorie|دستهٔ کابل','Bildschirmauflösung|وضوح نمایشگر'],answer:1,
  hints:['Welche Angabe hast du zwischen den Versuchen geändert?|بین دو تلاش چه چیز تغییر کرد؟','Vor dem Verbindungsaufbau muss der PC die Adresse zum Namen finden.|قبل از اتصال باید آدرس مربوط به نام پیدا شود.'],
  feedback:'Die IP-Verbindung funktioniert. Vergleiche die DNS-Antwort mit der bekannten IP-Adresse.|ارتباط IP برقرار است. پاسخ DNS را با آدرس شناخته‌شده مقایسه کن.'
 });
 unit('netzplan','lan',6,{
 title:'Netzarten und Zugriffsbereiche|انواع شبکه و محدودهٔ دسترسی',
 definition:'Die Reichweite eines Netzes beschreibt, wo die Geräte stehen. Der Zugriffsbereich bestimmt, wer welchen Dienst nutzen darf. Ein Netzplan zeigt beides.|گسترهٔ شبکه نشان می‌دهد دستگاه‌ها کجا هستند. محدودهٔ دسترسی مشخص می‌کند چه کسی کدام سرویس را استفاده کند. در نقشه هر دو را بررسی کن.',
 goal:'Ordne Standorte, Mitarbeitende und Geschäftspartner im Netzplan ein.|جای شعبه‌ها، کارمندان و همکاران بیرونی را در نقشه تشخیص بده.',
 steps:[
 ['Vom Körper bis zur Welt|از بدن تا سراسر جهان','BAN vernetzt Sensoren am Körper. PAN verbindet persönliche Geräte wie Handy und Kopfhörer. LAN bezeichnet ein lokales Netz. Ein MAN kann eine Stadt abdecken, ein WAN verbindet entfernte Standorte über einen Anbieter (ISP). GAN beschreibt weltweite Vernetzung.|شبکهٔ BAN حسگرهای بدن و PAN دستگاه‌های شخصی مثل گوشی و هدفون را وصل می‌کند. LAN محلی است. MAN می‌تواند یک شهر را پوشش دهد و WAN شعبه‌ها را از طریق ارائه‌دهندهٔ اینترنت یا ISP وصل کند. GAN ارتباط جهانی است.','lanwan'],
 ['CAN und SAN|دو معنی CAN و کاربرد SAN','CAN bedeutet im Fahrzeug Controller Area Network, auf einem Hochschulgelände oft Campus Area Network. Ein Storage Area Network (SAN) verbindet Server mit Blockspeichern. Hier zählt der Zweck, nicht die Entfernung.|در خودرو CAN شبکهٔ کنترلرها و در دانشگاه معمولاً شبکهٔ محوطه است. SAN شبکه‌ای است که سرورها را به فضای ذخیره‌سازی بلوکی وصل می‌کند. در این مورد کاربرد مهم است.'],
 ['Internet, Intranet, Extranet|اینترنت، اینترانت و اکسترانت','Das Internet verbindet viele unabhängige Netze. Im Intranet stehen interne Dienste, etwa der Urlaubsplan. Im Extranet sehen ausgewählte Partner nur freigegebene Daten wie ihre Bestellungen. Ein VPN kann einen verschlüsselten Weg dorthin schaffen.|اینترنت شبکه‌های مستقل را وصل می‌کند. در اینترانت خدمات داخلی مثل برنامهٔ رخصتی قرار دارد. در اکسترانت شریک بیرونی فقط اطلاعات مجاز، مثلاً سفارش خودش، را می‌بیند. VPN می‌تواند مسیر رمزگذاری‌شده‌ای ایجاد کند.']
 ],
 example:'50 Arbeitsplätze greifen in Würzburg auf zwei Domänencontroller und eine Warenwirtschaft zu. Das Werk in Veitshöchheim ist per Standleitung angebunden. Vier Büros und zehn Außendienstkräfte nutzen VPN. Ein Händler bekommt nur seine Rechnungen. Werk und Büros nutzen WAN-Verbindungen, der Händler das Extranet.|۵۰ کارمند در وورتسبورگ به دو کنترلر دامنه و سیستم کالا وصل‌اند. کارخانه از راه خط اختصاصی و چهار دفتر و ده کارمند بیرونی با VPN وصل می‌شوند. فروشنده فقط فاکتورهای خود را می‌بیند. ارتباط شعبه‌ها WAN و دسترسی فروشنده اکسترانت است.',
 mistake:'Ein VPN macht aus einem Beschäftigten im Homeoffice keinen externen Geschäftspartner.|اتصال از خانه با VPN کارمند را به شریک تجاری بیرونی تبدیل نمی‌کند.',
 summary:'LAN und WAN beschreiben die Verbindung. Intranet und Extranet beschreiben die Zielgruppe.|LAN و WAN نوع اتصال را می‌گویند و اینترانت و اکسترانت گروه کاربران را.',
 terms:['BAN|Netz körpernaher Geräte.|شبکهٔ حسگرهای نزدیک بدن.','CAN|Je nach Kontext Fahrzeugbus oder Campusnetz.|بسته به کاربرد، شبکهٔ خودرو یا محوطه.','MAN|Stadtnetz.|شبکهٔ شهری.','GAN|Weltweite Vernetzung.|شبکهٔ جهانی.','SAN|Speichernetz für Server.|شبکهٔ ذخیره‌سازی برای سرورها.','Intranet|Interne Dienste einer Organisation.|خدمات داخلی سازمان.','Extranet|Freigegebener Bereich für Partner.|بخش مجاز برای شریک بیرونی.','ISP|Anbieter des Internetzugangs.|ارائه‌دهندهٔ اینترنت.'],
 question:'Ein Zulieferer sieht nur seine Aufträge im Firmenportal. Wie heißt dieser Bereich?|فروشنده فقط سفارش‌های خود را در پورتال شرکت می‌بیند. نام این بخش چیست؟',
 options:['PAN|شبکهٔ شخصی','SAN|شبکهٔ ذخیره‌سازی','Extranet|اکسترانت','BAN|شبکهٔ بدن'],answer:2,
 hints:['Überlege, wer den Zugang erhält.|به شخصی فکر کن که اجازه دارد.','Der Benutzer gehört zu einer anderen Firma.|کاربر متعلق به یک شرکت دیگر است.'],
 feedback:'Der externe Partner hat einen begrenzten, ausdrücklich freigegebenen Zugang.|شریک بیرونی به قسمت مشخص و محدودی اجازهٔ دسترسی دارد.'
 });
 unit('topologien','lan',7,{
 title:'Netztopologien und Ausfälle|ساختار شبکه و اثر خرابی',
 definition:'Die physische Topologie zeigt, wie die Geräte verkabelt sind. Die logische Topologie zeigt, wie sich die Daten tatsächlich bewegen.|توپولوژی فیزیکی طرز اتصال دستگاه‌ها را نشان می‌دهد. توپولوژی منطقی مسیر واقعی حرکت داده‌ها را نشان می‌دهد.',
 goal:'Erkenne an einer Skizze, welche Geräte nach einem Kabelbruch noch verbunden sind.|با نگاه به نقشه تشخیص بده بعد از قطع یک کابل چه دستگاه‌هایی هنوز به هم وصل‌اند.',
 steps:[
 ['Punkt zu Punkt und gemeinsames Medium|اتصال مستقیم و محیط مشترک','Eine direkte Strecke verbindet genau zwei Schnittstellen. Bei Punkt zu Mehrpunkt teilen sich mehrere Geräte ein Medium. Ein historischer Ethernet-Bus nutzt eine gemeinsame Leitung. Zwei gleichzeitige Sendungen können kollidieren.|اتصال نقطه‌به‌نقطه دو رابط را به هم وصل می‌کند. در نقطه‌به‌چندنقطه چند دستگاه از یک محیط استفاده می‌کنند. در شبکهٔ خطی قدیمی ارسال هم‌زمان می‌تواند باعث تصادم شود.','p2p bus'],
 ['Ring und Stern|حلقه و ستاره','Im einfachen Ring reicht jeder Knoten Daten zum Nachbarn weiter. Eine Unterbrechung kann den ganzen Ring stoppen. Im Stern hat jeder PC eine eigene Leitung zum Switch. Nur der Ausfall des zentralen Geräts betrifft alle seine Anschlüsse.|در حلقهٔ ساده هر دستگاه داده را به همسایه می‌دهد. یک قطعی می‌تواند کل حلقه را متوقف کند. در ستاره هر کامپیوتر کابل خودش را تا سوئیچ دارد. خرابی سوئیچ مرکزی همهٔ اتصال‌های آن را قطع می‌کند.','ring stern'],
 ['Baum und Vermaschung|درخت و اتصال مش','Mehrere Sterne an einem zentralen Switch bilden einen Baum. In einem vermaschten Netz gibt es alternative Wege. Vollvermascht heißt, dass jeder Knoten direkt mit jedem anderen verbunden ist. Bei vier Knoten sind es 4 × 3 ÷ 2 = 6 Leitungen.|چند ستاره که به سوئیچ مرکزی وصل‌اند یک درخت می‌سازند. در شبکهٔ مش مسیر جایگزین وجود دارد. در مش کامل هر دستگاه مستقیم به همهٔ دستگاه‌ها وصل است. برای چهار دستگاه شش اتصال لازم است.','baum masche']
 ],
 example:'25 PCs an einem ausreichend großen Switch bilden einen Stern. Mit einem Switch pro Raum und einer Zentrale entsteht ein Baum. Reißt der Uplink eines Raums, können seine PCs untereinander weiterarbeiten. Den Server in der Zentrale erreichen sie nicht mehr.|۲۵ کامپیوتر روی یک سوئیچ بزرگ ستاره می‌سازند. اگر هر اتاق سوئیچ جدا و همه به مرکز وصل باشند، ساختار درختی است. با قطع کابل بالادست یک اتاق، ارتباط داخل اتاق می‌ماند اما ارتباط با سرور مرکزی قطع می‌شود.',
 mistake:'Ein Stern mit Hub sieht wie ein Switch-Netz aus, teilt aber das Übertragungsmedium wie ein Bus.|شبکه با هاب شبیه ستاره است اما از نظر منطقی مانند باس محیط مشترک دارد.',
 summary:'Streiche im Plan eine Leitung und verfolge die noch möglichen Wege.|یک خط را در نقشه حذف کن و مسیرهای باقی‌مانده را دنبال کن.',
 terms:['Sterntopologie|Jeder Teilnehmer hat eine Strecke zum Mittelpunkt.|هر دستگاه به مرکز وصل است.','Baumtopologie|Mehrere hierarchisch verbundene Sterne.|چند ستارهٔ متصل به شکل سلسله‌مراتبی.','Bustopologie|Mehrere Geräte teilen eine Leitung.|چند دستگاه روی یک مسیر مشترک.','Ringtopologie|Die Nachbarn bilden einen geschlossenen Weg.|همسایه‌ها یک مسیر بسته می‌سازند.','Vollvermaschung|Jedes Paar ist direkt verbunden.|هر دو دستگاه یک اتصال مستقیم دارند.'],
 question:'In einem Stern fällt nur das Kabel von PC 4 aus. Wer verliert die Verbindung zum Switch?|در یک ستاره فقط کابل کامپیوتر ۴ قطع می‌شود. چه کسی اتصالش به سوئیچ را از دست می‌دهد؟',
 options:['Nur PC 4|فقط کامپیوتر ۴','Alle PCs|همه','Alle außer PC 4|همه به جز ۴','Nur der Server|فقط سرور'],answer:0,
 hints:['Wo endet das defekte Kabel?|دو سر کابل خراب کجاست؟','Verfolge den Weg von PC 3 zum Switch.|مسیر کامپیوتر ۳ تا سوئیچ را دنبال کن.'],
 feedback:'Jeder PC besitzt eine eigene Leitung. Die übrigen Wege bleiben intakt.|هر کامپیوتر کابل خودش را دارد. مسیر دیگران سالم است.'
 });
 // Compact authoring format for parallel text. Lines before the example are
 // heading | heading :: body | body :: optional figures. Terms keep their German labels.
 function add(key,ref,minutes,answer,content){
  const [lesson,terms,quiz]=content.trim().split(/\n\s*\n/).map(x=>x.split('\n').map(l=>l.trim()));
  const [title,definition,goal,...body]=lesson;
  const [example,mistake,summary]=body.splice(-3);
  const [question,...rest]=quiz;
  unit(key,ref,minutes,{title,definition,goal,steps:body.map(x=>x.split(' :: ')),example,mistake,summary,
   terms,question,options:rest.slice(0,4),answer,hints:rest.slice(4,6),feedback:rest[6]});
 }
 add('schichten','osi',7,2,`
Schichtenmodell und TCP/IP|مدل لایه‌ای و TCP/IP
Ein Schichtenmodell teilt eine Übertragung in kleine Aufgaben. Für jede Aufgabe gibt es Regeln. Solche Regeln heißen Protokolle. Dadurch können Geräte verschiedener Hersteller zusammenarbeiten.|مدل لایه‌ای انتقال داده را به کارهای کوچک تقسیم می‌کند. قانون هر کار پروتکل نام دارد. رعایت همین قوانین باعث می‌شود دستگاه‌های شرکت‌های مختلف با هم کار کنند.
Verfolge eine E-Mail vom Programm bis zum Kabel und wieder zurück.|مسیر یک ایمیل را از برنامه تا کابل و در سمت گیرنده برعکس دنبال کن.
Warum Schichten?|چرا لایه؟ :: Zwei Menschen sprechen verschiedene Sprachen. Sie wählen den Inhalt, Übersetzer sorgen für eine gemeinsame Sprache und Telefone übertragen den Ton. Genauso nutzt jede Schicht die darunterliegende und bietet der darüberliegenden einen Dienst an.|دو نفر به زبان‌های متفاوت حرف می‌زنند. خودشان پیام را می‌سازند، مترجمان معنی را منتقل می‌کنند و تلفن صدا را می‌رساند. هر لایه از لایهٔ پایین کمک می‌گیرد و به لایهٔ بالا خدمت می‌دهد.
Vier Ebenen in TCP/IP|چهار لایهٔ TCP/IP :: Anwendung vereint OSI 7, 6 und 5. Hier arbeitet etwa SMTP. Transport entspricht Schicht 4 mit TCP und UDP. Internet entspricht Schicht 3 mit IP. Netzzugang bündelt 2 und 1, etwa Ethernet und Kabel.|لایهٔ کاربرد کار لایه‌های ۷، ۶ و ۵ را انجام می‌دهد، مثلاً SMTP. انتقال همان لایهٔ ۴ با TCP و UDP است. اینترنت با IP برابر لایهٔ ۳ است. دسترسی شبکه لایه‌های ۲ و ۱ مثل اترنت و کابل را یکی می‌کند. :: mail web
Wie wird die Nachricht verpackt?|بسته‌بندی پیام :: Der Mailclient spricht beim Versand mit dem Mailserver. TCP ergänzt Ports und eine Reihenfolge. IP fügt Quell- und Zieladresse hinzu. Ethernet setzt MAC-Adressen davor und einen Prüfwert (FCS) ans Ende. Erst dann gehen Signale über die Leitung.|هنگام ارسال، برنامه با سرور ایمیل ارتباط می‌گیرد. TCP شمارهٔ پورت و ترتیب را اضافه می‌کند. IP آدرس مبدأ و مقصد و اترنت آدرس‌های MAC و مقدار کنترلی FCS را اضافه می‌کند. در پایان سیگنال روی کابل می‌رود. :: kapsel leitung
Was kommt an?|چه چیزی دریافت می‌شود؟ :: Der Empfänger geht von unten nach oben. Jede Schicht wertet ihren Teil aus und reicht den Inhalt weiter. Gleichrangige Schichten kommunizieren logisch miteinander. Nur die physische Übertragung läuft direkt über das jeweilige Medium.|گیرنده از پایین به بالا کار می‌کند. هر لایه بخش خود را می‌خواند و محتوا را به لایهٔ بعد می‌دهد. ارتباط لایه‌های هم‌سطح منطقی است. انتقال فیزیکی مستقیم روی رسانه انجام می‌شود.
Ein Client nutzt TCP-Port 51000 und spricht den Mailserver an Port 587 an. TCP erkennt den Dienst, IP den Zielrechner und Ethernet den nächsten Nachbarn. Aus Daten werden TCP-Segment, IP-Paket, Ethernet-Frame und schließlich Bits als Signale.|کلاینت از پورت ۵۱۰۰۰ به پورت ۵۸۷ سرور ایمیل وصل می‌شود. TCP سرویس، IP مقصد و اترنت همسایهٔ بعدی را مشخص می‌کند. ترتیب واحدها داده، سگمنت TCP، بستهٔ IP، فریم اترنت و در پایان بیت به شکل سیگنال است.
16 Bit ergeben 65 536 verschiedene Portnummern. Gezählt wird ab 0. Die höchste Nummer ist 65 535, Port 0 ist reserviert.|۱۶ بیت ۶۵۵۳۶ حالت می‌سازند. چون شمارش از صفر است بزرگ‌ترین شماره ۶۵۵۳۵ است. پورت صفر رزرو شده است.
Jede Schicht ergänzt beim Senden eigene Angaben. Beim Empfang liest die passende Schicht sie wieder.|هر لایه در ارسال اطلاعات خودش را اضافه می‌کند و موقع دریافت همان لایه آن را می‌خواند.

Protokoll|Gemeinsame Regeln für die Kommunikation.|قواعد مشترک ارتباط.
Kapselung|Einbetten von Daten in die Einheit der nächsten Schicht.|قرار دادن داده در واحد لایهٔ بعدی.
TCP-Segment|TCP-Kopf und Nutzdaten.|سرآیند TCP و داده.
IP-Paket|Dateneinheit mit IP-Quell- und Zieladresse.|واحد دارای IP مبدأ و مقصد.
Frame|Rahmen für einen lokalen Übertragungsschritt.|قاب انتقال در یک مسیر محلی.
FCS|Prüfwert am Rahmenende zur Fehlererkennung.|مقدار کنترل خطا در پایان فریم.

Welcher Teil wird bei Ethernet am Schluss des Rahmens angefügt?|کدام بخش در پایان فریم اترنت اضافه می‌شود؟
IP-Adresse|آدرس IP
Portnummer|شمارهٔ پورت
FCS|مقدار کنترل FCS
DNS-Name|نام DNS
Denke an Fehler auf der Leitung.|به خطای مسیر فکر کن.
Der Empfänger berechnet selbst einen Wert und vergleicht ihn mit dem mitgesendeten.|گیرنده مقدار محاسبه‌شدهٔ خود را با مقدار دریافتی مقایسه می‌کند.
Die Frame Check Sequence ermöglicht die Erkennung vieler Übertragungsfehler.|با FCS می‌توان بسیاری از خطاهای انتقال را تشخیص داد.
`);
 add('zuordnung','osi',9,1,`
40 Begriffe im OSI-Modell|۴۰ اصطلاح در مدل OSI
Beim Zuordnen hilft eine Frage. Beschreibt der Begriff ein Programm, eine Darstellung, eine Verbindung, eine Adresse oder ein Signal? Einige Techniken erfüllen mehrere Aufgaben.|برای انتخاب لایه بپرس این واژه دربارهٔ برنامه، نمایش داده، ارتباط، آدرس یا سیگنال است؟ بعضی فناوری‌ها در چند لایه کار دارند.
Ordne alle 40 Begriffe von oben nach unten ein und begründe Grenzfälle.|هر ۴۰ اصطلاح را از بالا به پایین دسته‌بندی کن و موارد چندلایه را دلیل بده.
7 · Anwendung|۷ · کاربرد :: HTTP liefert Webinhalte, DNS löst Namen auf, DHCP verteilt Konfigurationen. SIP baut Kommunikationssitzungen auf, SNTP gleicht Uhren ab, FTP überträgt Dateien, NFS stellt entfernte Dateien bereit. SSH ermöglicht geschützten Fernzugriff, RDP einen entfernten Desktop. Firefox und Outlook sind Programme, die Anwendungsprotokolle nutzen.|HTTP محتوای وب، DNS آدرس مربوط به نام و DHCP تنظیمات شبکه را می‌دهد. SIP ارتباط را برقرار و SNTP ساعت را هماهنگ می‌کند. FTP فایل انتقال می‌دهد و NFS فایل راه دور را در دسترس می‌گذارد. SSH دسترسی امن و RDP دسکتاپ راه دور می‌دهد. Firefox و Outlook برنامه‌های استفاده‌کننده از این پروتکل‌ها هستند.
6 und 5 · Darstellung und Sitzung|۶ و ۵ · نمایش و نشست :: ASCII und EBCDIC codieren Zeichen. ASN.1 beschreibt Datenstrukturen. Die Verschlüsselungsfunktion von SSL passt zu 6. Heute wird TLS verwendet. Der Sitzungsdienst von NetBIOS ist ein Beispiel für 5. Reale Protokolle halten die Modellgrenzen nicht immer ein.|ASCII و EBCDIC نویسه‌ها را کدگذاری می‌کنند. ASN.1 ساختار داده را شرح می‌دهد. رمزگذاری SSL در مدل به لایهٔ ۶ نزدیک است. امروز از TLS استفاده می‌شود. سرویس نشست NetBIOS نمونهٔ لایهٔ ۵ است. مرزهای مدل در دنیای واقعی همیشه دقیق نیستند.
4 und 3 · Transport und Vermittlung|۴ و ۳ · انتقال و مسیریابی :: TCP und UDP nutzen Port-Nummern. IP, IP-Adresse, Router und ICMP gehören zu 3. IPsec schützt IP-Verkehr. RIP berechnet Routen für Schicht 3, transportiert seine Nachrichten aber über UDP. Gib bei RIP an, ob nach Funktion oder Transport gefragt wird.|TCP و UDP از شمارهٔ پورت استفاده می‌کنند. IP، آدرس IP، روتر و ICMP در لایهٔ ۳ هستند. IPsec از ارتباط IP محافظت می‌کند. RIP مسیرهای لایهٔ ۳ را محاسبه می‌کند ولی پیامش با UDP می‌رود. در جواب مشخص کن منظور وظیفه است یا روش انتقال.
2 · Sicherung|۲ · پیوند داده :: Switch und MAC-Adresse gehören hierher. PPP, HDLC und Frame Relay regeln die Übertragung von Rahmen. PAP authentifiziert bei PPP. L2TP transportiert Schicht-2-Daten im Tunnel. ARP vermittelt zwischen IPv4 und MAC. Ein Ethernet-Broadcast erreicht alle im VLAN. Auch auf IP-Ebene gibt es Broadcasts.|سوئیچ و MAC اینجا قرار دارند. PPP، HDLC و Frame Relay با فریم کار می‌کنند. PAP در PPP احراز هویت می‌کند. L2TP دادهٔ لایهٔ ۲ را در تونل می‌برد. ARP بین IPv4 و MAC ارتباط می‌دهد. پخش سراسری اترنت به همهٔ اعضای VLAN می‌رسد. در IP هم پخش سراسری وجود دارد.
1 · Übertragungsmedium und Übergänge|۱ · رسانه و مرز لایه‌ها :: Hub, DSL-Signal und die physische Kollision auf einer gemeinsamen Leitung betreffen 1. Ethernet, WiFi und FDDI beschreiben sowohl Signale als auch den Zugriff auf das Medium. Bluetooth umfasst zusätzlich höhere Dienste. Der physische Stecker gehört zu 1, der MAC-Header zu 2.|هاب، سیگنال DSL و تصادم روی مسیر مشترک به ۱ مربوط‌اند. Ethernet، WiFi و FDDI هم سیگنال و هم دسترسی به رسانه را تعریف می‌کنند. Bluetooth سرویس‌های بالاتر هم دارد. سوکت فیزیکی در ۱ و سرآیند MAC در ۲ قرار دارد.
Bei einer Website gehört der Aufruf über HTTP zu 7, der Zielport zu 4, die IP des Servers zu 3, die MAC des Gateways zu 2 und das Funksignal zu 1.|در باز کردن سایت، HTTP در ۷، پورت مقصد در ۴، IP سرور در ۳، آدرس MAC دروازه در ۲ و سیگنال رادیویی در ۱ است.
Ein Browser ist kein Protokoll. Nenne in der Begründung die konkrete Funktion, die du zuordnest.|مرورگر پروتکل نیست. هنگام پاسخ، کار مشخصی را که به لایه نسبت می‌دهی نام ببر.
Bestimme zuerst die Aufgabe und danach die Schicht.|اول وظیفه را تشخیص بده، بعد لایه را.

ASCII|Zeichencode, ursprünglich mit sieben Bit.|کد نویسه با هفت بیت در نسخهٔ اصلی.
EBCDIC|Zeichencode aus der IBM-Welt, mit anderen Werten als ASCII.|کد نویسهٔ IBM با مقادیر متفاوت از ASCII.
ASN.1|Notation für die Struktur von Daten.|روش تعریف ساختار داده‌ها.
NetBIOS|Bietet unter anderem einen Sitzungsdienst.|از جمله سرویس نشست را فراهم می‌کند.
ICMP|Transportiert IP-Kontrollmeldungen wie Echo Request.|پیام‌های کنترلی IP مثل درخواست اکو.
RIP|Tauscht Routinginformationen über UDP aus.|اطلاعات مسیر را با UDP مبادله می‌کند.

Warum passt EBCDIC zur Darstellungsschicht?|چرا EBCDIC به لایهٔ نمایش مربوط است؟
Es schaltet Ports.|پورت‌ها را وصل می‌کند.
Es legt Codes für Zeichen fest.|برای نویسه‌ها کد تعیین می‌کند.
Es ermittelt Routen.|مسیر پیدا می‌کند.
Es prüft die Funkstärke.|قدرت سیگنال را می‌سنجد.
Was muss vereinbart sein, damit zwei Geräte denselben Buchstaben anzeigen?|برای نمایش یک حرف در دو دستگاه چه چیزی باید یکسان باشد؟
Überlege, wie aus einer Zahl ein Zeichen wird.|فکر کن چطور یک عدد به حرف تبدیل می‌شود.
Die Darstellungsschicht behandelt unter anderem Zeichencodierungen. ASCII und EBCDIC können demselben Buchstaben verschiedene Werte zuweisen.|کدگذاری نویسه‌ها کار لایهٔ نمایش است. یک حرف می‌تواند در ASCII و EBCDIC عدد متفاوتی داشته باشد.
`);
 add('nic','mac',6,3,`
Der Netzwerkadapter (NIC)|کارت شبکه (NIC)
Die Netzwerkkarte, kurz NIC für Network Interface Card, verbindet einen Rechner mit einem Netz. Sie setzt Daten in elektrische, optische oder Funksignale um und nimmt ankommende Rahmen entgegen.|کارت شبکه یا NIC کامپیوتر را به شبکه وصل می‌کند. داده را به سیگنال برقی، نوری یا رادیویی تبدیل می‌کند و فریم‌های ورودی را تحویل می‌گیرد.
Erkenne zwei Bauformen und unterscheide Einschalten, Netzstart und normale Datenübertragung.|دو نوع کارت را تشخیص بده و فرق روشن کردن، بوت شبکه و انتقال عادی را بفهم.
Woran erkenne ich die Karte?|کارت را از کجا بشناسم؟ :: Suche zuerst das Metallblech. Hier steckt später das Netzwerkkabel oder ein optisches Modul. Die goldenen Kontakte unten verbinden die Karte mit dem Mainboard. Manche PCs haben den Adapter bereits fest eingebaut.|اول صفحهٔ فلزی را پیدا کن. کابل شبکه یا ماژول نوری در این سمت وصل می‌شود. اتصال طلایی پایین، کارت را به مادربورد وصل می‌کند. بعضی کامپیوترها کارت شبکهٔ داخلی دارند. :: nic nic2
Kupfer, Glas oder Funk?|مس، فیبر یا وای‌فای؟ :: Für ein übliches Kupferkabel brauchst du die RJ45-Buchse. Bei einer Karte mit SFP- oder SFP+-Schacht wählst du ein passendes Modul. Ein WLAN-Adapter arbeitet mit Funk. Eine Karte kann mehrere Anschlüsse haben.|برای کابل مسی معمولی سوکت RJ45 لازم است. اگر کارت جایگاه SFP یا SFP+ دارد، ماژول متناسب انتخاب کن. کارت وای‌فای با امواج کار می‌کند. یک کارت می‌تواند چند پورت داشته باشد.
Adapter unter Windows finden|پیدا کردن کارت در ویندوز :: Öffne die Eingabeaufforderung und gib ipconfig /all ein. Suche den verbundenen Adapter. Beschreibung nennt das Modell, Physische Adresse die MAC. Lies darunter IPv4-Adresse, Subnetzmaske, Standardgateway, DHCP- und DNS-Server ab.|در خط فرمان ویندوز ipconfig /all را اجرا کن. کارت متصل را پیدا کن. Beschreibung مدل و Physische Adresse آدرس MAC را نشان می‌دهد. پایین‌تر IPv4، ماسک، دروازه، سرور DHCP و DNS را بخوان.
Wake-on-LAN und PXE|بیدار کردن و بوت از شبکه :: Bei Wake-on-LAN wartet die mit Standby-Strom versorgte Karte auf ein Magic Packet. Beim Netzwerkstart lädt die Firmware über PXE die Startdatei vom Server. Dazu erhält der Rechner zuerst Netzparameter über DHCP. Früher steckte die Startlogik häufig in einem Boot-ROM oder Boot-PROM.|در Wake-on-LAN کارت با برق آماده‌به‌کار منتظر Magic Packet است. هنگام بوت شبکه، میان‌افزار با PXE فایل آغازین را از سرور می‌گیرد. ابتدا تنظیمات شبکه را از DHCP می‌گیرد. قبلاً این قابلیت در Boot-ROM یا Boot-PROM قرار داشت.
Ein Schul-PC soll nachts automatisch neu installiert werden. Die Netzwerkkarte weckt ihn auf. Die Firmware wählt den Netzwerkstart und lädt das Installationssystem vom Server.|کمپیوتر مکتب شب باید دوباره نصب شود. ابتدا کارت آن را بیدار می‌کند. بعد میان‌افزار بوت شبکه را انتخاب می‌کند و برنامهٔ نصب را از سرور می‌گیرد.
Ohne Standby-Strom kann die Karte kein Wecksignal empfangen. Wake-on-LAN allein lädt auch kein Betriebssystem.|بدون برق آماده‌به‌کار، کارت پیام بیداری نمی‌گیرد. Wake-on-LAN به‌تنهایی سیستم‌عامل بارگیری نمی‌کند.
Die NIC verbindet, Wake-on-LAN weckt, PXE startet über das Netz.|کارت شبکه وصل می‌کند، Wake-on-LAN بیدار می‌کند و PXE از شبکه بوت می‌کند.

NIC|Schnittstelle zwischen Computer und Netz.|رابط کامپیوتر و شبکه.
RJ45|Übliche Bezeichnung des achtpoligen Ethernet-Steckers.|نام رایج سوکت هشت‌پایهٔ اترنت.
PXE|Startumgebung für das Booten über das Netz.|محیط بوت از طریق شبکه.
Magic Packet|Wecknachricht mit der MAC-Adresse des Zieladapters.|پیام بیداری دارای MAC کارت مقصد.
Wake-on-LAN|Aufwecken geeigneter Geräte über das Netz.|بیدار کردن دستگاه سازگار از راه شبکه.
ipconfig /all|Zeigt unter Windows die Details aller IP-Adapter.|نمایش جزئیات کارت‌های شبکه در ویندوز.

Ein PC läuft bereits und soll sein Startabbild vom Server laden. Welches Verfahren ist gemeint?|کامپیوتر روشن است و باید فایل بوت را از سرور بگیرد. کدام روش مناسب است؟
Wake-on-LAN|بیداری از شبکه
STP|درخت پوشا
DNS|تبدیل نام
PXE|بوت شبکه با PXE
Der PC hat bereits Strom.|کامپیوتر از قبل روشن است.
Gesucht ist eine Funktion der Start-Firmware.|دنبال قابلیت میان‌افزار هنگام بوت باش.
PXE organisiert den Start über die Netzwerkkarte. Das Wecksignal wird schon vorher benötigt, falls das Gerät schläft.|PXE بوت از کارت شبکه را ممکن می‌کند. فقط اگر دستگاه خواب باشد پیش از آن پیام بیداری نیاز دارد.
`);
 add('mac','mac',6,1,`
MAC-Adressen lesen|خواندن آدرس MAC
Eine Ethernet-MAC-Adresse kennzeichnet eine Schnittstelle auf dem lokalen Übertragungsabschnitt. Ein Laptop hat für LAN und WLAN üblicherweise verschiedene Adressen.|آدرس MAC یک رابط را در مسیر محلی مشخص می‌کند. کارت کابلی و وای‌فای یک لپ‌تاپ معمولاً آدرس متفاوت دارند.
Zerlege eine MAC-Adresse in Bytes und erkenne Einzel- und Gruppenadressen.|آدرس را به بایت‌ها تقسیم کن و آدرس فردی و گروهی را تشخیص بده.
Sechs Bytes lesen|خواندن شش بایت :: 00:80:41:AE:FD:7E besteht aus sechs Hexadezimalpaaren. Zwei Stellen ergeben acht Bit, insgesamt also 48 Bit. In einem klassischen globalen MA-L-Block bilden die ersten drei Bytes die Herstellerkennung OUI. Die Organisation vergibt den Rest.|آدرس 00:80:41:AE:FD:7E شش جفت رقم هگزادسیمال دارد. هر جفت ۸ بیت و مجموع آن ۴۸ بیت است. در نوع رایج MA-L سه بایت اول شناسهٔ سازمان یا OUI و ادامه به انتخاب سازمان است.
Die letzten beiden Bits des ersten Bytes|دو بیت آخر بایت اول :: Schreibe das erste Byte binär. Ganz rechts steht I/G. Eine 0 bedeutet Einzeladresse, eine 1 Gruppenadresse. Links daneben steht U/L. Eine 0 bezeichnet universelle, eine 1 lokale Verwaltung. Beispiel 02 = 00000010 ist lokal und individuell.|اولین بایت را دودویی بنویس. بیت راست I/G است. صفر یعنی تکی و یک یعنی گروهی. بیت کنار آن U/L است. صفر یعنی مدیریت جهانی و یک یعنی محلی. مثلاً 02 برابر 00000010 و آدرس تکی محلی است.
Besondere Ziele|مقصدهای خاص :: FF:FF:FF:FF:FF:FF erreicht alle im lokalen Ethernet-Bereich. IPv4-Multicast nutzt 01:00:5E mit 23 variablen Bits, IPv6-Multicast beginnt mit 33:33. Bei privater WLAN-Adressierung kann sich die verwendete MAC ändern, obwohl die Werksadresse gleich bleibt.|آدرس FF:FF:FF:FF:FF:FF به همهٔ دستگاه‌های محدودهٔ اترنت می‌رسد. مولتی‌کست IPv4 با 01:00:5E و ۲۳ بیت متغیر و مولتی‌کست IPv6 با 33:33 آغاز می‌شود. در وای‌فای خصوصی آدرس استفاده‌شده می‌تواند عوض شود در حالی که آدرس کارخانه ثابت می‌ماند.
Aus AE wird 1010 1110, denn A steht für 10 und E für 14. Alle sechs Bytes lauten 00000000 10000000 01000001 10101110 11111101 01111110.|در AE حرف A برابر ده یا 1010 و E برابر چهارده یا 1110 است. شش بایت به ترتیب 00000000 10000000 01000001 10101110 11111101 01111110 هستند.
Eine MAC ist kein Identitätsnachweis. Ein Treiber kann eine andere Adresse verwenden. Ein MAC-Filter allein schützt deshalb unzureichend.|آدرس MAC هویت شخص را ثابت نمی‌کند. درایور می‌تواند آدرس دیگری به‌کار ببرد. فیلتر MAC به‌تنهایی کافی نیست.
Erstes Byte prüfen, dann Empfängergruppe und Vergabeart getrennt angeben.|بایت اول را بخوان، سپس نوع گیرنده و روش تخصیص را جدا مشخص کن.

MAC-Adresse|Lokale Schnittstellenadresse, bei Ethernet 48 Bit.|آدرس رابط محلی با ۴۸ بیت در اترنت.
OUI|Organisationskennung der IEEE.|شناسهٔ سازمانی IEEE.
I/G-Bit|Niederwertigstes Bit des ersten Bytes, Einzel- oder Gruppenziel.|کم‌ارزش‌ترین بیت بایت اول برای فردی یا گروهی بودن.
U/L-Bit|Kennzeichnung universeller oder lokaler Verwaltung.|بیت مدیریت جهانی یا محلی آدرس.
Multicast|Übertragung an eine ausgewählte Empfängergruppe.|ارسال به گروه مشخص گیرنده‌ها.

Was verrät das erste MAC-Byte 02?|بایت اول 02 چه چیزی را نشان می‌دهد؟
Universelle Gruppenadresse|گروهی جهانی
Lokale Einzeladresse|تکی محلی
Lokale Gruppenadresse|گروهی محلی
Ethernet-Broadcast|پخش همگانی اترنت
Schreibe 02 als acht Bits.|عدد 02 را هشت‌بیتی بنویس.
Untersuche die beiden rechten Stellen von 00000010 getrennt.|دو رقم سمت راست 00000010 را جدا بررسی کن.
I/G ist 0 und U/L ist 1. Damit bezeichnet die Adresse eine lokal verwaltete Schnittstelle.|بیت I/G صفر و U/L یک است. آدرس تکی و محلی است.
`);
 add('duplex','sw',5,0,`
Duplex, Autonegotiation und MTU|دوطرفه بودن، مذاکرهٔ خودکار و MTU
Beide Enden eines Ethernet-Links müssen dieselbe Geschwindigkeit und Betriebsart verwenden. Die MTU begrenzt, wie groß die übertragene Nutzlast sein darf.|هر دو طرف اتصال اترنت باید سرعت و حالت کاری یکسان داشته باشند. MTU حد اندازهٔ دادهٔ قابل انتقال را مشخص می‌کند.
Unterscheide einen Duplexfehler von einem Größenproblem.|مشکل حالت ارتباط را از مشکل اندازهٔ بسته تشخیص بده.
Senden und empfangen|ارسال و دریافت :: Bei Halbduplex teilen sich die Teilnehmer den Kanal und senden abwechselnd. Bei Vollduplex kann jede Seite gleichzeitig senden und empfangen. Autonegotiation handelt die gemeinsam unterstützte Betriebsart aus. Prüfe zunächst beide Enden auf Automatik.|در نیمه‌دوطرفه دستگاه‌ها نوبتی می‌فرستند. در تمام‌دوطرفه دو طرف هم‌زمان می‌فرستند و می‌گیرند. در مذاکرهٔ خودکار دستگاه‌ها حالت مشترک را انتخاب می‌کنند. ابتدا تنظیم خودکار هر دو طرف را بررسی کن. :: duplex
Wie groß ist der Rahmen?|فریم چه اندازه است؟ :: Bei einer Ethernet-MTU von 1500 Byte passen üblicherweise 1500 Byte IP-Paket in einen Rahmen. Ohne VLAN kommen 14 Byte Ethernet-Kopf und 4 Byte FCS hinzu. Jumbo-Frames erlauben größere Nutzlasten, oft um 9000 Byte, wenn die ganze Strecke sie unterstützt.|با MTU برابر ۱۵۰۰ بایت، بستهٔ IP معمولاً تا ۱۵۰۰ بایت جا می‌شود. بدون VLAN چهارده بایت سرآیند و چهار بایت FCS اضافه می‌شود. فریم جامبو بار بزرگ‌تر، اغلب حدود ۹۰۰۰ بایت، می‌برد به شرط پشتیبانی کل مسیر.
Zwei Server erlauben 9000 Byte, der Switch dazwischen nur Standardrahmen. Kleine Nachrichten kommen an, große Rahmen können verworfen werden. Vergleiche die Grenzwerte aller beteiligten Ports.|دو سرور ۹۰۰۰ بایت را قبول می‌کنند ولی سوئیچ وسط فقط فریم عادی را می‌پذیرد. پیام کوچک می‌رسد و فریم بزرگ ممکن است حذف شود. حد همهٔ پورت‌های مسیر را مقایسه کن.
Eine höhere MTU erhöht die physische Leitungsgeschwindigkeit nicht. Sie kann bei großen Übertragungen den Anteil der Kopfdaten senken.|MTU بزرگ‌تر سرعت فیزیکی را بالا نمی‌برد. می‌تواند سهم سرآیند را در انتقال بزرگ کم کند.
Betriebsart an beiden Enden prüfen, Rahmengröße auf dem gesamten Weg.|حالت کار را در دو طرف و اندازهٔ فریم را در کل مسیر بررسی کن.

Halbduplex|Abwechselnd senden und empfangen.|ارسال و دریافت نوبتی.
Vollduplex|Gleichzeitig senden und empfangen.|ارسال و دریافت هم‌زمان.
Autonegotiation|Automatische Einigung auf gemeinsame Link-Eigenschaften.|توافق خودکار دربارهٔ ویژگی‌های لینک.
MTU|Maximale Größe der Nutzlast einer Übertragungseinheit.|حداکثر اندازهٔ دادهٔ قابل حمل.
Jumbo-Frame|Ethernet-Rahmen mit mehr als 1500 Byte Nutzlast.|فریم اترنت با بار بیش از ۱۵۰۰ بایت.

Wie groß ist ein ungetaggter Ethernet-Rahmen mit 1500 Byte Nutzlast einschließlich FCS, ohne Präambel?|فریم اترنت بدون تگ با بار ۱۵۰۰ بایت و FCS، بدون مقدمه، چند بایت است؟
1518 Byte|۱۵۱۸ بایت
1500 Byte|۱۵۰۰ بایت
1514 Byte|۱۵۱۴ بایت
9000 Byte|۹۰۰۰ بایت
Die Nutzlast ist nur der mittlere Teil.|بار تنها بخش وسط است.
Addiere Kopf und Prüfwert.|سرآیند و مقدار کنترلی را هم جمع کن.
14 + 1500 + 4 ergibt 1518 Byte.|۱۴ بایت سرآیند، ۱۵۰۰ بایت داده و ۴ بایت کنترل برابر ۱۵۱۸ است.
`);
 add('switching','sw',7,2,`
Vom Repeater zur MAC-Tabelle|از تکرارکننده تا جدول MAC
Ein Repeater erneuert Signale. Eine Bridge liest dagegen die Adressen eines Rahmens und entscheidet, ob er auf die andere Seite muss. Ein Switch arbeitet wie eine Bridge mit vielen Ports.|تکرارکننده سیگنال را بازسازی می‌کند. پل آدرس فریم را می‌خواند و تصمیم می‌گیرد آیا آن را به سمت دیگر بفرستد. سوئیچ مانند یک پل چندپورته است.
Fülle eine zunächst leere MAC-Tabelle nach zwei Sendungen.|جدول خالی MAC را پس از دو ارسال تکمیل کن.
Schicht 1 · Repeater und Hub|لایهٔ ۱ · تکرارکننده و هاب :: Ein Repeater regeneriert das Signal zwischen zwei Abschnitten. Ein Hub wiederholt es auf allen anderen Ports. Alle teilen die Bandbreite und eine Kollisionsdomäne. Im Funk erweitert ein Repeater die Reichweite, benötigt bei gleichem Kanal aber zusätzliche Sendezeit.|تکرارکننده سیگنال را بین دو قسمت بازسازی می‌کند. هاب آن را به تمام پورت‌های دیگر می‌فرستد. همه پهنای باند و یک حوزهٔ تصادم را شریک‌اند. تکرارکنندهٔ بی‌سیم برد را بیشتر می‌کند ولی روی همان کانال زمان بیشتری می‌خواهد. :: repeater hub
Schicht 2 · Bridge|لایهٔ ۲ · پل :: Liegt das bekannte Ziel im selben Segment wie der Absender, lässt die Bridge den Rahmen dort. Liegt es auf der anderen Seite, leitet sie ihn weiter. Eine WLAN-Bridge kann auch zwei Netzabschnitte über Funk verbinden.|اگر مقصد شناخته‌شده در قسمت فرستنده باشد پل فریم را همان‌جا نگه می‌دارد. اگر در سمت دیگر باشد آن را می‌فرستد. پل بی‌سیم می‌تواند دو قسمت شبکه را با امواج وصل کند. :: bridge
Lernen, suchen, weiterleiten|یادگیری، جست‌وجو و ارسال :: Der Switch speichert Quell-MAC, Eingangsport und VLAN in seiner Tabelle (SAT). Dann sucht er die Ziel-MAC. Ein unbekanntes Ziel führt zum Fluten der anderen freigegebenen Ports im selben VLAN. Alte dynamische Einträge laufen nach einer Zeit ab.|سوئیچ MAC مبدأ، پورت ورودی و VLAN را در جدول SAT ثبت می‌کند. بعد MAC مقصد را می‌جوید. اگر ناشناخته باشد، فریم را به پورت‌های مجاز دیگر همان VLAN می‌فرستد. ورودی‌های پویای قدیمی بعد از مدتی حذف می‌شوند. :: switch
A sendet von Port 2 an B. Die Tabelle ist leer. Der Switch lernt A an 2 und flutet. B antwortet an Port 5. Jetzt lernt er B an 5 und sendet nur zu Port 2. Beim nächsten Mal kennt er beide Wege.|دستگاه A از پورت ۲ به B می‌فرستد. جدول خالی است. سوئیچ A را روی ۲ یاد می‌گیرد و فریم را پخش می‌کند. پاسخ B از پورت ۵ می‌آید. سوئیچ B را روی ۵ ثبت می‌کند و فقط به ۲ می‌فرستد. حالا هر دو مسیر را می‌داند.
Ein Hub verändert die Zieladresse nicht. Auch ein unbekannter Unicast bleibt beim Fluten ein Unicast.|هاب آدرس مقصد را عوض نمی‌کند. فریم تک‌مقصدی ناشناخته با پخش روی چند پورت تبدیل به برودکست نمی‌شود.
Quelladresse lernen, Zieladresse suchen, Ausgang auswählen.|مبدأ را یاد بگیر، مقصد را جست‌وجو کن، خروجی را انتخاب کن.

SAT|Source Address Table eines Switches.|جدول آدرس‌های مبدأ در سوئیچ.
Flooding|Weitergabe über alle passenden Ports außer dem Eingang.|ارسال به پورت‌های مجاز به جز پورت ورودی.
Aging|Entfernen veralteter dynamischer Tabelleneinträge.|حذف ورودی‌های پویای قدیمی.
Unicast|Rahmen an genau eine Zieladresse.|فریم با مقصد تکی.

A an Port 2 und B an Port 5 sind bekannt. Wohin geht die Antwort von B an A?|آدرس A روی ۲ و B روی ۵ ثبت است. پاسخ B به A به کجا می‌رود؟
An alle Ports|همهٔ پورت‌ها
Nur an Port 5|فقط پورت ۵
Nur an Port 2|فقط پورت ۲
Zum Router|به روتر
Suche den Empfänger der Antwort.|گیرندهٔ پاسخ را پیدا کن.
Der Eintrag für A legt den Ausgang fest.|ورودی A خروجی را تعیین می‌کند.
Das Ziel A ist an Port 2 bekannt. Der Switch muss nicht fluten.|مقصد A روی پورت ۲ شناخته شده و پخش لازم نیست.
`);
 add('schleifen','sw',6,1,`
Switching-Verfahren und redundante Wege|روش‌های سوئیچینگ و مسیرهای جایگزین
Beim Switching entscheidet das Gerät, wann und über welchen Port ein Rahmen weitergeht. Geschwindigkeit, Fehlerprüfung und Ausfallsicherheit haben dabei verschiedene Aufgaben.|هنگام سوئیچینگ دستگاه زمان و پورت ارسال فریم را انتخاب می‌کند. سرعت، کنترل خطا و مسیر جایگزین هر کدام وظیفهٔ جدا دارند.
Erkläre die Wahl eines Verfahrens für Telefonie und den Schutz vor Schleifen.|روش مناسب تلفن شبکه و جلوگیری از حلقه را توضیح بده.
Wann darf der Frame weiter?|چه زمانی فریم ارسال شود؟ :: Cut-Through beginnt, sobald die benötigte Zielinformation vorliegt. Das spart Wartezeit. Store-and-Forward empfängt den ganzen Rahmen und prüft die FCS vor der Weitergabe. Adaptive Switches können bei vielen Fehlern zur vollständigen Prüfung wechseln.|در Cut-Through به‌محض رسیدن اطلاعات لازم مقصد، ارسال شروع می‌شود و تأخیر کمتر است. در Store-and-Forward ابتدا تمام فریم و FCS بررسی می‌شود. در نوع تطبیقی، دستگاه با زیاد شدن خطا می‌تواند به کنترل کامل تغییر کند.
Was passiert im Dreieck?|در مثلث سوئیچ‌ها چه اتفاقی می‌افتد؟ :: In einer geschlossenen Schleife kann ein Broadcast immer wieder ankommen und vervielfacht werden. Das Spanning Tree Protocol (STP) hält einen redundanten Weg für normale Daten gesperrt. Bei Ausfall kann es den Weg neu berechnen.|در حلقهٔ بسته برودکست می‌تواند مدام برگردد و تکثیر شود. پروتکل STP یک مسیر اضافی را برای دادهٔ معمولی مسدود نگه می‌دارد. با خرابی مسیر، مسیر فعال را دوباره تعیین می‌کند. :: stp
Mehrere Leitungen nutzen|استفاده از چند کابل :: EtherChannel bündelt passende Verbindungen zu einem logischen Link. LACP kann das Bündel aushandeln. Mehrere Datenströme können sich verteilen. Auto-MDI-X löst eine andere Aufgabe und ordnet die Sende- und Empfangspaare des Kupferports automatisch zu.|EtherChannel چند اتصال سازگار را یک لینک منطقی می‌کند. LACP تشکیل گروه را هماهنگ می‌کند. چند جریان می‌توانند تقسیم شوند. Auto-MDI-X جفت‌سیم‌های ارسال و دریافت را خودکار تطبیق می‌دهد.
Für VoIP zählt eine gleichmäßige Ankunft. Cut-Through reduziert die Wartezeit im Switch. Bei überlasteten Leitungen helfen passende Priorisierung (QoS) und genügend Bandbreite. Auch Store-and-Forward kann Sprache gut übertragen.|برای تماس اینترنتی رسیدن منظم بسته‌ها مهم است. Cut-Through انتظار داخل سوئیچ را کم می‌کند. هنگام ازدحام اولویت‌بندی QoS و پهنای باند کافی مهم‌اند. روش ذخیره و ارسال هم می‌تواند صدا را خوب انتقال دهد.
Zwei gebündelte Gigabit-Leitungen verdoppeln nicht automatisch die Geschwindigkeit eines einzelnen Downloads.|دو اتصال یک‌گیگابیتی تجمیع‌شده لزوماً سرعت یک دانلود را دو برابر نمی‌کنند.
STP verhindert Schleifen. LACP organisiert ein Bündel. QoS priorisiert Verkehr.|STP جلوی حلقه را می‌گیرد، LACP لینک‌ها را تجمیع می‌کند و QoS ترافیک را اولویت می‌دهد.

Cut-Through|Früher Weiterleitungsbeginn.|آغاز زودهنگام ارسال فریم.
Store-and-Forward|Erst vollständig empfangen und prüfen.|دریافت و بررسی کامل پیش از ارسال.
STP|Sorgt für eine schleifenfreie aktive Topologie.|جلوگیری از حلقه در مسیرهای فعال.
EtherChannel|Mehrere Leitungen als logischer Link.|استفادهٔ منطقی از چند اتصال به شکل یک لینک.
Auto-MDI-X|Passt Adernpaare für Senden und Empfangen an.|تنظیم خودکار جفت‌های ارسال و دریافت.
Jitter|Schwankende Laufzeit von Paketen.|تغییر تأخیر بین بسته‌ها.

Drei Switches bilden ein Dreieck. Was vermeidet eine aktive Schleife bei getrennten Links?|سه سوئیچ با لینک‌های جدا مثلث ساخته‌اند. چه چیزی از حلقه جلوگیری می‌کند؟
DHCP|سرویس DHCP
STP|پروتکل STP
Auto-MDI-X|تنظیم جفت‌سیم
PXE|بوت شبکه
Das Problem entsteht auf Schicht 2.|مشکل در لایهٔ ۲ است.
Ein Weg muss als Reserve verfügbar bleiben.|یک مسیر باید ذخیره بماند.
STP erzeugt einen schleifenfreien Baum und kann den Reserveweg bei Bedarf aktivieren.|پروتکل STP یک درخت بدون حلقه می‌سازد و مسیر ذخیره را در صورت نیاز فعال می‌کند.
`);
 add('schutz','dai',4,3,`
Sicherheit im lokalen Netz|امنیت شبکهٔ محلی
Ein Switch speichert Zuordnungen zwischen MAC-Adressen und Ports. Rechner speichern zusätzlich, welche MAC zu einer lokalen IPv4-Adresse gehört. Falsche Zuordnungen können den Datenweg verändern.|سوئیچ ارتباط MAC و پورت را ذخیره می‌کند. کامپیوتر هم ارتباط IPv4 محلی و MAC را نگه می‌دارد. اطلاعات اشتباه می‌تواند مسیر داده را تغییر دهد.
Unterscheide drei Störungen und passende Schutzmaßnahmen.|سه مشکل و روش محافظت مناسب را تشخیص بده.
MAC-Flooding|پر شدن جدول :: Zu viele wechselnde Einträge können den verfügbaren Tabellenplatz erschöpfen. Unbekannte Ziele werden dann möglicherweise häufiger geflutet. Port Security begrenzt die erwarteten Adressen pro Anschluss. Meldungen und Grenzwerte müssen zum Gerät passen.|زیاد شدن ورودی‌های مختلف می‌تواند ظرفیت جدول را پر کند و پخش فریم ناشناخته بیشتر شود. Port Security تعداد آدرس‌های مجاز هر پورت را محدود می‌کند. حد آن باید متناسب با دستگاه باشد.
MAC-Spoofing|جعل هویت کارت :: Eine angegebene MAC kann sich ändern. Eine doppelte Adresse kann bei einem Wechsel zwischen Ports auffallen. Stärkere Zugangskontrolle wie 802.1X prüft eine Identität statt allein der angegebenen MAC.|آدرس اعلام‌شده می‌تواند تغییر کند. دیده شدن یک آدرس روی پورت‌های مختلف می‌تواند نشانهٔ مشکل باشد. کنترل دسترسی 802.1X هویت را هم بررسی می‌کند.
ARP-Spoofing und Zwischenstation|اطلاعات نادرست ARP و واسطه :: Eine falsche IP-MAC-Zuordnung kann Verkehr über einen unerwünschten Zwischenrechner leiten. Das nennt man einen Man-in-the-Middle-Angriff. Dynamic ARP Inspection kann Angaben gegen vertrauenswürdige Bindungen prüfen. Verschlüsselung mit geprüften Zertifikaten schützt zusätzlich.|اگر تطبیق IP و MAC نادرست باشد ترافیک ممکن است از واسطهٔ ناخواسته عبور کند. این را حملهٔ مرد میانی می‌گویند. Dynamic ARP Inspection اطلاعات را با رکوردهای معتبر مقایسه می‌کند. رمزگذاری با گواهی معتبر نیز کمک می‌کند.
Nach einem Routertausch ändert sich die MAC zum Gateway. Gleiche die Beobachtung mit der dokumentierten Änderung ab. Ist kein Austausch bekannt, informiere den zuständigen IT-Support.|پس از تعویض روتر ممکن است MAC دروازه تغییر کند. با گزارش تغییرات مقایسه کن. اگر تعویضی ثبت نیست به مسئول IT خبر بده.
Eine geänderte Adresse allein beweist keinen Angriff. Auch ein Gerätewechsel kann die Ursache sein.|تغییر آدرس به‌تنهایی حمله را ثابت نمی‌کند. ممکن است دستگاه تعویض شده باشد.
Prüfe, welche Tabelle betroffen ist und wer ihre Einträge bestätigen kann.|اول جدول مربوط و مرجع تأیید اطلاعات آن را مشخص کن.

ARP|Ordnet einer IPv4-Adresse im lokalen Link eine MAC-Adresse zu.|پیدا کردن MAC مربوط به IPv4 محلی.
Port Security|Begrenzt zulässige MAC-Adressen an einem Anschluss.|محدودکردن MACهای یک پورت.
802.1X|Zugangskontrolle mit Authentifizierung am Netzanschluss.|کنترل دسترسی با احراز هویت در شبکه.

Wo sucht ein PC die lokale Zuordnung zwischen Gateway-IP und MAC?|کامپیوتر ارتباط IP و MAC دروازه را کجا نگه می‌دارد؟
Im DNS-Cache|حافظهٔ DNS
Im Mailpostfach|صندوق ایمیل
Im Boot-ROM|حافظهٔ بوت
Im ARP-Cache|حافظهٔ ARP
Die IP ist schon bekannt.|آدرس IP را داری.
Es fehlt die lokale Adresse für den Ethernet-Rahmen.|آدرس محلی فریم اترنت لازم است.
Der ARP-Cache enthält die zuletzt gelernten lokalen IPv4-MAC-Zuordnungen.|حافظهٔ ARP ارتباط‌های آموخته‌شده بین IPv4 و MAC را نگه می‌دارد.
`);
 add('router','route',7,2,`
Router und Routingtabelle|روتر و جدول مسیریابی
Ein Router verbindet IP-Netze. Er liest die Ziel-IP des Pakets und findet über seine Routingtabelle den nächsten Schritt. Das ist eine Aufgabe der OSI-Schicht 3.|روتر شبکه‌های IP را وصل می‌کند. آدرس IP مقصد را می‌خواند و از روی جدول مسیریابی قدم بعدی را انتخاب می‌کند. این کار لایهٔ ۳ است.
Entscheide, welche Route passt und welche Adressen am Router wechseln.|مسیر مناسب را انتخاب کن و بگو کدام آدرس‌ها در روتر عوض می‌شوند.
Wann muss der PC zum Router?|چه وقت روتر لازم است؟ :: Der PC vergleicht seine Netzadresse mit der des Ziels anhand seiner Maske. Im selben Netz sendet er direkt. Für ein entferntes Ziel nutzt er eine passende Route, meist sein Standardgateway. Das Gateway muss auf dem lokalen Link erreichbar sein.|کامپیوتر با ماسک خودش آدرس شبکهٔ مبدأ و مقصد را مقایسه می‌کند. در همان شبکه مستقیم می‌فرستد. برای شبکهٔ دیگر از مسیر مناسب، معمولاً دروازهٔ پیش‌فرض، کمک می‌گیرد. دروازه باید در شبکهٔ محلی قابل دسترس باشد. :: router
Woher kommen Routen?|مسیرها از کجا می‌آیند؟ :: Ein aktives, konfiguriertes Interface liefert eine direkt verbundene Route. Statische Routen trägt die Administration ein. Dynamische Routen lernt der Router etwa über OSPF. Eine Route nennt Zielnetz und Ausgang oder nächsten Router (Next Hop).|رابط فعال دارای آدرس، مسیر مستقیم ایجاد می‌کند. مدیر مسیر ثابت می‌نویسد. مسیر پویا مثلاً از OSPF به دست می‌آید. هر مسیر شبکهٔ مقصد و خروجی یا روتر بعدی را نشان می‌دهد.
Welcher Eintrag gewinnt?|کدام مسیر برنده است؟ :: Zu 10.2.3.8 passen 10.0.0.0/8, 10.2.3.0/24 und 0.0.0.0/0. Das längste passende Präfix ist /24. Der Standardweg /0 greift erst, wenn kein genauerer Eintrag passt.|برای 10.2.3.8 مسیرهای 10.0.0.0/8 و 10.2.3.0/24 و 0.0.0.0/0 همه مطابق‌اند. پیشوند ۲۴ دقیق‌تر است. مسیر پیش‌فرض تنها وقتی انتخاب می‌شود که مسیر دقیق‌تری موجود نباشد.
Was ändert sich am Router?|چه چیز در روتر عوض می‌شود؟ :: Der Router entfernt den Rahmen, senkt die IPv4-TTL um eins und wählt den Ausgang. Für die nächste Ethernet-Strecke baut er einen neuen Rahmen mit neuen MAC-Adressen. Ohne NAT bleiben die IP-Adressen von Sender und Ziel gleich.|روتر فریم را باز می‌کند، TTL بستهٔ IPv4 را یک واحد کم می‌کند و خروجی را انتخاب می‌کند. برای مسیر بعدی فریم جدید با MACهای جدید می‌سازد. بدون NAT آدرس IP مبدأ و مقصد ثابت می‌ماند.
AS01 mit 192.168.10.11/24 sendet an WS01 mit 192.168.20.21/24. Der erste Rahmen geht an die MAC des Gateways 192.168.10.1. Die Ziel-IP bleibt 192.168.20.21. Auf der rechten Seite erreicht der nächste Rahmen direkt WS01.|کامپیوتر AS01 با 192.168.10.11/24 به WS01 با 192.168.20.21/24 می‌فرستد. مقصد اولین فریم MAC دروازهٔ 192.168.10.1 است. IP مقصد 192.168.20.21 می‌ماند. سمت راست، فریم جدید مستقیم به WS01 می‌رود.
Die Ziel-IP eines entfernten Servers wird nicht durch die Gateway-IP ersetzt.|آدرس IP دروازه جای IP سرور دور را نمی‌گیرد.
IP bezeichnet das Endziel, die Ziel-MAC den nächsten Empfänger auf dieser Strecke.|IP مقصد نهایی و MAC مقصد، گیرندهٔ گام فعلی را مشخص می‌کند.

Routingtabelle|Liste erreichbarer Präfixe und Wege.|فهرست شبکه‌های قابل دسترس و مسیرهایشان.
Next Hop|Nächster Router auf dem Weg zum Ziel.|روتر بعدی در راه مقصد.
Standardgateway|Lokaler Router für Ziele ohne speziellere Route.|روتر محلی برای مقصد بدون مسیر خاص.
Longest Prefix Match|Wahl der genauesten passenden Route.|انتخاب دقیق‌ترین مسیر مطابق.
TTL|IPv4-Zähler zur Begrenzung der Weiterleitungen.|شمارندهٔ محدود کردن تعداد گام‌های IPv4.

Welche Route gewinnt für 172.16.8.12?|برای 172.16.8.12 کدام مسیر برنده است؟
0.0.0.0/0|0.0.0.0/0
172.16.0.0/16|172.16.0.0/16
172.16.8.0/24|172.16.8.0/24
172.16.9.0/25|172.16.9.0/25
Streiche zuerst alle Netze, die das Ziel nicht enthalten.|اول شبکه‌هایی را که مقصد در آن‌ها نیست حذف کن.
Vergleiche danach die verbleibenden Präfixlängen.|طول پیشوندهای باقی‌مانده را مقایسه کن.
Das /25 gehört zum dritten Oktett 9. Von den passenden Routen beschreibt /24 das kleinste Netz.|پیشوند ۲۵ مربوط به اکتت سوم ۹ است. بین مسیرهای مطابق، ۲۴ کوچک‌ترین شبکه را دارد.
`);
 add('domaenen','sw',7,3,`
Kollisions- und Broadcastdomänen zählen|شمارش حوزه‌های تصادم و پخش همگانی
Eine Kollisionsdomäne ist ein geteilter Bereich, in dem gleichzeitige Sendungen zusammenstoßen können. Eine Broadcastdomäne umfasst alle Stationen, die denselben Ethernet-Broadcast empfangen können.|حوزهٔ تصادم محیط مشترکی است که ارسال‌های هم‌زمان می‌توانند با هم تداخل کنند. حوزهٔ برودکست شامل همهٔ گیرنده‌های یک پخش سراسری اترنت است.
Zähle in vier Skizzen nach derselben Regel. Beachte dabei die Symbole für Hub und Switch.|چهار نقشه را با یک قاعده بشمار و به تفاوت علامت هاب و سوئیچ دقت کن.
So wird gezählt|روش شمارش :: Eine durchgehende Gruppe aus Hubs und Repeatern zählt einmal. An einer Bridge oder einem Switch zählt jede belegte Ethernet-Strecke separat. Für Broadcasts markieren Router und VLAN-Grenzen neue Bereiche. Hier gilt pro LAN ein VLAN. Die Wolke bleibt außerhalb der Zählung.|هاب‌ها و تکرارکننده‌های به‌هم‌پیوسته یک حوزه‌اند. در پل یا سوئیچ هر مسیر اترنت استفاده‌شده را جدا بشمار. برای برودکست، روتر و مرز VLAN محدوده را جدا می‌کنند. در این مثال‌ها هر LAN یک VLAN دارد و ابر بیرونی حساب نمی‌شود.
A · Drei Hubs|الف · سه هاب :: Das Signal wird überall wiederholt. Die drei Hubs bilden gemeinsam eine Kollisionsdomäne und eine Broadcastdomäne.|سیگنال همه‌جا تکرار می‌شود. سه هاب با هم یک حوزهٔ تصادم و یک حوزهٔ برودکست دارند. :: dom-a
B · Zwei Hubs am Switch|ب · دو هاب روی یک سوئیچ :: Links ein gemeinsamer Abschnitt, rechts einer, dazu der Link zum Router. Das ergibt drei Abschnitte und eine LAN-Broadcastdomäne.|هاب چپ یک بخش، هاب راست یک بخش و لینک روتر هم یک بخش می‌سازد. جمعاً سه بخش و یک حوزهٔ برودکست محلی داریم. :: dom-b
C · Drei Switches|ج · سه سوئیچ :: Vier PC-Leitungen, zwei Uplinks und eine Router-Leitung ergeben sieben getrennte Ethernet-Strecken. Der Broadcast bleibt bis zum Router im selben VLAN.|چهار کابل کامپیوتر، دو لینک بالادست و یک اتصال روتر جمعاً هفت مسیر اترنت می‌شوند. پخش سراسری تا روتر در یک VLAN می‌ماند. :: dom-c
Zwei Router und vier LANs|دو روتر و چهار شبکهٔ محلی :: Am ersten Switch teilt der Hub einen Abschnitt für A und B. Mit dem Router-Uplink sind es zwei. Die drei anderen Switches haben je zwei PCs und einen Router-Uplink. Das ergibt 2 + 3 + 3 + 3 = 11 Ethernet-Abschnitte in vier LAN-Broadcastdomänen. Die rote Punkt-zu-Punkt-Verbindung ist ein fünftes IP-Netz.|در سوئیچ اول هاب A و B یک بخش است و با لینک روتر دو بخش می‌شود. سه سوئیچ دیگر هر کدام دو کامپیوتر و یک لینک روتر دارند. جمعاً ۱۱ بخش اترنت در چهار حوزهٔ پخش محلی داریم. ارتباط قرمز بین دو روتر پنجمین شبکهٔ IP است. :: dom
Aus den sieben Strecken in C werden nach klassischer Prüfungszählung sieben Kollisionsdomänen. Im heutigen Vollduplexbetrieb treten dort tatsächlich keine Ethernet-Kollisionen auf.|در روش کلاسیک امتحان برای نقشهٔ ج هفت حوزهٔ تصادم شمرده می‌شود. در حالت تمام‌دوطرفهٔ امروزی روی این مسیرها تصادم واقعی رخ نمی‌دهد.
Eine serielle Routerverbindung ist keine weitere Ethernet-Kollisionsdomäne. Gib immer an, ob die Aufgabe nur das LAN oder auch eine WAN-Strecke zählt.|ارتباط سریال دو روتر حوزهٔ تصادم اترنت نیست. همیشه بگو فقط LAN را می‌شماری یا مسیر WAN را هم حساب می‌کنی.
Zähle zuerst gemeinsame Medien und einzelne Links. Zeichne danach die Grenzen der Broadcasts ein.|اول محیط‌های مشترک و لینک‌های جدا را بشمار و بعد مرزهای برودکست را علامت بزن.

Kollisionsdomäne|Bereich möglicher Kollisionen bei geteiltem Medium.|محدودهٔ امکان تصادم در محیط مشترک.
Broadcastdomäne|Reichweite eines Ethernet-Broadcasts.|محدودهٔ رسیدن پخش همگانی اترنت.
VLAN|Logisch eigener Layer-2-Bereich.|بخش منطقی جدا در لایهٔ دوم.
Uplink|Verbindung zu einem übergeordneten Netzgerät.|اتصال به دستگاه بالادست.

Ein Switch verbindet drei PCs und einen Router, alle im selben VLAN. Wie viele LAN-Broadcastdomänen gibt es?|سه کامپیوتر و یک روتر به سوئیچی در یک VLAN وصل‌اند. چند حوزهٔ برودکست در LAN داریم؟
Vier|چهار
Drei|سه
Zwei|دو
Eine|یکی
Zähle hier keine Kabel.|اینجا کابل‌ها را نشمار.
Der Switch verteilt Broadcasts innerhalb eines VLANs.|سوئیچ برودکست را در همان VLAN پخش می‌کند.
Alle vier belegten Ports gehören zum selben VLAN und teilen den lokalen Broadcastbereich.|چهار پورت در یک VLAN هستند و یک محدودهٔ برودکست دارند.
`);
 add('pt','route',10,1,`
Packet Tracer · Netzwerk aufbauen|ساخت شبکه در Packet Tracer
In Packet Tracer baust du ein Netz aus vier PCs, drei Switches, einem Router und einem Server. Der Router verbindet zwei getrennte IPv4-Netze. Alle öffentlichen Adressen dieser Aufgabe bleiben in der isolierten Simulation.|در Packet Tracer شبکه‌ای با چهار کامپیوتر، سه سوئیچ، یک روتر و یک سرور می‌سازی. روتر دو شبکهٔ IPv4 را وصل می‌کند. آدرس‌های عمومی این تمرین فقط برای شبیه‌سازی جدا از شبکهٔ واقعی هستند.
Baue den Plan nach und prüfe beide Routeranschlüsse.|نقشه را بساز و هر دو رابط روتر را آزمایش کن.
1 · Geräte platzieren|۱ · چیدن دستگاه‌ها :: Wähle vier PC-PT, drei 2960-24TT, einen Cisco 1941 und einen Server-PT. Verbinde PC0 und PC1 mit Switch0, PC2 und PC3 mit Switch1. Verbinde beide Switches mit Switch2. Von dort geht es zu Router0 G0/0. Verbinde G0/1 direkt mit Server0. Nutze bei Bedarf die automatische Kabelwahl.|چهار PC-PT، سه سوئیچ 2960-24TT، یک روتر 1941 و یک Server-PT قرار بده. PC0 و PC1 را به Switch0 و PC2 و PC3 را به Switch1 وصل کن. هر دو سوئیچ را به Switch2 و آن را به G0/0 روتر وصل کن. رابط G0/1 مستقیم به Server0 می‌رود. می‌توانی انتخاب خودکار کابل را به‌کار ببری. :: pt
2 · Desktop → IP Configuration|۲ · تنظیم آدرس کامپیوترها :: Trage nacheinander ein. PC0 erhält 192.168.2.10, PC1 hat 192.168.2.11, PC2 hat 192.168.2.12 und PC3 hat 192.168.2.13. Für alle vier gilt die Maske 255.255.255.0 und das Gateway 192.168.2.1.|در Desktop و سپس IP Configuration به PC0 آدرس 192.168.2.10 بده. برای PC1 آدرس 192.168.2.11، برای PC2 آدرس 192.168.2.12 و برای PC3 آدرس 192.168.2.13 را وارد کن. ماسک هر چهار 255.255.255.0 و دروازه 192.168.2.1 است.
3 · Router und Server|۳ · روتر و سرور :: Aktiviere in Config beide GigabitEthernet-Ports mit Port Status On. G0/0 bekommt 192.168.2.1 mit 255.255.255.0. G0/1 bekommt 81.62.74.1 mit 255.0.0.0. Gib Server0 die Adresse 81.62.74.36, die Maske 255.0.0.0 und das Gateway 81.62.74.1.|در Config هر دو پورت را روی On بگذار. به G0/0 آدرس 192.168.2.1 و ماسک 255.255.255.0 بده. به G0/1 آدرس 81.62.74.1 و ماسک 255.0.0.0 بده. آدرس سرور 81.62.74.36، ماسک آن 255.0.0.0 و دروازهٔ آن 81.62.74.1 است.
4 · Erst die Nähe prüfen|۴ · آزمایش از نزدیک‌ترین نقطه :: Öffne auf PC0 den Command Prompt. Prüfe mit ping 192.168.2.1 den linken Anschluss. Prüfe auf dem Server mit ping 81.62.74.1 die Gegenseite. Beide Netze sind direkt angeschlossen, daher ist hier keine statische Zusatzroute nötig.|در Command Prompt کامپیوتر صفر با ping 192.168.2.1 رابط چپ را آزمایش کن. روی سرور با ping 81.62.74.1 رابط دیگر را بررسی کن. چون هر دو شبکه مستقیم به روتر وصل هستند مسیر ثابت اضافی لازم نیست.
Antwortet das linke Gateway, das rechte aber vom Server aus nicht, kontrolliere zuerst G0/1, das Kabel und die Servermaske. Speichere die funktionierende Topologie als eigene .pkt-Datei.|اگر دروازهٔ چپ پاسخ داد اما سرور از دروازهٔ راست پاسخی نگرفت، اول G0/1، کابل و ماسک سرور را بررسی کن. نقشهٔ سالم را با پسوند pkt ذخیره کن.
Für den Server gilt in dieser Übung /8. Ein gleich aussehender dritter Zahlenblock ist kein Grund, überall /24 einzutragen.|ماسک سرور در این تمرین ۸ بیت است. یکسان بودن عدد سوم دلیل استفاده از پیشوند ۲۴ در همه‌جا نیست.
Erst verkabeln, dann adressieren, Schnittstellen aktivieren und abschnittsweise testen.|اول کابل، بعد آدرس، فعال‌سازی رابط‌ها و آزمایش بخش‌به‌بخش.

Packet Tracer|Programm zur Simulation von Netzwerken.|نرم‌افزار شبیه‌سازی شبکه.
G0/0|Kurzform für GigabitEthernet 0/0.|نام کوتاه رابط گیگابیت صفر روی صفر.
Direkt verbundene Route|Weg über ein eigenes aktives Interface im Zielnetz.|مسیر از رابط فعال خود روتر در شبکهٔ مقصد.
Port Status|Zeigt unter anderem, ob ein Anschluss eingeschaltet ist.|نشان می‌دهد رابط فعال است یا خیر.

Welches Gateway muss Server0 in diesem Plan verwenden?|در این نقشه دروازهٔ سرور کدام است؟
192.168.2.1|192.168.2.1
81.62.74.1|81.62.74.1
81.62.74.36|81.62.74.36
192.168.2.13|192.168.2.13
Suche die Leitung, die direkt beim Server beginnt.|کابل مستقیم سرور را دنبال کن.
Lies die Adresse des angeschlossenen Routerports G0/1.|آدرس رابط G0/1 روتر را بخوان.
G0/1 liegt im selben Netz wie Server0 und ist dessen erster Schritt zu den PCs.|رابط G0/1 در همان شبکهٔ سرور است و اولین گام به‌سوی کامپیوترهاست.
`);
 add('simulation','route',6,0,`
Packet Tracer · Zwei Ping-Wege verfolgen|پیگیری دو مسیر پینگ
Ping sendet eine ICMP-Echo-Anfrage und wartet auf eine Antwort. Im Simulationsmodus kannst du jeden einzelnen Schritt beobachten.|پینگ درخواست ICMP Echo می‌فرستد و منتظر پاسخ می‌ماند. در حالت شبیه‌سازی می‌توانی هر گام را جدا ببینی.
Vergleiche dieselbe Übertragung mit und ohne Router.|انتقال را یک بار با روتر و یک بار بدون روتر مقایسه کن.
Filter und Einzelschritte|فیلتر و گام‌ها :: Wechsle von Realtime zu Simulation. Lass unter Edit Filters ARP und ICMP sichtbar. Nutze Capture/Forward für genau ein Ereignis und öffne das farbige Paket. Vergleiche die Register für eingehende und ausgehende PDU.|از Realtime به Simulation برو. در Edit Filters گزینه‌های ARP و ICMP را نگه دار. با Capture/Forward یک رویداد جلو برو و روی بستهٔ رنگی بزن. اطلاعات PDU ورودی و خروجی را مقایسه کن.
PC0 → PC3|از PC0 به PC3 :: Starte auf PC0 ping 192.168.2.13. Beide PCs liegen im Netz 192.168.2.0/24. Falls nötig fragt PC0 per ARP nach der MAC von PC3. Der Echo-Request geht über Switch0, Switch2 und Switch1 zu PC3. Router0 muss das Paket nicht weiterleiten.|روی PC0 دستور ping 192.168.2.13 را اجرا کن. هر دو در 192.168.2.0/24 هستند. اگر لازم باشد PC0 با ARP آدرس MAC کامپیوتر ۳ را می‌پرسد. درخواست از Switch0 و Switch2 و Switch1 به PC3 می‌رسد. نیازی به مسیریابی نیست. :: pt
PC2 → Server0|از PC2 به سرور :: Starte auf PC2 ping 81.62.74.36. Jetzt ermittelt PC2 die MAC von 192.168.2.1. Switch1 und Switch2 bringen den Rahmen zum Router. Er erstellt auf G0/1 einen neuen Rahmen für den Server. Die Antwort kommt über das Server-Gateway zurück. Im Plan gibt es zwei Broadcastdomänen, eine pro Routerseite. Die lokale ARP-Anfrage bleibt auf ihrer Seite.|در PC2 دستور ping 81.62.74.36 را اجرا کن. حالا کامپیوتر MAC دروازهٔ 192.168.2.1 را پیدا می‌کند. Switch1 و Switch2 فریم را به روتر می‌رسانند. روتر روی G0/1 فریم تازه به سرور می‌فرستد. پاسخ از راه دروازهٔ سرور برمی‌گردد. دو حوزهٔ برودکست داریم، یکی در هر طرف روتر. پرسش ARP از روتر عبور نمی‌کند.
Der erste Versuch wartet eventuell auf ARP. Wiederhole ihn und beobachte, welche ARP-Anfragen wegfallen. Misslingt nur der Rückweg, prüfe das Gateway am Server.|تلاش اول ممکن است منتظر ARP بماند. دوباره اجرا کن و ببین کدام درخواست ARP حذف شده است. اگر تنها مسیر برگشت خراب بود، دروازهٔ سرور را بررسی کن.
Ein Router kann die lokale ARP-Anfrage sehen, ohne den späteren Ping von PC0 zu PC3 weiterzuleiten.|روتر ممکن است پرسش محلی ARP را ببیند ولی پینگ بین PC0 و PC3 را مسیریابی نکند.
Gleiches Netz bedeutet Ziel-MAC des PCs. Anderes Netz bedeutet im ersten Rahmen Ziel-MAC des Gateways.|در شبکهٔ یکسان MAC خود مقصد و در شبکهٔ دیگر برای فریم اول MAC دروازه لازم است.

ICMP Echo Request|Ping-Anfrage an ein IP-Ziel.|درخواست پینگ به مقصد IP.
Echo Reply|Antwort auf eine Echo-Anfrage.|پاسخ به درخواست اکو.
PDU|Dateneinheit einer Protokollschicht.|واحد دادهٔ یک لایه.

Wessen MAC benötigt PC2 für den ersten Rahmen zum Server?|کامپیوتر ۲ برای اولین فریم به سرور MAC کدام دستگاه را می‌خواهد؟
Router0 G0/0|رابط G0/0 روتر
Server0|سرور
Switch1|سوئیچ ۱
PC0|کامپیوتر صفر
Liegt das Ziel im lokalen /24?|آیا مقصد داخل شبکهٔ محلی است؟
Der erste Empfänger muss das Paket ins zweite Netz weitergeben können.|اولین گیرنده باید بتواند بسته را وارد شبکهٔ دوم کند.
PC2 richtet den Ethernet-Rahmen an sein lokales Gateway 192.168.2.1. Das IP-Paket bleibt an Server0 adressiert.|کامپیوتر فریم را برای دروازهٔ محلی 192.168.2.1 می‌فرستد. مقصد بستهٔ IP همچنان سرور است.
`);
 add('rj45','sw',7,1,`
Vom PC zur Dose und zum Switch|از کامپیوتر تا پریز و سوئیچ
Eine Kupferstrecke besteht aus beweglichen Anschlusskabeln und einer festen Leitung in der Wand. Die Dose und das Patchpanel sind passive Übergabepunkte. Der Switch ist aktiv und benötigt Strom.|مسیر مسی شامل کابل انعطاف‌پذیر و کابل ثابت دیوار است. پریز و پچ‌پنل قطعات غیرفعال‌اند. سوئیچ فعال است و برق لازم دارد.
Folge einem Kabel und ordne alle acht Pins nach T568A oder T568B zu.|مسیر کابل را دنبال کن و هشت پایه را طبق T568A یا T568B مرتب کن.
1 · Vom Schreibtisch zur Wand|۱ · از میز تا دیوار :: Das Patchkabel enthält biegsame Litzen und meist zwei RJ45-Stecker. Das Verlegekabel in der Wand enthält meist massive Leiter. Glasfaser bis zum Arbeitsplatz heißt Fibre to the Desk (FTTD). Dafür braucht man passende Netzwerkschnittstellen.|پچ‌کابل رشته‌های انعطاف‌پذیر و معمولاً دو سوکت RJ45 دارد. کابل داخل دیوار بیشتر از سیم‌های مفتولی ساخته می‌شود. فیبر تا میز کار FTTD نام دارد و رابط سازگار می‌خواهد. :: rj45 dose
2 · Von der Dose zum Verteiler|۲ · از پریز تا رک :: Die Leitung endet hinten an der Dose und am Patchpanel. Beim LSA-Anschluss schneiden Kontakte durch die Isolierung. Ein Keystone ist ein einrastbares Anschlussmodul. Am Verteiler verbindet ein kurzes Patchkabel die beschriftete Buchse mit dem Switch.|کابل ثابت به پشت پریز و پچ‌پنل ختم می‌شود. در اتصال LSA تیغه از عایق می‌گذرد و با سیم تماس می‌گیرد. کیستون ماژولی است که در جایگاه خود قفل می‌شود. یک پچ‌کابل کوتاه سوکت شماره‌دار را به سوئیچ وصل می‌کند. :: dose-innen keystone lsa panel
3 · Pins 1 bis 8|۳ · پایهٔ ۱ تا ۸ :: Mit Blick auf die Steckerseite und der Rastnase oben zeigt die Abbildung Pin 1 links. T568A beginnt mit Weiß-Grün, Grün, Weiß-Orange, Blau, Weiß-Blau, Orange, Weiß-Braun, Braun. T568B tauscht das grüne und orange Paar. Blau und Braun bleiben gleich.|در تصویر از روبه‌روی سوکت و با گیره در بالا، پایهٔ ۱ سمت چپ است. ترتیب A سفیدسبز، سبز، سفیدنارنجی، آبی، سفیدآبی، نارنجی، سفیدقهوه‌ای و قهوه‌ای است. در B جفت سبز و نارنجی جابه‌جا می‌شوند. آبی و قهوه‌ای ثابت می‌مانند. :: pins
4 · Gerade oder gekreuzt?|۴ · مستقیم یا ضربدری؟ :: A an beiden Enden oder B an beiden Enden ergibt eine gerade Verbindung. A auf B kreuzt bei klassischem 10/100BASE-TX die Sende- und Empfangspaare. Auto-MDI-X korrigiert die Zuordnung an vielen modernen Ports automatisch.|اگر دو طرف A یا هر دو B باشند کابل مستقیم است. A در یک طرف و B در طرف دیگر جفت‌های ارسال و دریافت اترنت قدیمی ۱۰ یا ۱۰۰ را جابه‌جا می‌کند. Auto-MDI-X در بسیاری از پورت‌های جدید این کار را خودکار انجام می‌دهد.
Für einen typischen Gigabit-Kanal planst du 5 m zum Wandanschluss, 90 m feste Leitung und 5 m bis zum Switch. Das ergibt 100 m. Die Strecke verläuft über Dose und Patchpanel, nicht durch einen zusätzlichen Switch in der Wand.|برای اتصال معمولی گیگابیتی ۵ متر تا پریز، ۹۰ متر ثابت و ۵ متر تا سوئیچ در نظر بگیر. جمع ۱۰۰ متر می‌شود. پریز و پچ‌پنل در همین مسیرند.
Ein Patchpanel leitet nur die Kontakte durch. Es lernt keine Adressen und ersetzt keinen Switch.|پچ‌پنل فقط اتصال را ادامه می‌دهد. آدرس یاد نمی‌گیرد و جای سوئیچ را نمی‌گیرد.
Folge der Kette PC, Patchkabel, Dose, Verlegekabel, Patchpanel, Patchkabel, Switch.|مسیر را به ترتیب کامپیوتر، پچ‌کابل، پریز، کابل ثابت، پچ‌پنل، پچ‌کابل و سوئیچ دنبال کن.

Patchkabel|Flexibles Anschlusskabel.|کابل انعطاف‌پذیر اتصال دستگاه.
Verlegekabel|Fest installierte Leitung.|کابل نصب ثابت.
Patchpanel|Passiver Abschluss vieler fest verlegter Leitungen.|محل پایان چندین کابل ثابت.
LSA|Anschluss per Schneidklemmkontakt.|اتصال سیم با تیغهٔ فشاری.
Keystone|Einrastbares Anschlussmodul.|ماژول قابل نصب در قاب.
FTTD|Glasfaser bis zum Arbeitsplatz.|فیبر نوری تا میز کار.

Welche Leitung ist klassisch gerade beschaltet?|کدام حالت اتصال مستقیم است؟
A auf B|از A به B
B auf B|دو طرف B
B auf A|از B به A
Nur vier beliebige Adern|چهار سیم دلخواه
Vergleiche die Pin-Nummern an beiden Enden.|شمارهٔ پایه‌ها را در هر دو طرف مقایسه کن.
Jede Ader muss am gleichen Pin enden.|هر سیم باید به همان شماره در انتها برسد.
Bei B auf B sind alle acht Pins direkt verbunden. Auch A auf A wäre gerade.|در B به B هر هشت پایه مستقیم‌اند. A به A هم مستقیم است.
`);
 add('kupfer','sw',6,2,`
Twisted Pair, Schirmung und Kategorien|زوج تابیده، محافظ و ردهٔ کابل
Twisted Pair bedeutet, dass je zwei Adern umeinander gedreht sind. Der Empfänger wertet ihren Spannungsunterschied aus. Ähnliche Störungen auf beiden Adern heben sich dabei weitgehend auf.|در کابل زوج تابیده هر دو سیم به دور هم پیچیده‌اند. گیرنده تفاوت ولتاژ آن‌ها را می‌سنجد. به این ترتیب نویز مشابه روی دو سیم تا حد زیادی حذف می‌شود.
Lies einen Kabelaufdruck und entscheide, welche Leistung die gesamte Verbindung bietet.|نوشتهٔ روی کابل را بخوان و توان کل مسیر را تعیین کن.
Was stört das Signal?|چه چیزی سیگنال را خراب می‌کند؟ :: Mit der Länge sinkt die Signalstärke. Das ist Dämpfung. Eine benachbarte Leitung kann ein Signal einkoppeln. Dieses Übersprechen heißt am nahen Ende NEXT. Auch Motoren können von außen stören. Verdrillung, Abstand und fachgerechte Schirmung helfen.|با طول بیشتر قدرت سیگنال کم می‌شود که تضعیف نام دارد. اثر سیگنال جفت کناری در سمت نزدیک NEXT نامیده می‌شود. موتور هم می‌تواند از بیرون نویز وارد کند. تابیدگی، فاصله و محافظ مناسب کمک می‌کنند. :: paare patch
Vor und nach dem Schrägstrich|قبل و بعد از خط مورب :: Vor dem Strich steht der Gesamtschirm, danach der Paarschirm. U bedeutet ungeschirmt, F Folie und S Geflecht. U/UTP hat keinen Schirm, S/UTP nur ein äußeres Geflecht, U/FTP nur Folien um die Paare. Bei S/FTP, F/FTP und SF/FTP sind die Paare einzeln foliert. Außen liegt Geflecht, Folie oder beides.|قبل از خط، حفاظ کل کابل و بعد از آن حفاظ جفت‌هاست. U بدون حفاظ، F فویل و S بافت فلزی است. U/UTP بدون حفاظ، S/UTP تنها بافت بیرونی و U/FTP فقط فویل جفت‌ها دارد. در S/FTP و F/FTP و SF/FTP جفت‌ها فویل دارند و بیرون به ترتیب بافت، فویل یا هر دو دارد.
Kategorie und Frequenz|رده و فرکانس :: Cat 5 und 5e sind bis 100 MHz spezifiziert, Cat 6 bis 250, 6A bis 500, 7 bis 600, 7A bis 1000 und 8.1 sowie 8.2 bis 2000 MHz. Für 10GBASE-T über 100 m wird ein passender vollständiger Kanal benötigt, etwa Klasse EA mit Cat 6A.|ردهٔ ۵ و 5e تا ۱۰۰ مگاهرتز، ۶ تا ۲۵۰، 6A تا ۵۰۰، ۷ تا ۶۰۰، 7A تا ۱۰۰۰ و 8.1 و 8.2 تا ۲۰۰۰ مگاهرتز تعریف شده‌اند. برای ۱۰ گیگابیت در ۱۰۰ متر کل مسیر باید مناسب باشد، مثلاً کلاس EA با قطعات Cat 6A.
Ein Cat-7-Kabel liegt bereits in der Wand. Dose und Patchpanel sind Cat 6. Plane mit der Leistung der schwächeren Komponenten und messe den kompletten Kanal vor der Freigabe.|کابل دیوار Cat 7 ولی پریز و پچ‌پنل Cat 6 هستند. براساس ضعیف‌ترین قطعه برنامه‌ریزی کن و کل مسیر را پیش از تحویل اندازه بگیر.
MHz beschreibt die Frequenz. Die Datenrate in Mbit/s hängt zusätzlich vom Übertragungsverfahren und von der Länge ab.|مگاهرتز فرکانس است. سرعت داده به مگابیت بر ثانیه به روش انتقال و طول کابل هم بستگی دارد.
Prüfe Schirmung, Kategorie, Anschlüsse und Messprotokoll gemeinsam.|حفاظ، رده، اتصالات و نتیجهٔ اندازه‌گیری را با هم بررسی کن.

Twisted Pair|Paarweise verdrillte Adern.|سیم‌های تابیده به شکل جفت.
NEXT|Übersprechen am nahen Leitungsende.|تداخل جفت‌ها در انتهای نزدیک.
S/FTP|Gesamtgeflecht und Folie je Paar.|بافت بیرونی و فویل هر جفت.
U/UTP|Ohne Gesamt- und Paarschirm.|بدون محافظ کلی و جفت‌ها.

Was bedeutet U/FTP?|علامت U/FTP چه معنی دارد؟
Nur Geflecht außen|فقط بافت بیرونی
Keine Schirmung|بدون حفاظ
Paare foliert, kein Gesamtschirm|جفت‌ها فویل دارند و حفاظ کلی ندارند
Zwei äußere Schirme|دو حفاظ بیرونی
Lies zuerst das Zeichen vor dem Schrägstrich.|اول حرف قبل از خط مورب را بخوان.
F nach dem Strich beschreibt die einzelnen Paare.|حرف F پس از خط مربوط به جفت‌هاست.
U kennzeichnet den fehlenden Gesamtschirm und F die Folie um jedes Paar.|حرف U یعنی حفاظ بیرونی ندارد و F یعنی هر جفت با فویل پوشیده است.
`);
 add('lwl','cable',7,3,`
Glasfaser, Licht und Stecker|فیبر نوری، نور و اتصال‌ها
Ein Lichtwellenleiter (LWL) führt Licht durch einen feinen Kern. Ein Sender wandelt elektrische Daten in Lichtimpulse um. Am anderen Ende macht der Empfänger daraus wieder elektrische Signale.|فیبر نوری نور را در هستهٔ باریک هدایت می‌کند. فرستنده دادهٔ برقی را به پالس نور تبدیل می‌کند و گیرنده دوباره سیگنال برقی می‌سازد.
Vergleiche Fasertypen, Steckverbinder und die Gründe für eine optische Strecke.|نوع فیبر، سرسوکت و دلیل انتخاب مسیر نوری را مقایسه کن.
Kern, Mantel und Spleiß|هسته، غلاف و جوش :: Der Kern hat einen höheren Brechungsindex als der optische Mantel. Bei geeignetem Winkel bleibt das Licht durch Totalreflexion geführt. Zu enge Bögen erhöhen den Verlust. Glas- oder Kunststofffasern lassen sich verbinden, etwa durch einen Schmelzspleiß bei Glas oder einen mechanischen Spleiß.|ضریب شکست هسته از غلاف نوری بیشتر است. در زاویهٔ مناسب نور با بازتاب کلی در مسیر می‌ماند. خم تند افت را بیشتر می‌کند. رشته‌های شیشه‌ای یا پلاستیکی را می‌توان وصل کرد، مثلاً با جوش حرارتی برای شیشه یا اتصال مکانیکی. :: kern fasern
Singlemode und Multimode|تک‌حالته و چندحالته :: Bei 50/125 µm misst der Multimode-Kern 50 µm und der Mantel außen 125 µm. Auch 62,5/125 ist verbreitet. Verschiedene Lichtwege können einen Impuls zeitlich verbreitern. Singlemode mit etwa 9/125 µm führt nur eine räumliche Grundmode und eignet sich für große Entfernungen.|در فیبر 50/125 قطر هسته ۵۰ و قطر بیرونی غلاف ۱۲۵ میکرومتر است. نوع 62.5/125 هم وجود دارد. مسیرهای مختلف نور می‌توانند زمان رسیدن پالس را پخش کنند. در نوع تک‌حالته حدود 9/125 فقط یک مد اصلی هدایت می‌شود و برای فاصلهٔ زیاد مناسب است.
Stecker erkennen|تشخیص سرسوکت‌ها :: SC ist relativ groß und eckig. ST hat einen runden Bajonettverschluss. E-2000 hat eine Schutzklappe. LC ist kompakt und an vielen SFP-Modulen zu finden. Ein Duplexstecker hält zwei Fasern zusammen, häufig je eine pro Richtung.|سوکت SC نسبتاً بزرگ و چهارگوش است. ST قفل گرد چرخشی دارد. E-2000 پوشش محافظ و LC اندازهٔ کوچک دارد و در بسیاری از ماژول‌های SFP استفاده می‌شود. سوکت دوبل دو رشته را کنار هم نگه می‌دارد، معمولاً یکی برای هر جهت. :: sc st e2000 lc lc-duplex
Warum Licht statt Kupfer?|چرا فیبر؟ :: Vorteile sind Reichweite, hohe Datenraten, wenig Platzbedarf und Unempfindlichkeit gegen elektromagnetische Störungen. Plane auch Montagezeit, Messgeräte, passende Optiken, Reparaturkosten und Stromversorgung ein. Reine Glasfaser liefert kein PoE.|برد زیاد، ظرفیت بالا، فضای کم و مقاومت در برابر نویز الکترومغناطیسی مزیت‌اند. هزینه و زمان نصب، اندازه‌گیری، ماژول، تعمیر و تأمین برق را هم حساب کن. فیبر خالص برق PoE نمی‌رساند.
Zwischen zwei Werkhallen liegen nur 80 m. Trotzdem kann eine rein optische Verbindung sinnvoll sein, weil sie die Gebäude elektrisch trennt und neben großen Motoren keine elektromagnetischen Störungen aufnimmt.|دو سالن فقط ۸۰ متر فاصله دارند. با این حال فیبر بدون بخش فلزی جداسازی الکتریکی ایجاد می‌کند و کنار موتور بزرگ از نویز الکترومغناطیسی اثر نمی‌گیرد.
Ein identischer Stecker garantiert keine passende Faser. Prüfe Typ, Wellenlänge und zulässige Dämpfung.|سوکت یکسان سازگاری فیبر را تضمین نمی‌کند. نوع، طول موج و افت مجاز را چک کن.
Bei der Auswahl zählen die gesamte Strecke und beide Endgeräte.|در انتخاب فیبر کل مسیر و دستگاه‌های هر دو طرف مهم هستند.

LWL|Lichtwellenleiter zur optischen Signalübertragung.|رسانهٔ انتقال سیگنال نوری.
Singlemode|Faser mit einer geführten räumlichen Grundmode.|فیبر با یک مد اصلی هدایت‌شده.
Multimode|Faser mit mehreren räumlichen Ausbreitungsmoden.|فیبر دارای چند حالت انتشار نور.
Spleiß|Dauerhafte Verbindung zweier Fasern.|اتصال دائمی دو رشته.
LC-Duplex|Kompakter Doppelstecker für zwei Fasern.|سوکت دوبل کوچک برای دو رشته.

Was bezeichnet die 50 bei 50/125 µm?|عدد ۵۰ در فیبر 50/125 چه چیزی است؟
Kabellänge|طول کابل
Datenrate|نرخ داده
Manteldurchmesser|قطر غلاف
Kerndurchmesser|قطر هسته
Beide Zahlen sind Längen im Querschnitt.|هر دو عدد مربوط به مقطع فیبر هستند.
Die kleinere Zahl beschreibt den inneren Bereich.|عدد کوچک‌تر مربوط به قسمت داخلی است.
Der Kern misst 50 µm. Der optische Mantel hat einen Außendurchmesser von 125 µm.|قطر هسته ۵۰ و قطر بیرونی غلاف نوری ۱۲۵ میکرومتر است.
`);
 add('sfp','cable',6,2,`
SFP-Module und Reichweiten|ماژول‌های SFP و فاصلهٔ انتقال
Ein Transceiver sendet und empfängt Signale. In einen passenden Steckplatz am Switch setzt du das Modul für die gewünschte Faser oder Kupferleitung ein.|ترنسیور سیگنال را می‌فرستد و می‌گیرد. ماژول مناسب فیبر یا کابل مسی را در جایگاه سازگار سوئیچ نصب می‌کنی.
Wähle anhand eines Datenblatts Technik, Kabel und Stecker für 3, 300 und 700 Meter.|از روی مشخصات برای ۳، ۳۰۰ و ۷۰۰ متر فناوری، کابل و سوکت انتخاب کن.
Bauform und Geschwindigkeit|نوع ماژول و سرعت :: Typische Ethernet-Varianten sind SFP mit 1, SFP+ mit 10, SFP28 mit 25 und QSFP28 mit 100 Gbit/s. QSFP-DD kann je nach Generation etwa 8 × 25 oder 8 × 50 Gbit/s übertragen. Die tatsächliche Rate hängt von beiden Ports und Modulen ab.|سرعت‌های رایج SFP یک، SFP+ ده، SFP28 بیست‌وپنج و QSFP28 صد گیگابیت در ثانیه هستند. QSFP-DD بسته به نسل مثلاً ۸ مسیر ۲۵ یا ۵۰ گیگابیتی دارد. سرعت واقعی به ماژول و پورت هر دو طرف بستگی دارد. :: module sfp optik
Erst das Datenblatt lesen|اول مشخصات را بخوان :: Im Übungsdatenblatt erreicht das SX-Modul bei 62,5/125 µm je nach Bandbreiten-Längen-Produkt 220 oder 275 m. Mit 50/125 µm sind es bei 400 MHz·km bis 500 m, bei 500 MHz·km bis 550 m. Beim angegebenen LX-Modul gelten 550 m auf geeigneter Multimode- und 10 km auf Singlemode-Faser.|در مشخصات این تمرین ماژول SX با فیبر 62.5/125 بسته به مشخصات تا ۲۲۰ یا ۲۷۵ متر می‌رسد. با فیبر 50/125 در ۴۰۰ مگاهرتز‌کیلومتر تا ۵۰۰ متر و در ۵۰۰ تا ۵۵۰ متر می‌رسد. ماژول LX این مثال با فیبر چندحالتهٔ مناسب تا ۵۵۰ متر و تک‌حالته تا ده کیلومتر می‌رسد.
PC und Ersteinrichtung|کامپیوتر و راه‌اندازی اولیه :: Der Übungsswitch hat 20 Kupferports und vier optische Gigabit-Ports. Für den PC nimmst du ein RJ45-Patchkabel, zur Erstkonfiguration das vorgesehene Konsolenkabel oder USB-Konsole. Richte eine erreichbare Management-IP und geschützte Admin-Zugänge ein. Für Fernverwaltung eignet sich SSH.|سوئیچ مثال ۲۰ پورت مسی و چهار پورت نوری گیگابیتی دارد. برای کامپیوتر پچ‌کابل RJ45 و برای تنظیم اولیه کابل کنسول سازگار یا USB لازم است. IP مدیریتی قابل دسترسی و حساب مدیریت محافظت‌شده تنظیم کن. برای مدیریت از راه دور SSH مناسب است. :: ports
3 m zum Server ergeben 1000BASE-T, Cat 5e oder besser und RJ45. Für 300 m zur Etage passen zwei SX-Module mit LC und geeigneter 50/125-Multimode-Faser. Für 700 m ins Nebengebäude nimmst du hier LX, LC und Singlemode.|برای سه متر تا سرور از 1000BASE-T، کابل Cat 5e یا بهتر و RJ45 استفاده کن. برای ۳۰۰ متر دو ماژول SX با LC و فیبر چندحالتهٔ مناسب 50/125 لازم است. برای ۷۰۰ متر در این مثال LX، اتصال LC و فیبر تک‌حالته مناسب‌اند.
Die Reichweite eines konkreten Moduls ist keine allgemeine Garantie für alle Produkte mit derselben Kurzbezeichnung.|برد ذکرشده مخصوص همین ماژول است و برای همهٔ محصولات هم‌نام تضمین نیست.
Zuerst Datenrate und Entfernung bestimmen, dann Faser, Modul, Gegenstelle und Stecker prüfen.|اول سرعت و فاصله و بعد فیبر، ماژول، طرف مقابل و سوکت را بررسی کن.

SFP|Kompaktes austauschbares Schnittstellenmodul.|ماژول کوچک و قابل تعویض.
Transceiver|Sender und Empfänger in einem Baustein.|فرستنده و گیرنده در یک قطعه.
1000BASE-SX|Gigabit-Ethernet über geeignete Multimode-Faser.|اترنت گیگابیتی روی فیبر چندحالتهٔ مناسب.
1000BASE-T|Gigabit-Ethernet über vier Kupferpaare.|اترنت گیگابیتی روی چهار جفت سیم مسی.
Konsolenanschluss|Lokaler Zugang zur Gerätekonfiguration.|دسترسی محلی برای پیکربندی دستگاه.

Was erreicht laut Übungsdatenblatt 700 m ohne Zwischenstation?|طبق جدول تمرین کدام گزینه ۷۰۰ متر بدون ایستگاه میانی را پوشش می‌دهد؟
SX auf 62,5/125|ماژول SX روی 62.5/125
SX auf 50/125|ماژول SX روی 50/125
LX auf Singlemode|ماژول LX روی تک‌حالته
1000BASE-T auf 700 m Kupfer|۷۰۰ متر کابل مسی گیگابیتی
Vergleiche nur Strecken mit derselben Einheit.|فاصله‌ها را به یک واحد تبدیل کن.
Alle aufgeführten Multimode-Varianten enden bei höchstens 550 m.|تمام گزینه‌های چندحالتهٔ این مثال حداکثر ۵۵۰ متر هستند.
Das angegebene LX-Modul erreicht auf Singlemode bis zu 10 km. Damit sind 700 m innerhalb der Spezifikation.|ماژول LX مثال با فیبر تک‌حالته تا ده کیلومتر را پوشش می‌دهد. ۷۰۰ متر داخل این محدوده است.
`);
 add('poe','power',4,0,`
Power over Ethernet und Leistungsbudget|برق روی کابل شبکه و بودجهٔ توان
Power over Ethernet (PoE) versorgt geeignete Geräte über dasselbe Kupferkabel, das auch die Daten überträgt. So braucht ein Access Point an der Decke keine eigene Steckdose.|فناوری PoE برق و داده را با همان کابل مسی به دستگاه سازگار می‌رساند. مثلاً اکسس‌پوینت سقفی پریز برق جدا نمی‌خواهد.
Prüfe die Leistung je Port und das Gesamtbudget getrennt.|توان هر پورت و مجموع توان سوئیچ را جدا حساب کن.
Wer liefert Strom?|چه کسی برق می‌دهد؟ :: Der PoE-Switch oder ein passender Injektor ist die Stromquelle (PSE). Das angeschlossene Gerät heißt PD. Beim Injektor führt ein Kabel vom Switch zum Dateneingang. Vom zweiten Anschluss gehen Daten und Strom zum Gerät.|سوئیچ PoE یا اینجکتور سازگار منبع برق یا PSE است. دستگاه مصرف‌کننده PD نام دارد. یک کابل از سوئیچ به ورودی دادهٔ اینجکتور می‌رود. از خروجی دوم برق و داده با هم به دستگاه می‌روند.
Was kommt beim Gerät an?|چه مقدار به دستگاه می‌رسد؟ :: Bei 802.3af stehen am Port bis zu 15,4 W und am Gerät bei maximalem Leitungsverlust 12,95 W bereit. Bei 802.3at sind es 30 und 25,5 W. 802.3bt ermöglicht je nach Typ bis 60 oder 90 W am Port. Prüfe immer die Leistungsklasse des Endgeräts.|در استاندارد af حداکثر ۱۵٫۴ وات در پورت و با بیشترین افت کابل ۱۲٫۹۵ وات در دستگاه داریم. در نوع at این دو عدد ۳۰ و ۲۵٫۵ وات هستند. نوع bt بسته به مدل تا ۶۰ یا ۹۰ وات در پورت فراهم می‌کند. کلاس توان دستگاه را هم بررسی کن.
Vier Access Points reservieren je 20 W am Switch. Zwei IP-Telefone reservieren je 7 W. 4 × 20 + 2 × 7 = 94 W. Ein Budget von 100 W lässt 6 W Reserve. Eine weitere 10-W-Kamera passt nicht hinein.|چهار اکسس‌پوینت هر کدام ۲۰ وات و دو تلفن هر کدام ۷ وات از سوئیچ رزرو می‌کنند. جمع ۹۴ وات است. از بودجهٔ ۱۰۰ وات فقط ۶ وات می‌ماند. یک دوربین ۱۰ واتی دیگر جا نمی‌شود.
Ein freier Anschluss garantiert keine freie Leistung. Rechne am selben Messpunkt, etwa mit den reservierten Portwerten.|پورت خالی لزوماً برق کافی ندارد. محاسبه را براساس یک نقطه، مثلاً توان رزروشدهٔ پورت انجام بده.
Ein Gerät muss pro Port und alle Geräte zusammen müssen ins Budget passen.|هم توان هر دستگاه و هم مجموع همه باید در محدودیت سوئیچ جا شود.

PoE|Daten und elektrische Energie über Kupfer-Ethernet.|برق و داده روی اترنت مسی.
PSE|Stromlieferndes Gerät.|منبع برق شبکه.
PD|Über PoE versorgtes Endgerät.|دستگاه تغذیه‌شده از PoE.
Injektor|Ergänzt eine Datenverbindung um PoE.|برق را به مسیر داده اضافه می‌کند.

Ein Switch reserviert 3 × 18 W bei einem Budget von 75 W. Was bleibt?|سوئیچ از ۷۵ وات سه بار ۱۸ وات رزرو می‌کند. چقدر باقی است؟
21 W|۲۱ وات
54 W|۵۴ وات
57 W|۵۷ وات
3 W|۳ وات
Addiere die reservierten Leistungen.|توان‌های رزرو را جمع کن.
Ziehe die Summe vom Budget ab.|مجموع را از بودجه کم کن.
Die drei Ports belegen 54 W. 75 − 54 ergibt 21 W Reserve.|سه پورت ۵۴ وات گرفته‌اند. ۷۵ منهای ۵۴ برابر ۲۱ وات است.
`);
 add('planung','cable',9,1,`
Strukturierte Verkabelung planen|طرح کابل‌کشی ساختاریافته
Eine strukturierte Verkabelung verbindet Standortverteiler (SV), Gebäudeverteiler (GV), Etagenverteiler (EV) und Anschlussdosen. Das erleichtert spätere Erweiterungen und die Fehlersuche.|کابل‌کشی ساختاریافته توزیع‌کنندهٔ محوطه SV، ساختمان GV، طبقه EV و پریزها را به هم وصل می‌کند. توسعه و پیدا کردن خطا آسان‌تر می‌شود.
Zeichne die drei Bereiche nach DIN EN 50173 ein und berechne den Portbedarf.|سه بخش را طبق DIN EN 50173 روی نقشه مشخص کن و تعداد پورت را حساب کن.
Autohaus · Zwei Gebäudeteile|نمایشگاه خودرو با دو ساختمان :: Verbinde die Verteiler der 30 m entfernten Gebäude im Primärbereich über passende Glasfaser, etwa 1000BASE-SX. Führe die vorgegebenen Kupferstrecken als 1000BASE-T aus. Zeichne je PC und Netzwerkdrucker eine eigene Sternleitung zum lokalen Switch. Vergiss keinen der vier Drucker.|توزیع‌کننده‌های دو ساختمان با فاصلهٔ ۳۰ متر را در قسمت اصلی با فیبر مناسب، مثلاً 1000BASE-SX وصل کن. برای مس 1000BASE-T را به‌کار ببر. برای هر کامپیوتر و هر چهار چاپگر یک مسیر ستاره‌ای مستقل تا سوئیچ محلی رسم کن.
Hotel · Zehn Etagen|هتل ده‌طبقه :: Vom GV im Erdgeschoss führt je eine eigene Sekundärstrecke zum EV, etwa im ersten und im zehnten Stock. Dafür eignet sich 1000BASE-SX bei passender Faser. Vom EV geht es tertiär über Patchpanel, Kupfer und RJ45 zur Rezeption, in Zimmer und Tagungsräume. 1000BASE-T ist eine gängige Wahl. 100BASE-TX ist langsamer, 10GBASE-T verlangt eine geeignete Strecke und 10BASE5 ist historisch.|از GV همکف به EV هر طبقه مثل طبقهٔ اول و دهم مسیر مستقل بکش. برای این بخش فیبر مناسب SX کاربرد دارد. از EV تا پذیرش، اتاق‌ها و سالن‌ها از پچ‌پنل، مس و RJ45 استفاده کن. گیگابیت مسی رایج است. 100BASE-TX کندتر است، 10GBASE-T مسیر مناسب می‌خواهد و 10BASE5 قدیمی است. :: strecke
Sportzentrum · Gebäude A|مرکز ورزشی، ساختمان اول :: Im Erdgeschoss stehen SV, GV, EV, Server und USV. Fünf Räume mit je zwei Doppeldosen ergeben 5 × 2 × 2 = 20 Ports. Im ersten Stock sind es (2 × 3 + 2 × 8) × 2 = 44. Im zweiten Stock sind es 3 × 3 × 2 = 18. Zusammen sind das 82 Anschlüsse.|در همکف SV و GV و EV و سرور و برق اضطراری قرار دارند. پنج اتاق با دو پریز دوبل می‌شود ۲۰ پورت. در طبقهٔ اول دو اتاق سه‌پریزه و دو اتاق هشت‌پریزه ۴۴ پورت دارند. در طبقهٔ دوم سه اتاق با سه پریز دوبل ۱۸ پورت دارند. جمع ۸۲ است.
Schwimmbad · Gebäude B|استخر، ساختمان دوم :: Vom SV in A führt G50/125-Multimode zum GV in B. Hier sind GV und EV im Erdgeschoss. Auf jeder Etage ist ein eigener EV vorgesehen. Die vorgegebenen Sekundär- und Tertiärstrecken verwenden geschirmtes Cat 6 im Brüstungskanal. Plane 5 × 2 × 2 = 20, 3 × 4 × 2 = 24 und 4 × 3 × 2 = 24 Ports, zusammen 68.|از SV ساختمان اول فیبر چندحالتهٔ G50/125 به GV ساختمان دوم می‌رود. در همکف GV و EV و در هر طبقه EV جدا داریم. در دو بخش داخلی طبق تمرین کابل محافظ‌دار Cat 6 داخل کانال نصب می‌شود. طبقات ۲۰، ۲۴ و ۲۴ و در مجموع ۶۸ پورت نیاز دارند.
82 + 68 = 150 Anschlusspunkte. Markiere in der Zeichnung die Schränke, nummeriere Panel und Dose gleich und plane zusätzlich die Ports für Uplinks, Server und Reserven. Allein im ersten Stock von A brauchst du 44 Teilnehmerports.|۸۲ به‌علاوهٔ ۶۸ مساوی ۱۵۰ نقطهٔ اتصال است. رک‌ها را مشخص کن و پریز و پچ‌پنل را یکسان شماره بده. برای ارتباط بین سوئیچ‌ها، سرور و ذخیره پورت اضافه بگیر. فقط طبقهٔ اول ساختمان اول ۴۴ پورت نیاز دارد.
Eine Doppeldose mit zwei nutzbaren Anschlüssen verlangt zwei Leitungen und zwei Switchports.|یک پریز دوبل با دو خروجی فعال دو کابل و دو پورت سوئیچ می‌خواهد.
Zähle je Etage die Anschlüsse. Erst danach wählst du Switches, Uplinks und Reserven.|اول پورت هر طبقه و بعد سوئیچ‌ها، مسیرهای بالادست و ظرفیت ذخیره را تعیین کن.

SV|Standortverteiler für das Gelände.|توزیع‌کنندهٔ کل محوطه.
GV|Gebäudeverteiler im Gebäude.|توزیع‌کنندهٔ ساختمان.
EV|Etagenverteiler für die Anschlüsse eines Stockwerks.|توزیع‌کنندهٔ یک طبقه.
Doppeldose|Zwei getrennte Anschlussplätze.|پریز با دو اتصال مجزا.
USV|Unterbrechungsfreie Stromversorgung.|برق اضطراری بدون وقفه.

Drei Räume erhalten je vier Doppeldosen. Wie viele Endgeräteports brauchst du?|سه اتاق هر کدام چهار پریز دوبل دارند. چند پورت برای دستگاه‌ها لازم است؟
12|۱۲
24|۲۴
7|۷
48|۴۸
Zähle zuerst die Dosen.|اول پریزها را بشمار.
Jede Doppeldose stellt zwei getrennte Buchsen bereit.|هر پریز دوبل دو خروجی جدا دارد.
3 × 4 × 2 ergibt 24 Ports. Uplinks sind noch nicht enthalten.|۳ ضرب ۴ ضرب ۲ برابر ۲۴ پورت است. مسیرهای بالادست جدا حساب می‌شوند.
`);
 // Supplemental lessons, separately labelled in the reader and course overview.
 add('ipv4','ip',5,0,`
IPv4-Adressen und Adressbereiche|آدرس IPv4 و محدوده‌ها
IPv4 ist ein Protokoll zum Transport von Paketen zwischen Netzen. Eine IPv4-Adresse hat 32 Bit. Vier Gruppen aus je acht Bit, die Oktette, werden durch Punkte getrennt.|IPv4 پروتکل انتقال بسته‌ها بین شبکه‌ها است. هر آدرس آن ۳۲ بیت دارد که در چهار گروه هشت‌بیتی به نام اکتت با نقطه جدا می‌شوند.
Erkenne gültige Schreibweisen, private Bereiche und besondere Adressen.|شکل درست نوشتن، محدوده‌های خصوصی و آدرس‌های خاص را تشخیص بده.
Wieso endet ein Oktett bei 255?|چرا هر بخش تا ۲۵۵ است؟ :: Acht Stellen mit je zwei Möglichkeiten ergeben 256 Werte von 0 bis 255. Die Stellenwerte sind 128, 64, 32, 16, 8, 4, 2 und 1. Für 192 setzt du 128 und 64. Das ergibt 11000000.|هشت بیت ۲۵۶ مقدار از صفر تا ۲۵۵ دارند. ارزش بیت‌ها به ترتیب ۱۲۸، ۶۴، ۳۲، ۱۶، ۸، ۴، ۲ و ۱ است. برای ۱۹۲ تنها ۱۲۸ و ۶۴ را روشن کن تا 11000000 شود.
Private Netze|شبکه‌های خصوصی :: 10.0.0.0/8 umfasst alle 10er-Adressen. 172.16.0.0/12 reicht von 172.16.0.0 bis 172.31.255.255. 192.168.0.0/16 umfasst 192.168.0.0 bis 192.168.255.255. Solche Netze können viele Firmen unabhängig intern verwenden.|محدودهٔ اول همهٔ آدرس‌های آغازشده با 10 است. دومی از 172.16.0.0 تا 172.31.255.255 و سومی از 192.168.0.0 تا 192.168.255.255 است. شرکت‌های مختلف می‌توانند این محدوده‌ها را در داخل خود استفاده کنند.
Sonderfälle|حالت‌های ویژه :: 127.0.0.1 führt zum eigenen Rechner. 169.254.0.0/16 ist für die lokale Verbindung vorgesehen und kann auf fehlende DHCP-Konfiguration hindeuten. 224.0.0.0 bis 239.255.255.255 sind Multicast. 255.255.255.255 ist der begrenzte Broadcast.|آدرس 127.0.0.1 خود دستگاه است. محدودهٔ 169.254.0.0/16 برای اتصال محلی است و می‌تواند نشانهٔ نرسیدن تنظیمات DHCP باشد. از 224.0.0.0 تا 239.255.255.255 برای مولتی‌کست و 255.255.255.255 پخش محلی محدود است.
172.31.4.20 ist privat. Bei 172.32.4.20 liegt das zweite Oktett bereits außerhalb des privaten 172er-Bereichs. 192.168.1.256 ist wegen 256 keine gültige IPv4-Adresse.|آدرس 172.31.4.20 خصوصی است. در 172.32.4.20 عدد دوم از محدودهٔ خصوصی بیرون است. آدرس 192.168.1.256 به دلیل ۲۵۶ معتبر نیست.
Nicht jede Adresse außerhalb der drei privaten Bereiche ist eine öffentlich nutzbare Hostadresse. Prüfe Sonderbereiche separat.|بیرون بودن از محدودهٔ خصوصی لزوماً به معنی آدرس عمومی قابل استفاده نیست. محدوده‌های خاص را جدا بررسی کن.
Prüfe zuerst die vier Zahlen, danach den Bereich und zuletzt die Rolle im jeweiligen Netz.|اول چهار عدد، سپس محدوده و بعد نقش آدرس در شبکه را بررسی کن.

IPv4|Internetprotokoll mit 32-Bit-Adressen.|پروتکل اینترنت با آدرس ۳۲ بیتی.
Oktett|Acht zusammengehörige Bits.|گروه هشت‌بیتی.
Loopback|Lokaler Rückweg zum eigenen Rechner.|مسیر برگشت به دستگاه خود.
RFC 1918|Legt drei private IPv4-Bereiche fest.|سه محدودهٔ خصوصی IPv4 را تعریف می‌کند.

Welche Adresse liegt in einem privaten Bereich nach RFC 1918?|کدام آدرس طبق RFC 1918 خصوصی است؟
172.19.8.4|172.19.8.4
172.32.8.4|172.32.8.4
192.169.1.2|192.169.1.2
127.0.0.1|127.0.0.1
Loopback ist ein eigener Sonderbereich.|لوپ‌بک محدوده‌ای جدا است.
Bei 172 muss das zweite Oktett zwischen 16 und 31 liegen.|بعد از 172 اکتت دوم باید بین ۱۶ و ۳۱ باشد.
19 liegt zwischen 16 und 31. Daher gehört die erste Adresse zu 172.16.0.0/12.|۱۹ بین ۱۶ و ۳۱ است و آدرس در 172.16.0.0/12 قرار می‌گیرد.
`);
 add('maske','cidr',6,2,`
Subnetzmaske und binäres UND|ماسک شبکه و عمل AND
Die Subnetzmaske trennt Netz- und Hostanteil. Ein Präfix wie /26 gibt an, wie viele der 32 Bits von links zum Netz gehören.|ماسک آدرس را به قسمت شبکه و میزبان تقسیم می‌کند. پیشوندی مانند ‎/26 تعداد بیت‌های شبکه را از سمت چپ نشان می‌دهد.
Berechne die Netzadresse ohne Raten.|آدرس شبکه را بدون حدس حساب کن.
Von /26 zur Maske|تبدیل پیشوند به ماسک :: Schreibe 26 Einsen und danach sechs Nullen. Die ersten drei Oktette sind voll. Im vierten steht 11000000, also 128 + 64 = 192. Die Maske lautet 255.255.255.192.|۲۶ یک و بعد شش صفر بنویس. سه اکتت اول پر می‌شوند. در چهارم 11000000 داریم که ۱۲۸ به اضافهٔ ۶۴ یعنی ۱۹۲ است. ماسک برابر 255.255.255.192 است.
UND pro Bit|مقایسهٔ بیت به بیت :: Nur 1 UND 1 ergibt 1. Jede Null in der Maske löscht das Hostbit. Bei 192.168.10.77/26 bleiben die ersten drei Oktette erhalten. Im letzten Oktett liefert 01001101 UND 11000000 das Ergebnis 01000000, also 64.|تنها یک AND یک، یک می‌شود. صفرهای ماسک بیت‌های میزبان را صفر می‌کنند. در 192.168.10.77/26 سه بخش اول ثابت‌اند. در بخش آخر 01001101 با 11000000 نتیجهٔ 01000000 یا ۶۴ را می‌دهد.
Von der Netzadresse zum Broadcast|از آدرس شبکه تا برودکست :: Setze alle sechs Hostbits auf 1. Aus 01000000 wird 01111111, also 127. Im normalen LAN liegen die Hosts dazwischen. Die Anzahl ist 2⁶ − 2 = 62. Für /31 auf Punkt-zu-Punkt-Links und für /32 gelten andere Regeln.|شش بیت میزبان را یک کن. مقدار 01000000 به 01111111 یا ۱۲۷ می‌رسد. در شبکهٔ محلی معمولی بین این دو ۶۲ آدرس میزبان است. برای لینک مستقیم با پیشوند ۳۱ و آدرس تکی ۳۲ قاعده فرق دارد.
Das Netz beginnt bei 192.168.10.64 und endet bei 192.168.10.127. Die erste Hostadresse ist .65 und die letzte .126. Die .77 ist also verwendbar.|شبکه از 192.168.10.64 شروع و به 192.168.10.127 ختم می‌شود. اولین میزبان ۶۵ و آخرین ۱۲۶ است. پس ۷۷ قابل استفاده است.
Die letzte Zahl allein reicht nicht aus. Erst mit dem Präfix erkennst du die Netzgrenzen.|عدد آخر به‌تنهایی کافی نیست. مرز شبکه را با پیشوند تعیین کن.
Hostbits auf null ergeben die Netzadresse. Hostbits auf eins ergeben im normalen LAN den Broadcast.|صفر کردن بیت‌های میزبان آدرس شبکه و یک کردن آن‌ها در LAN معمولی آدرس برودکست می‌دهد.

Präfix|Anzahl der führenden Netzbits.|تعداد بیت‌های ابتدایی شبکه.
Subnetzmaske|Bitmuster zur Trennung von Netz und Host.|الگوی جداسازی شبکه و میزبان.
Netzadresse|Alle Hostbits sind null.|تمام بیت‌های میزبان صفر هستند.
Broadcastadresse|Alle Hostbits sind im normalen Subnetz gesetzt.|در شبکهٔ معمولی تمام بیت‌های میزبان یک هستند.

Welcher Maske entspricht /27?|ماسک پیشوند ‎/27 چیست؟
255.255.255.128|255.255.255.128
255.255.255.192|255.255.255.192
255.255.255.224|255.255.255.224
255.255.255.240|255.255.255.240
Die ersten drei Oktette enthalten 24 Einsen.|سه بخش اول ۲۴ یک دارند.
Im letzten Oktett brauchst du noch drei Einsen von links.|در اکتت آخر سه یک از چپ لازم است.
128 + 64 + 32 ergibt 224. Es bleiben fünf Hostbits.|۱۲۸ به اضافهٔ ۶۴ و ۳۲ برابر ۲۲۴ است. پنج بیت میزبان می‌ماند.
`);
 add('ipv4-uebung','cidr',7,1,`
Übungen IPv4 · Blockgrenzen finden|تمرین IPv4 و مرز بلوک‌ها
Die Blockgröße sagt, in welchen Abständen neue Subnetze beginnen. Mit ihr findest du Netz, Broadcast und nutzbare Hosts auch ohne lange Binärrechnung.|اندازهٔ بلوک فاصلهٔ شروع دو زیرشبکه است. با آن شبکه، برودکست و میزبان‌های قابل استفاده را بدون محاسبهٔ طولانی دودویی پیدا می‌کنی.
Rechne erst auf Papier und prüfe das Ergebnis anschließend im Rechner.|اول روی کاغذ حل کن و بعد نتیجه را با ابزار بررسی کن.
Beispiel mit /27|مثال با پیشوند ۲۷ :: Bei 192.168.1.101/27 ist die Maske 255.255.255.224. Rechne 256 − 224 = 32. Die Netzgrenzen sind 0, 32, 64, 96, 128 und so weiter. Die 101 liegt ab 96 und vor 128.|برای 192.168.1.101/27 ماسک 255.255.255.224 است. از ۲۵۶ عدد ۲۲۴ را کم کن تا ۳۲ شود. شروع شبکه‌ها ۰، ۳۲، ۶۴، ۹۶ و ۱۲۸ است. عدد ۱۰۱ در بلوک ۹۶ قرار دارد.
Grenzen und Anzahl|مرز و تعداد :: Der Broadcast liegt eine Adresse vor dem nächsten Netz, also bei .127. Die Hosts gehen von .97 bis .126. Von 32 Adressen bleiben nach Abzug von Netz und Broadcast 30 übrig.|برودکست یکی قبل از شروع شبکهٔ بعدی یعنی ۱۲۷ است. میزبان‌ها از ۹۷ تا ۱۲۶ هستند. از ۳۲ آدرس دو عدد کم کن تا ۳۰ باقی بماند.
Jetzt selbst rechnen|حالا خودت حل کن :: Bestimme für 10.1.4.151/28, 192.168.2.200/25 und 172.16.5.200/23 jeweils Maske, Netz, ersten und letzten Host und Broadcast. Gib erst danach die Werte unten ein und vergleiche jede Zeile.|برای 10.1.4.151/28 و 192.168.2.200/25 و 172.16.5.200/23 ماسک، شبکه، اولین و آخرین میزبان و برودکست را حساب کن. سپس در ابزار پایین نتیجه را سطر به سطر بررسی کن.
Bei /23 beträgt die Maske 255.255.254.0. Die Schrittweite 2 gilt im dritten Oktett. 10.20.7.44 gehört deshalb zum Netz 10.20.6.0 mit Broadcast 10.20.7.255 und 510 nutzbaren Hosts.|ماسک پیشوند ۲۳ برابر 255.255.254.0 است. گام دو در اکتت سوم است. آدرس 10.20.7.44 در شبکهٔ 10.20.6.0 با برودکست 10.20.7.255 قرار دارد و ۵۱۰ میزبان دارد.
Bei /23 liegt der Sprung im dritten Oktett. Die vierte Zahl darf deshalb auch 0 oder 255 sein, wenn die gesamten Hostbits weder nur null noch nur eins sind.|در پیشوند ۲۳ گام در بخش سوم است. بنابراین عدد آخر می‌تواند صفر یا ۲۵۵ باشد اگر کل بیت‌های میزبان همه صفر یا همه یک نباشند.
Finde den Blockanfang und ziehe vom nächsten Blockanfang eins ab.|شروع بلوک را پیدا کن و از شروع بعدی یکی کم کن.

Blockgröße|Zahl der Adressen im Subnetz.|تعداد آدرس‌های یک زیرشبکه.
Hostbereich|Gewöhnlich die Adressen zwischen Netz und Broadcast.|معمولاً آدرس‌های میان شبکه و برودکست.
Schrittweite|Abstand benachbarter Netzanfänge im relevanten Oktett.|فاصلهٔ شروع شبکه‌ها در اکتت مربوط.

Welche Broadcastadresse hat 10.0.0.141/28?|برودکست 10.0.0.141/28 چیست؟
10.0.0.142|10.0.0.142
10.0.0.143|10.0.0.143
10.0.0.144|10.0.0.144
10.0.0.159|10.0.0.159
Bei vier Hostbits gibt es 16 Adressen pro Block.|چهار بیت میزبان یعنی ۱۶ آدرس در هر بلوک.
Der nächste Block beginnt bei 144.|بلوک بعدی از ۱۴۴ شروع می‌شود.
141 liegt im Block von 128 bis 143. Die letzte Adresse ist der Broadcast.|۱۴۱ در بلوک ۱۲۸ تا ۱۴۳ است. آخرین آدرس برودکست است.
`);
 add('ip-praxis','ip',5,3,`
Übungen IPv4 · Fehler eingrenzen|تمرین عیب‌یابی IPv4
Ein PC kann andere Rechner im Raum erreichen und trotzdem keine Website öffnen. Durch einzelne Tests findest du heraus, an welcher Stelle die Verbindung scheitert.|ممکن است کامپیوتر با همسایه‌ها ارتباط داشته باشد ولی سایت باز نشود. با آزمایش جداگانه می‌توانی محل مشکل را پیدا کنی.
Trenne Fehler an Adresse, Maske, Gateway und DNS.|مشکل آدرس، ماسک، دروازه و DNS را جدا کن.
Konfiguration lesen|خواندن تنظیمات :: Lies mit ipconfig /all den aktiven Adapter. Stimmen Adresse und Maske mit dem Netzplan überein? Ist die Adresse eindeutig? Liegt das Gateway im eigenen Bereich? Bei DHCP prüfst du, ob eine passende Konfiguration angekommen ist.|با ipconfig /all کارت فعال را پیدا کن. آدرس و ماسک با نقشه یکسان‌اند؟ آدرس تکراری نیست؟ دروازه در محدودهٔ خود دستگاه است؟ اگر DHCP فعال است دریافت تنظیمات را بررسی کن.
Schritt für Schritt testen|آزمایش به ترتیب :: Prüfe zuerst Link und lokale Konfiguration, dann einen bekannten Nachbarn und das Gateway. Vergleiche den Zugriff auf einen erlaubten Dienst per IP und per Namen. Mit nslookup kannst du die Namensauflösung separat prüfen.|اول لینک و تنظیم محلی، سپس همسایهٔ شناخته‌شده و دروازه را بررسی کن. دسترسی به سرویس مجاز را با IP و نام مقایسه کن. با nslookup پاسخ DNS را جدا ببین.
Fehlerfall|نمونهٔ خرابی :: PC A hat 192.168.3.40/26, PC B hat 192.168.3.80/26. A liegt im Block 0 bis 63 und B im Block 64 bis 127. Sie brauchen Routing, obwohl die ersten drei Zahlen gleich sind.|کامپیوتر A آدرس 192.168.3.40/26 و B آدرس 192.168.3.80/26 دارد. اولی در بلوک ۰ تا ۶۳ و دومی در بلوک ۶۴ تا ۱۲۷ است. با وجود سه عدد اول یکسان به روتر نیاز دارند.
Für A wäre .1 ein mögliches lokales Gateway, für B .65. Ob der Router genau diese Adressen hat, prüfst du im Netzplan.|برای اولی ۱ و برای دومی ۶۵ می‌توانند دروازهٔ محلی باشند. آدرس واقعی روتر را از روی نقشه بررسی کن.
Ein fehlender Ping beweist keinen Kabelbruch. ICMP kann gefiltert werden. Prüfe den tatsächlich benötigten Dienst mit.|ناموفق بودن پینگ قطع کابل را ثابت نمی‌کند. ممکن است ICMP فیلتر باشد. خود سرویس مورد نیاز را هم آزمایش کن.
Ändere pro Versuch nur einen Wert und dokumentiere das Ergebnis.|در هر تلاش فقط یک مقدار را تغییر بده و نتیجه را ثبت کن.

nslookup|Fragt einen DNS-Server nach einem Namen.|ابزار پرس‌وجوی نام از DNS.
Adresskonflikt|Zwei Teilnehmer nutzen ungewollt dieselbe IP im Netz.|استفادهٔ ناخواستهٔ دو دستگاه از یک IP.
Link-Local|Adresse für den lokalen Verbindungsabschnitt.|آدرس مخصوص ارتباط روی همان لینک.

Welches Gateway wäre für 192.168.3.80/26 direkt erreichbar, wenn es dem Router zugewiesen wird?|کدام آدرس اگر روی روتر تنظیم شود برای 192.168.3.80/26 دروازهٔ محلی مناسب است؟
192.168.3.1|192.168.3.1
192.168.3.64|192.168.3.64
192.168.3.127|192.168.3.127
192.168.3.65|192.168.3.65
Die Schrittweite ist 64.|گام برابر ۶۴ است.
Schließe Netzadresse und Broadcast aus.|آدرس شبکه و برودکست را حذف کن.
65 liegt im nutzbaren Bereich 65 bis 126. Der Router braucht eine freie Hostadresse daraus.|۶۵ در محدودهٔ میزبان ۶۵ تا ۱۲۶ است. روتر یک آدرس آزاد از این محدوده لازم دارد.
`);
 add('phishing','phishing',5,1,`
Spear Phishing erkennen und melden|تشخیص و گزارش فیشینگ هدفمند
Spear Phishing ist eine gezielte Täuschung. Eine Nachricht nutzt echte Details über eine Person oder ein Team, damit eine gefährliche Aufforderung vertraut wirkt.|فیشینگ هدفمند نوعی فریب است. پیام از اطلاعات واقعی دربارهٔ فرد یا تیم استفاده می‌کند تا درخواست خطرناک عادی و آشنا به نظر برسد.
Erkenne Warnzeichen und überprüfe den Auftrag über einen unabhängigen Weg.|نشانه‌های هشدار را تشخیص بده و درخواست را از راهی مستقل بررسی کن.
Woran erkenne ich das Risiko?|خطر را چطور تشخیص بدهم؟ :: Prüfe, welche Handlung verlangt wird. Achte auf unerwartete Zahlungen, neue Bankdaten, Anmeldeaufforderungen, Zeitdruck und den Wunsch nach Geheimhaltung. Ein richtiger Name und eine gute Formulierung beweisen keine Echtheit.|ببین چه کاری درخواست شده است. پرداخت غیرمنتظره، حساب بانکی جدید، درخواست ورود، عجله و پنهان‌کاری هشدار هستند. اسم درست و نگارش خوب اصالت پیام را ثابت نمی‌کند.
Wie prüfe ich die Anfrage?|چطور تأیید کنم؟ :: Öffne keine unerwarteten Anhänge oder Links. Nimm die bekannte Nummer aus dem internen Verzeichnis und frage nach. Rufe das bekannte Portal direkt auf. Melde den Vorgang über den vorgesehenen Meldeweg deiner Organisation.|لینک و فایل غیرمنتظره را باز نکن. شماره را از فهرست داخلی بگیر و مستقل تماس بگیر. پورتال شناخته‌شده را مستقیم باز کن. موضوع را از مسیر رسمی سازمان گزارش بده.
Schon reagiert?|اگر قبلاً واکنش نشان دادم چه کنم؟ :: Informiere sofort die zuständige IT und sage, was du geöffnet oder eingegeben hast. Bei eingegebenem Kennwort ändere es über den bekannten Dienst auf einem vertrauenswürdigen Gerät. Lass aktive Sitzungen prüfen und bei Bedarf beenden. Bestätige keine fremde MFA-Anfrage.|فوراً به بخش IT بگو چه باز یا وارد کرده‌ای. اگر رمز داده‌ای از دستگاه مطمئن و سرویس اصلی آن را تغییر بده. از مسئول IT بخواه نشست‌های فعال را بررسی و در صورت نیاز ببندد. درخواست ناشناس ورود دومرحله‌ای را تأیید نکن.
Eine Nachricht kennt den echten Projektnamen und verlangt eine geänderte Überweisung. Du hältst die Zahlung an. Über die bekannte Durchwahl erfährst du, dass die Änderung nie beauftragt wurde. Nun meldest du die Nachricht.|پیام نام درست پروژه را دارد اما تغییر حساب پرداخت می‌خواهد. پرداخت را متوقف می‌کنی و از شمارهٔ داخلی شناخته‌شده می‌فهمی چنین درخواستی نبوده است. حالا پیام را گزارش می‌دهی.
Eine Antwort im selben Mailverlauf kann wieder beim Absender der Täuschung landen.|جواب در همان رشتهٔ ایمیل ممکن است دوباره به فریب‌دهنده برسد.
Anhalten, unabhängig bestätigen, melden.|توقف کن، مستقل تأیید کن و گزارش بده.

Spear Phishing|Auf eine konkrete Zielperson zugeschnittene Täuschung.|فریب متناسب با شخص مشخص.
Social Engineering|Beeinflussung von Menschen, um sie zu einer Handlung zu bewegen.|فریب یا تأثیر بر انسان برای وادار کردن او به کاری.
MFA|Anmeldung über mehrere unterschiedliche Faktoren.|ورود با چند عامل متفاوت.
Zweiter Kanal|Unabhängig beschaffter Kontakt zur Überprüfung.|راه ارتباطی مستقلی برای تأیید.

Eine dringende Nachricht fordert neue Zahlungsdaten. Was ist der sichere erste Schritt?|پیام فوری تغییر اطلاعات پرداخت می‌خواهد. اولین اقدام مطمئن چیست؟
Direkt antworten|پاسخ مستقیم
Die bekannte Durchwahl nutzen|تماس با شمارهٔ داخلی معتبر
Die Nummer aus der Nachricht anrufen|تماس با شمارهٔ داخل پیام
Die Änderung sofort übernehmen|تغییر فوری اطلاعات
Wer bestimmt die Kontaktangaben in der Nachricht?|چه کسی اطلاعات تماس داخل پیام را تعیین کرده است؟
Wähle einen Kontakt, den du schon vor der Nachricht hattest.|راه ارتباطی را انتخاب کن که قبل از پیام می‌شناختی.
Ein unabhängig bekannter Kontakt ermöglicht die Prüfung, ohne den Angaben der verdächtigen Nachricht vertrauen zu müssen.|با شمارهٔ مستقل می‌توانی درخواست را بدون اعتماد به اطلاعات پیام مشکوک بررسی کنی.
`);
 add('wlan','wlan',5,2,`
WLAN, Access Point und Anmeldung|وای‌فای، اکسس‌پوینت و اتصال
Ein WLAN ist ein lokales Netz, in dem Geräte über Funk kommunizieren. Ein Access Point verbindet die Funkteilnehmer mit dem lokalen Netz. Der Router verbindet dieses Netz mit anderen IP-Netzen.|WLAN شبکهٔ محلی بی‌سیم است. اکسس‌پوینت دستگاه‌های بی‌سیم را به شبکهٔ محلی وصل می‌کند. روتر این شبکه را به شبکه‌های IP دیگر متصل می‌کند.
Verfolge den Weg vom sichtbaren WLAN-Namen bis zum Aufruf einer Website.|از دیدن نام وای‌فای تا باز کردن سایت را دنبال کن.
Netz finden|پیدا کردن شبکه :: Die SSID ist der Name des WLANs. Mehrere Access Points können denselben Namen anbieten. Die BSSID kennzeichnet eine konkrete Funkzelle. Ein Wechsel zwischen Zellen heißt Roaming.|نام شبکه SSID است. چند اکسس‌پوینت می‌توانند همان نام را پخش کنند. BSSID یک سلول معین را مشخص می‌کند. جابه‌جایی بین سلول‌ها رومینگ نام دارد.
Zugang und Schutz|ورود و محافظت :: Wähle für ein privates Netz möglichst WPA3-Personal, andernfalls bei geeigneten älteren Geräten WPA2 mit AES. Nutze ein langes, eigenes Kennwort. In Firmen kann 802.1X Benutzer oder Geräte einzeln prüfen. Trenne Gäste vom internen Netz und prüfe die Trennung.|برای شبکهٔ شخصی در صورت سازگاری WPA3-Personal و برای دستگاه قدیمی سازگار WPA2 با AES استفاده کن. رمز بلند و منحصربه‌فرد داشته باش. در شرکت 802.1X می‌تواند هر شخص یا دستگاه را جدا احراز هویت کند. شبکهٔ مهمان را جدا و جداسازی را امتحان کن.
Nach der Verbindung|بعد از اتصال :: Nach der Anmeldung erhält das Gerät meist per DHCP seine IP-Konfiguration. Der Access Point leitet die Daten ins LAN. Für ein entferntes Ziel geht der Verkehr über den Router. Zum Öffnen einer Adresse per Namen wird normalerweise DNS benötigt.|پس از ورود معمولاً دستگاه از DHCP تنظیمات IP می‌گیرد. اکسس‌پوینت داده را به LAN می‌دهد. برای مقصد دور مسیر از روتر می‌گذرد. برای باز کردن سایت با نام معمولاً DNS لازم است.
Ein Gast soll ins Internet, aber weder zum Dateiserver noch zum Bürodrucker. Plane ein getrenntes Gastnetz und kontrolliere mit einem Testgerät, ob beide internen Ziele gesperrt sind.|مهمان باید اینترنت داشته باشد اما به فایل‌سرور و چاپگر دسترسی نداشته باشد. شبکهٔ مهمان جدا در نظر بگیر و با دستگاه آزمایشی محدودیت هر دو مقصد را بررسی کن.
Ein zweiter WLAN-Name allein garantiert keine Netztrennung. Das entscheidet die Weiterleitung zwischen den Netzen.|نام دوم وای‌فای به‌تنهایی جداسازی را تضمین نمی‌کند. قواعد عبور میان شبکه‌ها تعیین‌کننده‌اند.
Erst Funkverbindung, dann IP-Konfiguration und schließlich der gewünschte Dienst.|اول اتصال بی‌سیم، بعد تنظیم IP و سپس بررسی سرویس مورد نیاز.

SSID|Sichtbarer oder konfigurierter WLAN-Name.|نام تنظیم‌شدهٔ وای‌فای.
BSSID|Kennung einer konkreten Funkzelle.|شناسهٔ یک سلول بی‌سیم.
Roaming|Wechsel zwischen Funkzellen.|جابه‌جایی میان سلول‌های شبکه.
WPA3-Personal|Verfahren zur Absicherung eines persönlichen WLANs.|روش محافظت از شبکهٔ بی‌سیم شخصی.

Zwei Access Points tragen denselben WLAN-Namen. Was unterscheidet die Funkzellen?|دو اکسس‌پوینت نام شبکهٔ یکسان دارند. چه چیزی سلول‌ها را متمایز می‌کند؟
SSID|نام شبکه
Subnetzmaske|ماسک شبکه
BSSID|شناسهٔ BSSID
DNS-Name des Servers|نام سرور در DNS
Der angezeigte Name ist bei beiden gleich.|نام نمایشی یکسان است.
Gesucht ist eine Kennung pro Funkzelle.|شناسهٔ هر سلول را پیدا کن.
Die SSID kann gemeinsam sein. Die BSSID unterscheidet die einzelnen Zellen.|نام SSID می‌تواند یکی باشد. BSSID سلول‌های جدا را مشخص می‌کند.
`);
 add('funk','radio',5,3,`
Frequenzbänder und WLAN-Fehlersuche|باندهای فرکانسی و عیب‌یابی وای‌فای
Funkgeräte teilen sich Sendezeit. Ein starkes Signal kann deshalb trotzdem langsam sein. Entfernung, Hindernisse, belegte Kanäle und die Anbindung des Access Points spielen zusammen.|دستگاه‌های بی‌سیم زمان ارسال را با یکدیگر شریک‌اند. حتی سیگنال قوی هم ممکن است کند باشد. فاصله، موانع، شلوغی کانال و اتصال اکسس‌پوینت همه تأثیر دارند.
Entscheide mit Messungen, ob das Problem bei Funk, Verkabelung oder Internet liegt.|با اندازه‌گیری تشخیص بده مشکل از امواج، کابل یا اینترنت است.
2,4, 5 und 6 GHz|باندهای ۲٫۴، ۵ و ۶ گیگاهرتز :: 2,4 GHz erreicht oft mehr Räume, teilt aber wenige überlappungsfreie Kanäle mit vielen Geräten. 5 GHz bietet meist mehr Auswahl. 6 GHz braucht kompatible Geräte, etwa Wi-Fi 6E oder Wi-Fi 7 mit 6-GHz-Unterstützung. Wände können die höheren Frequenzen stärker dämpfen.|باند ۲٫۴ اغلب اتاق‌های بیشتری را پوشش می‌دهد اما کانال‌های جدا محدودند. ۵ گیگاهرتز انتخاب بیشتری دارد. ۶ گیگاهرتز به دستگاه سازگار مثل Wi-Fi 6E یا Wi-Fi 7 با پشتیبانی این باند نیاز دارد. دیوار می‌تواند فرکانس بالاتر را بیشتر ضعیف کند.
Standort und Kanal|جای دستگاه و کانال :: Platziere einen Access Point möglichst frei. Miss an denselben Orten zu vergleichbaren Zeiten. Sehr breite Kanäle können nahe Netze stärker überlappen. Ein Repeater braucht selbst einen guten Empfang, ein zusätzlicher verkabelter Access Point entlastet den Funkweg.|اکسس‌پوینت را در محل باز نصب کن. در جای ثابت و زمان‌های قابل مقایسه اندازه بگیر. کانال پهن‌تر ممکن است با شبکهٔ همسایه بیشتر هم‌پوشانی کند. تکرارکننده خودش سیگنال خوب می‌خواهد. اکسس‌پوینت کابلی دیگر بار مسیر بی‌سیم را کم می‌کند.
Fehler eingrenzen|پیدا کردن محل مشکل :: Vergleiche zuerst den gleichen lokalen Dienst direkt am Access Point und im entfernten Zimmer. Prüfe danach mit einem Kabel am gleichen Netz. Sind beide Wege langsam, prüfe Uplink, Server und Auslastung. Ist nur das entfernte Zimmer langsam, miss Signal und Kanalbelegung dort.|اول یک سرویس محلی را کنار اکسس‌پوینت و در اتاق دور امتحان کن. بعد در همان شبکه با کابل آزمایش کن. اگر هر دو کند باشند اتصال بالادست، سرور و بار شبکه را بررسی کن. اگر فقط اتاق دور کند است همان‌جا سیگنال و شلوغی کانال را بسنج.
Im Flur misst du −52 dBm, hinter zwei Wänden −78 dBm. Der Wert näher an null ist stärker. Vergleiche zusätzlich den Durchsatz, denn die Signalstärke allein sagt wenig über die belegte Sendezeit.|در راهرو منفی ۵۲ و پشت دو دیوار منفی ۷۸ dBm اندازه می‌گیری. مقدار نزدیک‌تر به صفر قوی‌تر است. نرخ واقعی انتقال را هم مقایسه کن چون قدرت سیگنال شلوغی کانال را نشان نمی‌دهد.
Ein schnellerer Internetvertrag repariert eine schwache Verbindung zwischen Laptop und Access Point nicht.|قرارداد اینترنت سریع‌تر ضعف ارتباط بین لپ‌تاپ و اکسس‌پوینت را رفع نمی‌کند.
Vergleiche Standort, Frequenz und Kabeltest einzeln.|محل، فرکانس و آزمایش با کابل را جدا مقایسه کن.

Funkkanal|Frequenzabschnitt innerhalb eines Bands.|بخش فرکانسی از یک باند.
dBm|Logarithmische Leistungsangabe bezogen auf ein Milliwatt.|واحد لگاریتمی توان نسبت به یک میلی‌وات.
Airtime|Zeit, in der ein Gerät das Funkmedium belegt.|مدت اشغال محیط بی‌سیم توسط دستگاه.
Durchsatz|Tatsächlich übertragene Datenmenge pro Zeit.|مقدار واقعی دادهٔ منتقل‌شده در واحد زمان.

Welche Messung zeigt bei sonst gleichen Bedingungen das stärkste Signal?|با شرایط یکسان کدام عدد سیگنال قوی‌تری نشان می‌دهد؟
−82 dBm|‎−82 dBm
−76 dBm|‎−76 dBm
−68 dBm|‎−68 dBm
−49 dBm|‎−49 dBm
Vergleiche die Werte auf der Zahlengeraden.|عددها را روی محور مقایسه کن.
Alle Werte sind negativ. Welcher liegt am nächsten bei null?|همه منفی‌اند. کدام به صفر نزدیک‌تر است؟
−49 dBm liegt näher bei null als die anderen Werte und bedeutet hier die höchste Empfangsleistung.|منفی ۴۹ به صفر نزدیک‌تر و در این مثال بیشترین توان دریافتی است.
`);
 c.order=chapters.flatMap(g=>g.keys);
 return {chapters,images};
})();

// Render only for grade 10 FU-IT. No private notebook links or remote image requests.
function fu10Index(){
 const last=state.last['10'].split('/')[1];
 const chapter=FU10.chapters.find(group=>group.keys.includes(last))||FU10.chapters[0];
 return `<div class="fu-index">${FU10.chapters.map((group,i)=>{
  const ids=group.keys.map(k=>'k10-fuit/'+k).filter(id=>currentKeys.has(id));
  if(!ids.length)return '';
  const count=ids.filter(id=>state.done.includes(id)).length;
  return `<details class="fu-group"${chapter===group?' open':''}><summary><span class="fu-num">${num(i+1)}</span>
   <span><b>${esc(localName(group))}</b><small>${group.extra?tr('Ergänzung','تکمیلی')+' · ':''}${num(count)} ${tr('von','از')} ${num(ids.length)} ${tr('gelesen','خوانده شده')}</small></span>${icon('down',18)}</summary>
   <div class="rows">${ids.map(lessonRow).join('')}</div></details>`
 }).join('')}</div>`;
}
// The original scan is always available, including when a larger image fails to load.
const fu10Photos={rj45:'assets/fu10/rj45-detail.webp',nic:'assets/fu10/nic-copper.webp',nic2:'assets/fu10/nic-fiber.webp'};
const fu10Failed=new Set();
function fu10Art(key,original=false,eager=false){
 const pic=FU10.images[key],label=esc(contentFor(pic));
 const diagram=!original&&typeof fu10Diagram==='function'?fu10Diagram(key,label):'';
 if(diagram)return diagram;
 if(!pic.src)return '';
 const highRes=key==='dom'?' srcset="assets/fu10/dom-print.jpg 1x"':'';
 const hd=!original&&!fu10Failed.has(key)&&fu10Photos[key];
 return `<img width="${hd?1536:key==='dom'?486:pic.width}" height="${hd?1024:key==='dom'?257:pic.height}" ${eager?'loading="eager" fetchpriority="high"':'loading="lazy"'} decoding="async" src="${hd||pic.src}"${highRes} alt="${label}"${hd?' data-hd="'+key+'"':''}>`;
}
const fu10Expand='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/></svg>';
function fu10Gallery(keys){
 if(!keys)return '';
 const adapters=keys==='nic nic2';
 return `<div class="fu-images${adapters?' fu-adapters':''}">${keys.split(' ').map(key=>{
  const pic=FU10.images[key],label=esc(contentFor(pic)),art=fu10Art(key,false,adapters);
  if(!art)return '';
  const enhanced=pic.src&&(art.startsWith('<svg')||art.includes('data-hd='));
  const credit=pic.ai||art.includes('data-hd=')?'<small>'+tr('KI-Illustration','تصویرسازی با هوش مصنوعی')+'</small>':'';
  const caption=key==='nic'?tr('Kupfer · RJ45','کابل مسی · RJ45'):key==='nic2'?tr('Glasfaser','فیبر نوری'):label;
  return `<figure><button class="fu-picture" type="button" data-act="fu-picture" data-picture="${key}" ${enhanced?'data-original="'+pic.src+'"':''} aria-haspopup="dialog" aria-label="${tr('Vergrößern','بزرگ‌نمایی')} · ${label}">
   <span class="fu-stage">${art}</span>
   <span class="fu-caption"><span><bdi>${caption}</bdi>${credit}</span><span class="fu-expand">${fu10Expand}</span></span>
  </button></figure>`
 }).join('')}</div>`;
}
function fu10Open(key,original=false){
 const picture=FU10.images[key];
 if(!picture)return;
 const title=esc(contentFor(picture));
 const hd=fu10Photos[key]&&!fu10Failed.has(key);
 const drawing=fu10Art(key,false,true);
 if(!drawing)return;
 const diagram=drawing.startsWith('<svg');
 const compare=!!picture.src&&(hd||diagram);
 const isOriginal=compare&&original;
 const label=hd?tr('KI-Illustration','بازسازی با هوش مصنوعی'):tr('Schaubild','نمودار');
 const options=compare?`<div class="fu-versions" role="group" aria-label="${tr('Ansicht','نمای تصویر')}">
  ${button('fu-source',label,'','data-version="drawing" aria-pressed="'+!isOriginal+'"')}
  ${button('fu-source',tr('Original','تصویر اصلی'),'','data-version="original" aria-pressed="'+isOriginal+'"')}
 </div>`:'';
 const controls=tr('Bildgröße','اندازهٔ تصویر');
 const step=(text,what,n)=>button('fu-zoom',text,'','data-step="'+n+'" aria-label="'+what+'" title="'+what+'"');
 modal.dataset.panel='fu-image';
 modal.innerHTML=`<div class="fu-viewer" data-key="${key}" data-original="${isOriginal}">
  <header><h2 id="modalTitle">${title}</h2>${button('close',icon('close',22),'plain','autofocus aria-label="'+tr('Schließen','بستن')+'"')}</header>
  <div class="fu-scroll" tabindex="0" role="region" aria-label="${title}">${isOriginal?fu10Art(key,true,true):drawing}</div>
  <div class="fu-controls">${options}<div class="fu-scale" dir="ltr" role="group" aria-label="${controls}">
   ${step('−',tr('Verkleinern','کوچک‌نمایی'),-1)}
   ${step('100%',tr('Einpassen','اندازهٔ اولیه'),0)}
   ${step('+',tr('Vergrößern','بزرگ‌نمایی'),1)}
  </div></div></div>`;
 if(!modal.open)modal.showModal();
 else (modal.querySelector('[aria-pressed=true]')||modal.querySelector('[data-act=close]')).focus({preventScroll:true});
 fu10Zoom(0);
}
function fu10Zoom(direction){
 const frame=modal.querySelector('.fu-scroll');
 if(!frame)return;
 const art=frame.firstElementChild,levels=[1,1.5,2,3,4];
 const old=Number(frame.dataset.level||0);
 const x=(frame.scrollLeft+frame.clientWidth/2)/Math.max(1,frame.scrollWidth);
 const y=(frame.scrollTop+frame.clientHeight/2)/Math.max(1,frame.scrollHeight);
 frame.classList.remove('zoom');
 const pixels=Number(art.getAttribute('width'));
 const ratio=pixels/Number(art.getAttribute('height'));
 const base=Math.min(frame.clientWidth,frame.clientHeight*ratio,art.tagName==='IMG'?pixels:Infinity);
 // Do not make a small raster look large by default. Allow an intentional closer look.
 const limit=art.tagName==='IMG'?pixels*2:Infinity;
 const last=Math.max(0,levels.filter(n=>base*n<=limit+1).length-1);
 const level=direction?Math.min(last,Math.max(0,old+direction)):0;
 frame.dataset.level=level;
 if(level){
  frame.style.setProperty('--expanded',base*levels[level]+'px');
  frame.classList.add('zoom');
  frame.scrollLeft=x*frame.scrollWidth-frame.clientWidth/2;
  frame.scrollTop=y*frame.scrollHeight-frame.clientHeight/2;
 }else frame.scrollTo(0,0);
 const [minus,reset,plus]=modal.querySelectorAll('[data-step]');
 minus.disabled=!level;plus.disabled=level===last;
 reset.textContent=num(levels[level]*100)+'%';
 reset.setAttribute('aria-label',tr('Einpassen','اندازهٔ اولیه')+' · '+reset.textContent);
}
function fu10Fallback(img){
 const key=img.dataset?.hd;
 if(!key||!fu10Photos[key])return;
 fu10Failed.add(key);
 for(const target of document.querySelectorAll('img[data-hd="'+key+'"]')){
  const pic=FU10.images[key];
  delete target.dataset.hd;
  target.closest('.fu-picture')?.querySelector('.fu-caption small')?.remove();
  target.width=pic.width;target.height=pic.height;target.src=pic.src;
 }
 if(modal.open&&modal.querySelector('.fu-viewer')?.dataset.key===key)fu10Open(key,true);
}
function fu10Note(k){
 const group=FU10.chapters.find(g=>g.keys.includes(k));
 return group.extra?`<p class="fu-source">${tr('Ergänzung zum Unterricht · Eigenständige Lektion zum genannten Thema.','تکمیلی · این درس جداگانه براساس عنوان موضوع نوشته شده است.')}</p>`:'';
}
// Place new visuals with their worked examples, leaving existing section content intact.
const fu10StepArt={
 dienste:{0:'roles'},netzplan:{2:'access'},schichten:{0:'phone-model',3:'encap'},
 mac:{0:'mac48',1:'mac-bits'},schutz:{2:'gateway-check'},
 rj45:{3:'patch-pins'},kupfer:{1:'shield'},lwl:{1:'light-pattern'},poe:{1:'poe-budget'},
 planung:{0:'autohaus',1:'hotel',3:'campus'},ipv4:{0:'octet'},maske:{1:'and26'},
 'ipv4-uebung':{1:'block27'},'ip-praxis':{2:'two-lans'},phishing:{0:'red-flags'},
 wlan:{0:'roaming',2:'vlan-path'},funk:{1:'signal'}
};
function fu10StepVisual(key,index,pictures){
 let html=pictures&&key!=='nic'&&key!=='pt'?fu10Gallery(pictures):'';
 html+=fu10Gallery(fu10StepArt[key]?.[index]);
 if(key==='schichten'&&index===0){
  html+=`<details class="fu-analogy"><summary>${tr('Telefonbeispiel · Bilder aus dem Unterricht','مثال تلفن · تصویرهای کلاس')}${icon('down',18)}</summary>
  ${fu10Gallery('speaker-a speaker-b translator-a translator-b phone-a phone-b')}</details>`;
 }
 return html;
}
function fu10Visual(k){
 if(k==='verkabelung')return fu10Gallery('lanrack')+fu10Gallery('strecke');
 return fu10Gallery(({geraete:'netz',netzarten:'lanwan',kopplung:'repeater hub bridge switch',wlan:'accesspoint',zuordnung:'osi-map',nic:'nic nic2',pt:'pt'})[k]);
}
function fu10Pins(){
 const palette={o:['#eb8921','Orange','نارنجی'],g:['#279456','Grün','سبز'],b:['#277ad7','Blau','آبی'],r:['#815036','Braun','قهوه‌ای']};
 return `<div class="fu-pinout" dir="ltr">${['ggobborr','oogbbgrr'].map((row,i)=>`<div><b>T568${i?'B':'A'}</b><ol>${[...row].map((k,j)=>{
  const [color,de,fa]=palette[k],striped=j%2===0;
  return `<li><i style="--wire:${color}" class="${striped?'striped':''}"></i><b>${j+1}</b><span dir="auto">${striped?tr('Weiß-','سفید و '):''}${tr(de,fa)}</span></li>`
 }).join('')}</ol></div>`).join('')}</div>`
}
function fu10After(k){
 if(fu10Recall[k])return fu10RecallView(k);
 if(k==='rj45')return fu10Pins();
 if(k==='ipv4-uebung')return subnetLab();
 if(k==='maske')return subnetExample();
 if(k==='wlan')return '<figure class="fu-path" dir="ltr">'+['Laptop','Access Point','Switch','Router','Internet'].map((label,i)=>'<span>'+icon(['chip','network','layers','network','globe'][i])+' '+label+'</span>').join('<b aria-hidden="true">→</b>')+'</figure>';
 return '';
}


// Short oral/written recall drills. Keep the model answer behind a hint and a separate action.
const fu10Recall={
 zuordnung:[
  ['Wie viele Schichten hat das OSI-Modell?|مدل OSI چند لایه دارد؟|How many layers does the OSI model have?','Beginne bei der Anwendung und ende beim Medium.|از کاربرد شروع کن و به محیط انتقال برس.|Start with the application and finish at the transmission medium.','Sieben. Jede hat eine abgegrenzte Aufgabe.|هفت لایه با وظایف جدا.|Seven. Each layer has a distinct role.'],
  ['Wem bietet eine Schicht ihren Dienst an?|هر لایه به کدام لایه خدمت می‌دهد؟|Which layer uses the service provided by a layer?','TCP bietet beispielsweise einem Mailprogramm einen Transportdienst an.|مثلاً TCP برای برنامهٔ ایمیل انتقال انجام می‌دهد.|TCP provides transport to an email application, for example.','Der direkt darüberliegenden Schicht.|به لایهٔ بلافاصله بالاتر.|The layer immediately above it.'],
  ['Mit wem kommuniziert eine Schicht logisch?|ارتباط منطقی هر لایه با کجاست؟|Who is the logical communication partner of a layer?','Denke an die beiden TCP-Instanzen.|به TCP در هر دو سمت فکر کن.|Think of the TCP implementations at both ends.','Mit der gleichrangigen Schicht der Gegenstelle. Diese Beziehung heißt Peer-Kommunikation.|با لایهٔ هم‌سطح طرف مقابل. این ارتباط منطقی همتاهاست.|The same layer on the remote device. This is called peer communication.'],
  ['Auf welcher Ebene werden Signale direkt übertragen?|در چه سطحی سیگنال مستقیم انتقال می‌یابد؟|At which layer are physical signals transmitted?','Wo gehören Licht und elektrische Impulse hin?|نور و پالس برقی مربوط به کجا هستند؟|Where do light and electrical pulses belong?','Auf Schicht 1, der Bitübertragungsschicht.|در لایهٔ ۱ یعنی لایهٔ فیزیکی.|Layer 1, the physical layer.'],
  ['Welche Schicht ordnest du SMTP zu?|SMTP مربوط به کدام لایه است؟|Which layer does SMTP belong to?','Was nutzt der Mailclient zum Versand?|برنامهٔ ایمیل برای ارسال از چه استفاده می‌کند؟|What does the mail client use to send a message?','Schicht 7, Anwendung. SMTP regelt den Versand von E-Mails.|لایهٔ ۷ کاربرد. SMTP ارسال ایمیل را تنظیم می‌کند.|Layer 7, application. SMTP governs email transmission.'],
  ['Wer kümmert sich im Modell um die Umwandlung von Formaten?|تبدیل قالب در مدل کار کدام لایه است؟|Which layer handles format conversion in this model?','Denke an die Zeichencodierung.|به کدگذاری حروف فکر کن.|Think of character encoding.','Schicht 6, Darstellung.|لایهٔ ۶، نمایش.|Layer 6, presentation.'],
  ['Welche Schicht wählt den Weg über mehrere Netze?|انتخاب مسیر از میان چند شبکه کار کدام لایه است؟|Which layer selects a path across multiple networks?','Welche Adresse wertet ein Router aus?|روتر کدام آدرس را می‌خواند؟|Which address does a router examine?','Schicht 3, Vermittlung. Die Ziel-IP bestimmt die passende Route.|لایهٔ ۳، شبکه. مسیر براساس IP مقصد تعیین می‌شود.|Layer 3, network. The destination IP determines the matching route.'],
  ['Was verpackt Ethernet und wie heißt das Ergebnis?|اترنت چه چیزی را بسته‌بندی می‌کند و حاصل چیست؟|What does Ethernet encapsulate and what is the result called?','Betrachte den Übergang von Schicht 3 zu 2.|از لایهٔ ۳ به ۲ نگاه کن.|Look at the transition from layer 3 to layer 2.','Ein IP-Paket wird zur Nutzlast eines Ethernet-Rahmens.|بستهٔ IP به دادهٔ داخل فریم اترنت تبدیل می‌شود.|Ethernet encapsulates a network layer packet in a frame.'],
  ['Wo stehen im Ethernet-Rahmen die MAC-Adressen?|آدرس‌های MAC در کدام قسمت فریم هستند؟|Where are the MAC addresses in an Ethernet frame?','Am Ende befindet sich der Prüfwert.|در انتها مقدار کنترل قرار دارد.|The check sequence is at the end.','Im Header stehen zuerst Ziel-MAC und dann Quell-MAC.|در سرآیند اول MAC مقصد و بعد MAC مبدأ می‌آید.|In the header, destination first and then source.'],
  ['Wo ordnest du den Stecker der Netzwerkkarte ein?|سوکت کارت شبکه مربوط به کدام لایه است؟|Which layer includes the physical connector on a network card?','Unterscheide Buchse und logische Portnummer.|سوکت فیزیکی را از شمارهٔ پورت جدا کن.|Distinguish a socket from a logical port number.','Schicht 1 beschreibt den physischen Anschluss. Eine TCP-Portnummer gehört zu 4.|اتصال فیزیکی در لایهٔ ۱ و شمارهٔ پورت TCP در ۴ است.|Layer 1, physical.']
 ],
 dienste:[
  ['Ist jede Arbeitsgruppe ein zentrales Servernetz?|آیا هر گروه کاری شبکهٔ مرکزی است؟|Is every workgroup a centralised server network?','Wer verwaltet die Konten?|حساب‌ها را چه کسی مدیریت می‌کند؟|Who manages the accounts?','Nein. Eine Arbeitsgruppe kann lokale Konten und direkte Freigaben nutzen.|خیر. گروه کاری می‌تواند حساب محلی و اشتراک مستقیم داشته باشد.|No. A workgroup can have locally managed accounts.'],
  ['Braucht Peer-to-Peer zwei Betriebssysteme pro Rechner?|آیا هر کامپیوتر همتا دو سیستم‌عامل می‌خواهد؟|Does peer-to-peer networking require two operating systems on each computer?','Kann ein Gerät gleichzeitig anfragen und anbieten?|یک دستگاه هم درخواست می‌دهد و هم خدمت می‌دهد؟|Can one device request and offer services at the same time?','Nein. Ein Betriebssystem kann beide Rollen übernehmen.|خیر. یک سیستم‌عامل می‌تواند هر دو نقش را داشته باشد.|No. One system can act as both a client and a server.'],
  ['Braucht jeder Serverdienst einen eigenen physischen Rechner?|آیا هر سرویس سرور یک دستگاه فیزیکی جدا می‌خواهد؟|Does every server service need a separate physical computer?','Denke an virtuelle Maschinen.|ماشین مجازی را به یاد بیاور.|Think about virtual machines.','Nein. Dienste können gemeinsam auf einem Host laufen.|خیر. چند سرویس می‌توانند روی یک میزبان باشند.|No. Several services can share one physical host.'],
  ['Wo ist Peer-to-Peer praktisch?|اشتراک همتا در چه موقعیتی مناسب است؟|When is peer-to-peer networking convenient?','Vergleiche ein kleines Heimnetz mit einer wachsenden Firma.|شبکهٔ کوچک خانه و شرکت در حال رشد را مقایسه کن.|Compare a small home network with a growing company.','Zum Beispiel zu Hause mit wenigen Nutzern und einfachen Freigaben. Wichtige Daten brauchen auch dort ein Backup.|مثلاً در خانه با چند کاربر و اشتراک ساده. دادهٔ مهم آنجا هم پشتیبان می‌خواهد.|For a small group of trusted devices that only need simple sharing.'],
  ['Verhindern eindeutige Adressen Kollisionen auf einem Bus?|آیا آدرس یکتا از تصادم در باس جلوگیری می‌کند؟|Do unique addresses prevent collisions on a bus?','Teilen die Rechner ein Medium?|آیا مسیر انتقال مشترک است؟|Do the computers share the transmission medium?','Nein. Zwei gleichzeitige Signale können sich trotzdem stören.|خیر. دو سیگنال هم‌زمان می‌توانند تداخل کنند.|No. Two devices may still transmit at the same time.'],
  ['Entscheidet eine Empfangsbestätigung, wer einen Ethernet-Rahmen annimmt?|آیا تأیید دریافت مشخص می‌کند چه کسی فریم اترنت را بگیرد؟|Does an acknowledgement determine who accepts an Ethernet frame?','Lies den Adressteil des Rahmens.|بخش آدرس فریم را بخوان.|Look at the address fields in the frame.','Nein. Die Schnittstelle prüft die Ziel-MAC. Eine TCP-Bestätigung hätte eine andere Aufgabe.|خیر. رابط MAC مقصد را بررسی می‌کند. تأیید TCP کار دیگری دارد.|No. The interface checks the destination MAC. A TCP acknowledgement has a different purpose.']
 ]
};
function fu10RecallView(key){
 const pair=s=>esc(LernovaLocale.translate(state.lang,...s.split('|')));
 return `<section class="fu-recall"><h2>${tr('Selbsttest','خودآزمایی')} · ${num(fu10Recall[key].length)}</h2>
  <p>${tr('Antworte zuerst selbst. Öffne bei Bedarf einen Hinweis und vergleiche dann deine Antwort.','اول خودت جواب بده. اگر لازم بود راهنمایی را باز کن و بعد پاسخت را مقایسه کن.')}</p>
  ${fu10Recall[key].map(([q,h,a],i)=>`<div><p><strong>${num(i+1)}. ${pair(q)}</strong></p><details><summary>${tr('Hinweis','راهنمایی')}${icon('down',16)}</summary><p>${pair(h)}</p>
  <details><summary>${tr('Lösung vergleichen','مقایسه با جواب')}${icon('down',16)}</summary><p>${pair(a)}</p></details></details></div>`).join('')}</section>`
}
