'use strict';
// Each block has parallel German, Persian and English rows. Options stay aligned
// until LernovaPractice shuffles all three together.
(() => {
 function add(id, source, rows) {
  const [subject,key]=id.split('/');
  const course=CATALOG.find(c=>c.id===subject && String(c.grade)==='11');
  if(!course || REVISED[id]) throw Error(id);
  const groups=rows.trim().split(/\n\s*\n/).map(group=>group.split('\n').map(line=>line.split('|')));
  const [intro,start,task,...terms]=groups;
  if(terms.length<5 || groups.some((group,i)=>group.length!==3 || group.some(row=>row.length!==([5,5,6][i]||3) || row.some(cell=>!cell.trim())))) throw Error("Incomplete translation: "+id);
  const entry={source}, locale={terms:{},tasks:[[]]}, practice={cases:{},tasks:[]};
  if(subject==="pug")entry.additionalSources=[["Grundgesetz","https://www.bundestag.de/parlament/aufgaben/rechtsgrundlagen/grundgesetz/"]];
  for(const [i,lang] of ['de','fa','en'].entries()){
   const [title,definition,explanation,example,mistake]=intro[i];
   const [q,a,b,c,feedback]=start[i], options=[a,b,c];
   const [prompt,x,y,z,hint,explain]=task[i], choices=[x,y,z];
   entry[lang]={cardPrompt:lang==="de"?"Erkläre das Thema „"+title+"“ in eigenen Worten.":undefined,title,definition,explanation,example,mistake,q,options,answer:0,feedback,
    terms:terms.map(t=>[lang==='fa'?t[0][0]:t[i][0],t[i][1]])};
   if(lang==='de')practice.tasks.push({prompt,choices,hint,explain});
   if(lang==='en')locale.start=[q,options,feedback];
   if(lang!=='de')locale.tasks[0][lang==='en'?0:1]=[prompt,choices,hint,explain];
  }
  for(const [de,fa,en] of terms){
   practice.cases[de[0]]=de[2];
   locale.terms[de[0]]=[en[0],fa[0],en[1],en[2],fa[2]];
  }
  course.order.push(key);
  for(const lang of ['de','fa','en'])course[lang][key]=entry[lang];
  REVISED[id]=entry;
  LESSON_PRACTICE[id]=practice;
  LESSON_LOCALES[id]=locale;
 }

 add('bgwp/lebenszyklus',['IMAC/R/D','https://qubit-it.de/imac/'],`
IT-Lebenszyklus und IMAC/R/D|Lebenszyklusmanagement begleitet ein Gerät vom ermittelten Bedarf bis zur Verwertung. IMAC/R/D beschreibt sechs Arten von Serviceaufträgen.|Prüfe zuerst, was mit dem Gerät passieren soll. Erfasse Inventarnummer, Standort und Auftrag. Teste danach das Ergebnis und aktualisiere den Bestand. So kann der Kunde den Auftrag prüfen und der Dienstleister seinen Aufwand planen.|Ein Laptop kommt ins neue Büro (Move), erhält dort ein Dock (Add) und ein Systemupdate (Change). Später wird er außer Betrieb genommen (Remove). Erst wenn keine weitere Nutzung möglich ist, folgt die Verwertung (Dispose).|Die sechs Begriffe sind keine feste Reihenfolge. Ein Gerät kann mehrfach umziehen.
چرخهٔ عمر تجهیزات و IMAC/R/D|مدیریت چرخهٔ عمر از تشخیص نیاز به دستگاه شروع می‌شود و تا بازیافت ادامه دارد. IMAC/R/D شش نوع کار خدماتی را مشخص می‌کند.|اول مشخص کن چه تغییری لازم است. شمارهٔ دارایی، محل و درخواست را ثبت کن. پس از کار، نتیجه را آزمایش و فهرست تجهیزات را به‌روز کن. مشتری می‌تواند نتیجه را بررسی کند و شرکت خدماتی هزینه و زمان را تخمین بزند.|لپ‌تاپ به دفتر جدید می‌رود (Move)، به آن داک اضافه می‌شود (Add) و سیستم به‌روز می‌شود (Change). بعداً آن را از سرویس خارج می‌کنند (Remove). اگر دیگر قابل استفاده نباشد به بازیافت می‌رود (Dispose).|این شش کار ترتیب اجباری ندارند. یک دستگاه ممکن است چند بار جابه‌جا شود.
IT lifecycle and IMAC/R/D|Lifecycle management covers an asset from the initial need to recycling. IMAC/R/D describes six types of service request.|Identify the requested outcome. Record the asset number, location and work order. Test the result and update the inventory. The customer can check delivery and the provider can estimate effort.|A laptop goes to another office (Move), gets a dock (Add) and receives an update (Change). Later it leaves service (Remove). If reuse is impossible, it goes to recycling (Dispose).|These are not mandatory steps in sequence. A device may move many times.

Ein PC kommt funktionsfähig ins Ersatzlager. Welcher Auftrag passt?|Remove|Dispose|Install|Der PC verlässt den Betrieb und bleibt verfügbar.
رایانهٔ سالم به انبار ذخیره می‌رود. کدام کار انجام شده؟|Remove|Dispose|Install|رایانه از سرویس خارج شده و هنوز قابل استفاده است.
A working PC goes into spare stock. Which request fits?|Remove|Dispose|Install|The PC leaves service but remains available.

Was ist nach einem Büroumzug besonders wichtig?|Standort aktualisieren und Verbindung testen|Gerät ausbuchen|Neue Seriennummer vergeben|Was hat sich am Gerät geändert?|Das Gerät bleibt dasselbe, aber Standort und Anschluss ändern sich.
پس از انتقال به دفتر تازه چه باید کرد؟|ثبت محل جدید و آزمایش اتصال|حذف از فهرست دارایی‌ها|تعیین شماره سریال تازه|چه چیزی تغییر کرده است؟|دستگاه همان است اما محل و اتصال تغییر کرده‌اند.
What matters after an office move?|Update location and test connectivity|Write off the asset|Assign a new serial number|What changed about the device?|The device keeps its identity but has a new location and connection.

Install|Ein neues System erstmals betriebsbereit machen.|Der erste Arbeitsplatz einer neuen Filiale geht in Betrieb.
راه‌اندازی (Install)|آماده‌کردن سیستم جدید برای نخستین استفاده.|نخستین ایستگاه کاری شعبه راه‌اندازی می‌شود.
Install|Make a new system ready for first use.|The first workstation in a branch goes live.

Move|Geräte an einem anderen Ort wieder anschließen.|Derselbe Drucker arbeitet nun im zweiten Stock.
انتقال (Move)|اتصال دوبارهٔ تجهیزات در محل دیگر.|همان چاپگر اکنون در طبقهٔ دوم کار می‌کند.
Move|Reconnect equipment at another location.|The same printer now runs upstairs.

Add|Eine zusätzliche Komponente ergänzen.|Ein zweiter Bildschirm kommt dazu.
افزودن (Add)|افزودن یک جزء دیگر به سیستم.|نمایشگر دوم به سیستم وصل می‌شود.
Add|Extend a system with another component.|A second monitor joins the first.

Change (IMAC)|Eine vorhandene Komponente verändern.|Das installierte Betriebssystem bekommt ein Update.
تغییر (Change)|اصلاح بخشی که از قبل وجود دارد.|سیستم‌عامل فعلی به‌روز می‌شود.
Change (IMAC)|Modify an existing component.|The current operating system gets an update.

Remove|Ein System kontrolliert außer Betrieb nehmen.|Ein Server wird abgeschaltet und für eine spätere Nutzung eingelagert.
خروج از سرویس (Remove)|خارج‌کردن برنامه‌ریزی‌شده از چرخهٔ کار.|سرور خاموش و برای استفادهٔ بعدی انبار می‌شود.
Remove|Take a system out of active service.|A server is disconnected and stored for later use.

Dispose|Altgeräte fachgerecht verwerten lassen.|Ein zertifizierter Betrieb recycelt defekte Platinen.
بازیافت (Dispose)|سپردن تجهیزات فرسوده به مرکز دفع یا بازیافت مناسب.|مرکز تخصصی بردهای خراب را بازیافت می‌کند.
Dispose|Send retired equipment for appropriate disposal.|A recycler processes broken circuit boards.
`);

 add('bgwp/cloud',['AWS','https://aws.amazon.com/types-of-cloud-computing/'],`
Cloud-Dienste auswählen|Ein Cloud-Modell legt fest, welche Schichten der Anbieter betreibt und welche du betreust.|Frage zuerst, was du liefern willst. Brauchst du Kontrolle über das Betriebssystem, mietest du Infrastruktur. Schreibst du eigenen Code für eine verwaltete Umgebung, wählst du eine Plattform. Willst du direkt arbeiten, passt eine fertige Anwendung.|Eine Fabrik mietet virtuelle Server für Altsoftware (IaaS), entwickelt ein Dashboard auf einer Plattform (PaaS) und nutzt ein fertiges ERP im Browser (SaaS).|Auch bei fertiger Software muss der Betrieb Zugriffsrechte passend vergeben.
انتخاب مدل خدمات ابری|مدل خدمات ابری مشخص می‌کند کدام بخش سیستم را ارائه‌دهنده مدیریت می‌کند و کدام بخش به عهدهٔ توست.|اگر کنترل سیستم‌عامل را می‌خواهی، زیرساخت اجاره کن. اگر فقط کد خودت را روی محیط آماده اجرا می‌کنی، پلتفرم مناسب است. اگر می‌خواهی مستقیم کار کنی، نرم‌افزار آماده انتخاب کن.|کارخانه برای برنامهٔ قدیمی سرور مجازی می‌گیرد (IaaS)، داشبورد را روی پلتفرم می‌سازد (PaaS) و از ERP آماده در مرورگر استفاده می‌کند (SaaS).|حتی برای نرم‌افزار آماده هم شرکت باید دسترسی کاربران را تنظیم کند.
Choosing a cloud model|A cloud model divides operating responsibilities between provider and customer.|Need control of the operating system? Rent infrastructure. Deploy your code to a managed environment? Choose a platform. Want to work immediately? Use a finished application.|A factory rents virtual servers for legacy software (IaaS), builds a dashboard on a platform (PaaS) and uses a hosted ERP application (SaaS).|Even with hosted software the customer must assign user permissions.

Wer pflegt normalerweise das Gastbetriebssystem bei IaaS?|Kundenteam|Hardwarehersteller|Stromanbieter|Der Kunde verwaltet die virtuelle Maschine ab dem Gastbetriebssystem.
در IaaS معمولاً چه کسی سیستم‌عامل مهمان را نگهداری می‌کند؟|تیم مشتری|سازندهٔ سخت‌افزار|شرکت برق|مدیریت سیستم‌عامل داخل ماشین مجازی با مشتری است.
Who normally maintains the guest OS in IaaS?|Customer team|Hardware manufacturer|Power company|The customer manages the guest OS inside the VM.

Eigener Code, aber keine Pflege der Laufzeitumgebung. Welches Modell?|PaaS|IaaS|SaaS|Was liefert das Team selbst?|Die Plattform führt den Code des Teams aus.
کد خودت را داری ولی نمی‌خواهی محیط اجرا را نگهداری کنی. کدام مدل؟|PaaS|IaaS|SaaS|تیم خودش چه چیزی تحویل می‌دهد؟|پلتفرم کد تیم را اجرا می‌کند.
Custom code without runtime maintenance. Which model?|PaaS|IaaS|SaaS|What does the team supply?|The platform runs the team’s code.

IaaS|Rechenleistung, Netz und Speicher zur eigenen Verwaltung mieten.|Ein Admin installiert sein eigenes Linux auf einer Cloud-VM.
زیرساخت (IaaS)|اجارهٔ توان پردازشی، شبکه و فضای ذخیره‌سازی.|مدیر شبکه لینوکس دلخواه را روی ماشین ابری نصب می‌کند.
IaaS|Rent compute, network and storage resources.|An administrator installs a chosen Linux distribution on a cloud VM.

PaaS|Eine verwaltete Umgebung für eigene Anwendungen nutzen.|Ein Team lädt nur den Quellcode seiner App hoch.
پلتفرم (PaaS)|محیط مدیریت‌شده برای اجرای برنامهٔ خودت.|تیم فقط کد برنامه را بارگذاری می‌کند.
PaaS|Use a managed environment for custom applications.|A team uploads just its application code.

SaaS|Eine fertige Anwendung als Dienst nutzen.|Die Buchhaltung meldet sich bei einer fertigen Online-Lösung an.
نرم‌افزار (SaaS)|استفاده از برنامهٔ آماده به‌عنوان خدمت.|حسابداری وارد نرم‌افزار آنلاین آماده می‌شود.
SaaS|Use a finished application as a service.|Accounting signs in to a ready-made online application.

Skalierung|Kapazität an die Last anpassen.|Vor Weihnachten verdoppelt der Shop die Zahl der Server.
مقیاس‌پذیری|تطبیق ظرفیت با حجم کار.|فروشگاه پیش از تعطیلات تعداد سرورها را دو برابر می‌کند.
Scaling|Adjust capacity to demand.|A shop doubles its server count for the holidays.

Rollenvergabe|Berechtigungen nach Aufgaben zuordnen.|Nur das Einkaufsteam darf Bestellungen freigeben.
تخصیص نقش|دادن مجوز متناسب با وظیفه.|فقط بخش خرید می‌تواند سفارش را تأیید کند.
Role assignment|Grant permissions according to duties.|Only purchasing staff may approve orders.
`);
add('it-systeme/vlsm',['Cisco Press','https://www.ciscopress.com/content/images/9781587204388/samplepages/9781587204357.pdf'],`
VLSM Schritt für Schritt|Mit VLSM bekommen Teilnetze unterschiedlich große Adressblöcke aus einem gemeinsamen Netz.|Sortiere absteigend nach Hostbedarf einschließlich Gateway. Addiere bei normalen IPv4-LANs zwei Adressen für Netz und Broadcast. Runde auf die nächste passende Zweierpotenz auf. Ziehe die Zahl der Hostbits von 32 ab.|In 192.168.10.0/24 brauchen drei LANs 38, 26 und 2 Hosts. 40 passt in 64 Adressen, also /26 mit .0 bis .63. Danach folgen .64/27 bis .95 und .96/30 bis .99. Im letzten LAN sind .97 und .98 nutzbar.|Ein /27 beginnt bei Vielfachen von 32. Ein beliebiger freier Startwert reicht nicht.
تقسیم شبکه با VLSM|با VLSM از یک شبکه، زیرشبکه‌هایی با اندازه‌های متفاوت می‌سازیم.|نیاز میزبان‌ها را با احتساب دروازه از بزرگ به کوچک مرتب کن. برای شبکهٔ محلی معمولی IPv4 دو آدرس شبکه و پخش را اضافه کن. کوچک‌ترین توان دو را که کافی باشد پیدا کن. تعداد بیت میزبان را از ۳۲ کم کن.|در ‎192.168.10.0/24‎ برای ۳۸، ۲۶ و ۲ میزبان جا می‌خواهیم. برای اولی ۴۰ آدرس لازم است. بلوک ۶۴تایی ‎/26‎ از ۰ تا ۶۳ است. سپس ‎.64/27‎ تا ۹۵ و ‎.96/30‎ تا ۹۹ می‌آید. در آخری ۹۷ و ۹۸ قابل استفاده‌اند.|بلوک ‎/27‎ از مضرب ۳۲ شروع می‌شود. هر آدرس خالی نمی‌تواند ابتدای بلوک باشد.
Planning with VLSM|VLSM allocates differently sized subnets from one address range.|Sort host requirements including gateways from largest to smallest. For ordinary IPv4 LANs add two addresses for network and broadcast. Round up to a power of two. Subtract the host bit count from 32.|In 192.168.10.0/24 three LANs need 38, 26 and 2 hosts. A need of 40 fits in 64 addresses, giving .0/26 through .63. Next are .64/27 through .95 and .96/30 through .99. The last LAN can use .97 and .98.|A /27 starts on a multiple of 32. A free address alone is insufficient.

Welches kleinste LAN reicht für 31 Hosts?|/26|/27|/28|32 Adressen ergeben nur 30 nutzbare. Der nächste Block hat 64.
کوچک‌ترین شبکه برای ۳۱ میزبان کدام است؟|/26|/27|/28|از ۳۲ آدرس فقط ۳۰ تا قابل استفاده‌اند. بلوک بعدی ۶۴ آدرس دارد.
Which smallest LAN fits 31 hosts?|/26|/27|/28|32 addresses yield only 30 usable ones. The next block has 64.

Welcher Broadcast gehört zu 10.0.0.96/27?|10.0.0.127|10.0.0.128|10.0.0.126|Berechne zuerst den nächsten Blockstart.|96 + 32 − 1 = 127.
آدرس پخش ‎10.0.0.96/27‎ چیست؟|10.0.0.127|10.0.0.128|10.0.0.126|اول شروع بلوک بعدی را پیدا کن.|از ۱۲۸ یک واحد کم کن تا ۱۲۷ بماند.
What is the broadcast for 10.0.0.96/27?|10.0.0.127|10.0.0.128|10.0.0.126|Find the next block start.|96 + 32 − 1 = 127.

VLSM|Mehrere Präfixlängen im selben Adressplan.|Ein /24 wird in /26 und /28 aufgeteilt.
ماسک متغیر|چند طول پیشوند در یک طرح آدرس‌دهی.|یک ‎/24‎ به شبکه‌های ‎/26‎ و ‎/28‎ تقسیم می‌شود.
VLSM|Different prefix lengths within one address plan.|A /24 is divided into /26 and /28 networks.

Hostbedarf|Anzahl benötigter Geräteadressen.|24 PCs und ein Gateway brauchen zusammen 25 IPs.
نیاز میزبان|تعداد آدرس‌های لازم برای دستگاه‌ها.|۲۴ رایانه و یک دروازه به ۲۵ آدرس نیاز دارند.
Host demand|Number of addresses devices need.|24 PCs and one gateway require 25 IPs.

Blockgrenze|Zulässiger Beginn eines Adressblocks.|Bei /26 sind .0, .64, .128 und .192 mögliche Startwerte.
مرز بلوک|آدرس مجاز برای آغاز بلوک.|برای ‎/26‎ شروع‌های مجاز ۰، ۶۴، ۱۲۸ و ۱۹۲ هستند.
Block boundary|Valid starting point of a subnet.|A /26 can begin at .0, .64, .128 or .192.

Überlappung|Zwei Zuteilungen enthalten dieselben Adressen.|10.0.0.32/27 liegt bereits in 10.0.0.0/26.
هم‌پوشانی|وجود آدرس مشترک بین دو تخصیص.|شبکهٔ ‎10.0.0.32/27‎ داخل ‎10.0.0.0/26‎ قرار دارد.
Overlap|Two allocations share addresses.|10.0.0.32/27 falls inside 10.0.0.0/26.

Hostreserve|Freie nutzbare Plätze nach der Zuteilung.|Von 30 möglichen Adressen bleiben nach 25 Geräten fünf übrig.
ظرفیت اضافی|آدرس‌های قابل استفاده که هنوز آزادند.|از ۳۰ جای ممکن پس از اتصال ۲۵ دستگاه پنج جا می‌ماند.
Spare capacity|Usable addresses left after assignment.|Five of 30 usable slots remain after connecting 25 devices.
`);

add('it-systeme/ospf',['RFC 2328','https://www.rfc-editor.org/rfc/rfc2328'],`
OSPF und Dijkstra|OSPF verteilt Informationen über Verbindungen. Jeder Router berechnet daraus innerhalb seines Bereichs die günstigsten Wege.|Starte bei A mit 0 und setze alle anderen Werte auf unendlich. Wähle den unbesuchten Knoten mit dem kleinsten Wert. Addiere die Kosten seiner Verbindungen. Speichere jeden besseren Wert samt Vorgänger. Wiederhole das Verfahren.|A–B kostet 2, A–C 7, B–C 3. Nach A stehen B auf 2 und C auf 7. Über B sinkt C auf 5. Rückwärts folgt C, B, A. Von A aus ist deshalb B der nächste Router zu C.|Weniger Zwischenstationen bedeuten nicht automatisch geringere Kosten.
مسیریابی OSPF و الگوریتم دایکسترا|OSPF اطلاعات پیوندها را پخش می‌کند. هر روتر از روی آن‌ها کم‌هزینه‌ترین مسیرهای داخل ناحیه را حساب می‌کند.|برای A صفر و برای بقیه بی‌نهایت بنویس. از میان گره‌های بررسی‌نشده کمترین مقدار را انتخاب کن. هزینهٔ هر پیوند را به آن اضافه کن. هر مقدار بهتر را همراه گره قبلی ثبت کن و ادامه بده.|هزینهٔ A–B برابر ۲، A–C برابر ۷ و B–C برابر ۳ است. پس از بررسی A، مقدار B دو و C هفت است. از راه B هزینهٔ C به پنج می‌رسد. از مقصد به عقب می‌خوانیم C، سپس B و A. پس گام بعدی از A به مقصد C روتر B است.|مسیر با روترهای کمتر لزوماً ارزان‌تر نیست.
OSPF and Dijkstra|OSPF distributes link information. Each router computes least-cost paths within its area.|Start A at zero and other nodes at infinity. Select the unvisited node with the smallest value. Add each outgoing link cost. Save any improvement together with its predecessor. Repeat.|A–B costs 2, A–C 7 and B–C 3. After A, B has 2 and C has 7. Going via B lowers C to 5. Trace back C, B, A. From A the next router towards C is B.|Fewer hops do not guarantee lower cost.

Direkt 9, über B zweimal 4. Wohin sendet A?|An B|Direkt zum Ziel|An beide gleichzeitig|Die Summe 8 ist kleiner als 9.
مستقیم ۹ و از راه B دو پیوند ۴ واحدی است. A کجا می‌فرستد؟|به B|مستقیم به مقصد|هم‌زمان به هر دو|مجموع ۸ از ۹ کمتر است.
Direct cost 9, via B two links of 4. Where does A send?|To B|Straight to destination|Both simultaneously|The sum of 8 beats 9.

B hat Distanz 5. B–D kostet 4. D steht auf 8. Neuer Wert für D?|8|9|4|Vergleiche alten und neuen Gesamtwert.|9 ist schlechter als 8. Der alte Wert bleibt.
فاصلهٔ B پنج و هزینهٔ B–D چهار است. مقدار فعلی D هشت است. مقدار تازه چیست؟|8|9|4|مجموع تازه را با قبلی مقایسه کن.|۹ بدتر از ۸ است، پس ۸ می‌ماند.
B has distance 5. B–D costs 4. D currently has 8. New value for D?|8|9|4|Compare both totals.|9 exceeds 8 so keep 8.

OSPF|Routingprotokoll mit Austausch von Verbindungszuständen.|Router melden ihren Nachbarn geänderte Links innerhalb der Area.
پروتکل OSPF|پروتکل تبادل وضعیت پیوندها برای مسیریابی.|روترها تغییر پیوند را در ناحیه به هم اطلاع می‌دهند.
OSPF|Routing protocol that shares link states.|Routers advertise changed links within an area.

Dijkstra|Verfahren zur Berechnung kürzester Wege bei nichtnegativen Kosten.|Ein Router wählt schrittweise den nächsten Knoten mit minimaler Distanz.
دایکسترا|روش محاسبهٔ کوتاه‌ترین مسیرها با هزینه‌های نامنفی.|روتر در هر مرحله گره با کمترین فاصله را انتخاب می‌کند.
Dijkstra|Algorithm for shortest paths with nonnegative costs.|A router repeatedly selects the nearest unsettled node.

Pfadkosten|Summe der Kosten entlang einer Route.|Drei Verbindungen mit 1, 3 und 2 ergeben 6.
هزینهٔ مسیر|مجموع هزینه‌های پیوندهای مسیر.|سه پیوند با هزینه‌های ۱، ۳ و ۲ در مجموع ۶ می‌شوند.
Path cost|Sum of link costs along a route.|Three links of 1, 3 and 2 total 6.

Vorgänger|Knoten unmittelbar vor dem betrachteten Ziel im berechneten Pfad.|Auf A–B–C–D steht C direkt vor D.
گره پیشین|آخرین گره قبل از مقصد در مسیر محاسبه‌شده.|در مسیر A–B–C–D گره C پیش از D است.
Predecessor|Node just before the target on the computed path.|On A–B–C–D, C immediately precedes D.

Nächster Router|Erste Station nach dem Start auf dem gewählten Weg.|Auf A–B–C–D übergibt A das Paket an B.
گام بعدی|اولین روتر بعد از مبدأ در مسیر انتخابی.|در مسیر A–B–C–D روتر A بسته را به B می‌دهد.
Next router|First router after the starting point on the selected path.|On A–B–C–D, A hands the packet to B.
`);
add('aeup/ddl',['MySQL 8.4','https://dev.mysql.com/doc/refman/8.4/en/sql-data-definition-statements.html'],`
SQL und DDL in MySQL|DDL ist der Teil von SQL, mit dem du die Struktur einer Datenbank festlegst.|Erstelle zuerst die Datenbank mit CREATE DATABASE schule; und wähle sie mit USE schule; aus. Lege dann die übergeordnete Tabelle an. Eine Zuordnungstabelle kann zwei Fremdschlüssel enthalten. Zusammen können diese den Primärschlüssel bilden. So darf dieselbe Person mehrere Kurse besuchen, aber nur einmal pro Kurs vorkommen.|CREATE TABLE kurs (id INT PRIMARY KEY, titel VARCHAR(80) NOT NULL); Danach ergänzt ALTER TABLE kurs ADD raum VARCHAR(12); den Raum. Mit ALTER TABLE kurs RENAME COLUMN raum TO ort; änderst du den Namen.|DROP TABLE entfernt die ganze Tabelle samt Daten. Prüfe Abhängigkeiten, bevor du eine referenzierte Spalte entfernst.
زبان SQL و تعریف ساختار در MySQL|بخش DDL در SQL ساختار پایگاه داده را تعریف می‌کند.|با ‎CREATE DATABASE schule;‎ پایگاه را بساز و با ‎USE schule;‎ انتخاب کن. جدول اصلی را اول بساز. در جدول ثبت‌نام دو کلید خارجی دانشجو و دوره می‌توانند با هم کلید اصلی باشند. یک نفر در چند دوره شرکت می‌کند ولی در هر دوره فقط یک بار ثبت می‌شود.|دستور ‎CREATE TABLE kurs (id INT PRIMARY KEY, titel VARCHAR(80) NOT NULL);‎ جدول دوره را می‌سازد. با ‎ALTER TABLE kurs ADD raum VARCHAR(12);‎ ستون کلاس را اضافه و با ‎ALTER TABLE kurs RENAME COLUMN raum TO ort;‎ نامش را عوض کن.|دستور DROP TABLE جدول و داده‌هایش را حذف می‌کند. پیش از حذف یک ستون وابستگی‌هایش را بررسی کن.
SQL and DDL in MySQL|DDL is the part of SQL that defines the structure of a database.|Create a database with CREATE DATABASE schule; then select it with USE schule; Create the parent table first. Two foreign keys in an enrolment table can form a composite primary key. A student can attend many courses but can only enrol once per course.|CREATE TABLE kurs (id INT PRIMARY KEY, titel VARCHAR(80) NOT NULL); Then ALTER TABLE kurs ADD raum VARCHAR(12); adds a room. ALTER TABLE kurs RENAME COLUMN raum TO ort; renames it.|DROP TABLE removes the table and its data. Check dependencies before removing a referenced column.

Eine bestehende Tabelle braucht eine Spalte. Welcher Befehl passt?|ALTER TABLE|INSERT INTO|DROP TABLE|ADD ergänzt die Struktur innerhalb von ALTER TABLE.
برای افزودن ستون به جدول موجود کدام دستور مناسب است؟|ALTER TABLE|INSERT INTO|DROP TABLE|با ADD در ALTER TABLE ساختار جدول گسترش می‌یابد.
Which command adds a column to an existing table?|ALTER TABLE|INSERT INTO|DROP TABLE|The ADD clause in ALTER TABLE extends the structure.

Welche Regel verhindert nur doppelte Paare aus Person und Kurs?|PRIMARY KEY (person_id, kurs_id)|PRIMARY KEY (person_id)|PRIMARY KEY (kurs_id)|Welche Werte dürfen einzeln mehrfach vorkommen?|Nur die Kombination muss eindeutig sein.
کدام قاعده فقط تکرار جفت شخص و دوره را ممنوع می‌کند؟|PRIMARY KEY (person_id, kurs_id)|PRIMARY KEY (person_id)|PRIMARY KEY (kurs_id)|کدام مقدارها جداگانه می‌توانند تکرار شوند؟|فقط ترکیب دو شناسه باید یکتا باشد.
Which rule blocks duplicate person and course pairs while allowing each ID to repeat?|PRIMARY KEY (person_id, kurs_id)|PRIMARY KEY (person_id)|PRIMARY KEY (kurs_id)|Which values may repeat separately?|Only the combination must be unique.

CREATE TABLE|Eine neue Tabelle mit Spaltentypen anlegen.|Eine bislang fehlende Tabelle für Räume wird definiert.
ساخت جدول|تعریف جدول تازه و نوع ستون‌ها.|برای اولین بار جدول اتاق‌ها ساخته می‌شود.
CREATE TABLE|Define a new table and its column types.|The rooms table is defined for the first time.

ALTER TABLE|Die Struktur einer vorhandenen Tabelle ändern.|Ein Feld wird von 30 auf 80 Zeichen erweitert.
تغییر جدول|ویرایش ساختار جدول موجود.|طول یک فیلد از ۳۰ به ۸۰ حرف افزایش می‌یابد.
ALTER TABLE|Modify an existing table definition.|A field grows from 30 to 80 characters.

NOT NULL|Ein fehlender Wert ist unzulässig.|Jeder Kurs muss einen Wert im Titelfeld haben.
الزام مقدار|مقدار NULL پذیرفته نمی‌شود.|هر دوره باید در ستون عنوان یک مقدار داشته باشد.
NOT NULL|Disallow a missing value.|Every course must have a non-null title.

FOREIGN KEY|Verweise ungleich NULL müssen zum referenzierten Schlüssel passen.|Eine Anmeldung zu einem unbekannten Kurs wird abgelehnt.
کلید خارجی|مقدار غیر NULL باید در کلید مرجع وجود داشته باشد.|ثبت‌نام در دوره‌ای با شناسهٔ ناموجود رد می‌شود.
FOREIGN KEY|Require non-null references to match a referenced key.|Enrolment in an unknown course is rejected.

Index|Zusätzliche Suchstruktur mit Speicherbedarf und Aufwand beim Schreiben.|Eine große Tabelle soll schneller nach Namen durchsucht werden.
نمایه|ساختار کمکی جست‌وجو که فضا می‌گیرد و هزینهٔ نوشتن دارد.|جست‌وجوی نام در جدول بزرگ باید سریع‌تر شود.
Index|Search structure that costs space and extra work on writes.|A large table needs faster name lookups.
`);

add('pug/staat',['bpb','https://www.bpb.de/kurz-knapp/lexika/das-junge-politik-lexikon/321157/staat/'],`
Staat, Bund und Länder|Die Drei-Elemente-Lehre fragt nach dem Gebiet, den Staatsangehörigen und der öffentlichen Gewalt.|Ein Staat setzt verbindliche Regeln, organisiert öffentliche Aufgaben und schützt Rechte. In Deutschland teilen sich Bund und Länder die Zuständigkeiten. Über den Bundesrat wirken die Landesregierungen an der Gesetzgebung des Bundes mit.|Zwei Bundesländer haben unterschiedliche Schulferien. Das passt zum Bundesstaat, weil die Länder ihre Schulpolitik weitgehend selbst gestalten.|Alle Einwohner und alle Staatsangehörigen sind zwei verschiedene Gruppen. Ein Staatsangehöriger kann im Ausland wohnen.
دولت، فدراسیون و ایالت‌ها|برای شناخت دولت سه عنصر را بررسی می‌کنیم. قلمرو کجاست، چه کسانی تابعیت دارند و چه نهادی قدرت عمومی دارد؟|دولت قواعد الزام‌آور تعیین می‌کند، خدمات عمومی را سازمان می‌دهد و از حقوق مردم محافظت می‌کند. در آلمان مسئولیت‌ها بین دولت فدرال و ایالت‌ها تقسیم شده‌اند. دولت‌های ایالتی از طریق بوندسرات در قانون‌گذاری فدرال سهم دارند.|دو ایالت تعطیلات متفاوت دارند چون آموزش مدرسه‌ای تا حد زیادی در اختیار ایالت‌هاست.|ساکن بودن و تابعیت داشتن یکسان نیستند. یک شهروند ممکن است خارج از کشور زندگی کند.
State, federation and Länder|The three-element model identifies a state by territory, citizens and public authority.|A state establishes binding rules, organises public services and protects rights. Germany divides powers between federation and states. State governments participate in federal legislation through the Bundesrat.|Two states can have different school holidays because education is largely a state responsibility.|Residence and citizenship differ. A citizen may live abroad.

Welches Organ vertritt die Landesregierungen auf Bundesebene?|Bundesrat|Bundestag|Bundesversammlung|Die Länder entsenden Mitglieder ihrer Regierungen.
کدام نهاد نمایندهٔ دولت‌های ایالتی در سطح فدرال است؟|بوندسرات|بوندستاگ|مجمع فدرال|ایالت‌ها اعضای دولت خود را می‌فرستند.
Which body represents state governments at federal level?|Bundesrat|Bundestag|Federal Convention|States delegate members of their governments.

Wer gehört trotz Wohnsitz im Ausland zum deutschen Staatsvolk?|Deutsche Staatsangehörige|Alle früheren Besucher|Alle Deutschsprachigen|Welche rechtliche Bindung bleibt bestehen?|Der Wohnort allein bestimmt die Zugehörigkeit nicht.
چه کسی با وجود اقامت در خارج شهروند آلمان می‌ماند؟|دارندهٔ تابعیت آلمان|هر بازدیدکنندهٔ قبلی|هر آلمانی‌زبان|کدام پیوند رسمی باقی مانده؟|محل زندگی به تنهایی تعیین‌کننده نیست.
Who remains a German citizen while living abroad?|A German national|Every former visitor|Every German speaker|What formal link remains?|Residence alone does not determine nationality.

Staatsgebiet|Räumlicher Bereich eines Staates.|Eine Karte zeigt die Grenzen des Landes.
قلمرو|محدودهٔ جغرافیایی کشور.|نقشه مرزهای کشور را نشان می‌دهد.
Territory|Geographical extent of a state.|A map marks the national borders.

Staatsvolk|Gesamtheit der Staatsangehörigen.|Eine Statistik erfasst alle Bürger einschließlich der im Ausland lebenden.
مجموع شهروندان|تمام افراد دارای تابعیت کشور.|آمار همهٔ شهروندان حتی مقیمان خارج را می‌شمارد.
Citizenry|All nationals of a state.|A count includes citizens living abroad.

Staatsgewalt|Befugnis, verbindliche Entscheidungen zu treffen und durchzusetzen.|Eine Behörde setzt einen rechtmäßigen Bescheid durch.
قدرت عمومی|اختیار تصمیم‌گیری الزام‌آور و اجرای آن.|اداره تصمیم قانونی خود را اجرا می‌کند.
Public authority|Power to make and enforce binding decisions.|An agency enforces a valid order.

Föderalismus|Verteilung staatlicher Zuständigkeiten auf Bund und Länder.|Bayern gestaltet den eigenen Lehrplan.
فدرالیسم|تقسیم صلاحیت بین دولت فدرال و ایالت‌ها.|بایرن برنامهٔ آموزشی خودش را تعیین می‌کند.
Federalism|Allocation of powers between federation and states.|Bavaria sets its own curriculum.

Bundesrat|Organ der Länder für die Mitwirkung auf Bundesebene.|Mitglieder der Landesregierungen stimmen über ein Bundesgesetz ab.
بوندسرات|نهاد مشارکت ایالت‌ها در سطح فدرال.|اعضای دولت‌های ایالتی دربارهٔ یک قانون فدرال رأی می‌دهند.
Bundesrat|Body through which states participate at federal level.|State government delegates vote on federal legislation.
`);
add('pug/rechte',['United Nations','https://www.un.org/en/about-us/universal-declaration-of-human-rights'],`
Menschenrechte und Grundrechte|Menschenrechte stehen jedem Menschen zu. Grundrechte sind in einer Verfassung garantierte Rechte, die in Deutschland die Staatsgewalt binden.|Beschreibe zuerst den Vorgang. Frage dann, welche Freiheit betroffen ist und wer handelt. Unterscheide die Allgemeine Erklärung der Menschenrechte von 1948 vom deutschen Grundgesetz von 1949. Prüfe bei Eingriffen die Gründe.|Eine Zeitung kritisiert die Regierung. Der Staat verbietet die Veröffentlichung. Betroffen sind Meinungs- und Pressefreiheit. Für eine Bewertung brauchst du auch die Begründung des Verbots.|Ein betroffenes Recht allein beweist noch keine Verletzung. Prüfe den konkreten Eingriff.
حقوق بشر و حقوق بنیادی|حقوق بشر به هر انسان تعلق دارد. حقوق بنیادی در قانون اساسی تضمین شده‌اند و در آلمان قدرت دولت را محدود می‌کنند.|اول رویداد را شرح بده. بعد مشخص کن چه کسی اقدام کرده و کدام آزادی تحت تأثیر است. اعلامیهٔ جهانی حقوق بشر ۱۹۴۸ و قانون اساسی آلمان ۱۹۴۹ دو سند جداگانه‌اند. دلیل محدودیت را بررسی کن.|روزنامه‌ای از دولت انتقاد می‌کند و دولت نشر آن را ممنوع می‌کند. آزادی بیان و مطبوعات مطرح است. برای ارزیابی، دلیل ممنوعیت را هم بررسی کن.|مطرح‌بودن یک حق به تنهایی نقض آن را ثابت نمی‌کند. جزئیات را بررسی کن.
Human rights and fundamental rights|Human rights belong to everyone. Fundamental rights are constitutional guarantees that bind public authorities in Germany.|Describe the event, identify the actor and name the freedom affected. Distinguish the 1948 Universal Declaration of Human Rights from Germany’s 1949 Basic Law. Examine the reasons for any restriction.|A newspaper criticises the government. The state blocks publication. Freedom of expression and press freedom are at stake. Assess the reasons for the ban too.|Identifying a right does not by itself prove a violation. Examine the specific restriction.

Welches Dokument verabschiedete die UN 1948?|Allgemeine Erklärung der Menschenrechte|Grundgesetz|Weimarer Verfassung|Die Erklärung formuliert einen weltweiten Maßstab.
سازمان ملل در ۱۹۴۸ کدام سند را تصویب کرد؟|اعلامیهٔ جهانی حقوق بشر|قانون اساسی آلمان|قانون اساسی وایمار|اعلامیه معیاری جهانی برای حقوق بشر تعیین می‌کند.
What did the UN adopt in 1948?|Universal Declaration of Human Rights|Basic Law|Weimar Constitution|The declaration sets a worldwide standard.

Was fehlt für die Bewertung eines staatlichen Verbots nach Benennung des Rechts?|Grund und Umstände|Farbe des Papiers|Zahl der Buchstaben|Was erklärt die Entscheidung?|Erst der konkrete Kontext erlaubt eine Bewertung.
بعد از تعیین حق برای ارزیابی ممنوعیت دولتی چه لازم است؟|دلیل و شرایط|رنگ کاغذ|تعداد حروف|چه چیزی تصمیم را توضیح می‌دهد؟|ارزیابی به شرایط واقعی بستگی دارد.
After naming the right, what helps assess a state ban?|Grounds and circumstances|Paper colour|Letter count|What explains the decision?|Assessment requires the actual context.

Menschenwürde|Jeder Mensch besitzt einen eigenen Wert.|Eine Behörde behandelt Menschen wie bloße Gegenstände.
کرامت انسانی|هر فرد ارزش ذاتی دارد.|یک اداره با افراد مانند اشیا رفتار می‌کند.
Human dignity|Every person has inherent worth.|Officials treat people as mere objects.

Gleichheit|Gleiche Fälle verlangen gleiche Behandlung ohne willkürliche Unterschiede.|Gleich qualifizierte Personen werden allein wegen ihrer Herkunft unterschiedlich behandelt.
برابری|موارد مشابه نباید خودسرانه متفاوت بررسی شوند.|با دو فرد هم‌صلاحیت فقط به دلیل تبارشان متفاوت رفتار می‌شود.
Equality|Comparable cases deserve equal treatment without arbitrary distinctions.|Equally qualified people face different treatment solely because of ancestry.

Versammlungsfreiheit|Sich friedlich mit anderen versammeln.|Eine Gruppe plant eine friedliche Kundgebung.
آزادی تجمع|حق گردهمایی مسالمت‌آمیز.|گروهی تجمع آرامی برنامه‌ریزی می‌کند.
Freedom of assembly|Gather peacefully with others.|A group plans a peaceful rally.

Pressefreiheit|Unabhängig journalistisch berichten und veröffentlichen.|Eine Redaktion soll nur genehmigte Berichte drucken.
آزادی مطبوعات|گزارش و انتشار مستقل خبر.|از تحریریه خواسته می‌شود فقط مطالب تأییدشده منتشر کند.
Press freedom|Report and publish independently.|Editors are told to print only approved stories.

Religionsfreiheit|Den eigenen Glauben frei wählen und ausüben.|Eine Person soll gegen ihren Willen eine Religion annehmen.
آزادی دین|حق انتخاب و پیروی آزادانه از باور.|کسی را به پذیرش دین مجبور می‌کنند.
Freedom of religion|Choose and practise a faith freely.|A person is pressured to adopt a religion.
`);

add('pug/weimar',['bpb','https://www.bpb.de/themen/menschenrechte/grundgesetz-einfuehrung/541675/kurzgefasst-auszug-aus-der-deutschen-verfassung-vom-11-august-1919/'],`
Weimar und das Grundgesetz|Die Weimarer Verfassung von 1919 verband ein gewähltes Parlament mit einem direkt gewählten Präsidenten mit weitreichenden Befugnissen.|Das Volk wählte den Reichstag für vier und den Reichspräsidenten für sieben Jahre. Der Präsident ernannte den Kanzler. Die Regierung brauchte das Vertrauen des Reichstags. Heute wählt der Bundestag den Bundeskanzler und die Bundesversammlung den Bundespräsidenten.|In einer schweren Krise konnte der Reichspräsident nach Artikel 48 Maßnahmen anordnen. Der Reichstag konnte ihre Aufhebung verlangen. So erkennt man im Schaubild sowohl Macht als auch Kontrolle.|Direkte Wahl und Ernennung unterscheiden sich. Der Reichskanzler wurde nicht direkt vom Volk gewählt.
وایمار و قانون اساسی امروز|قانون اساسی وایمار در ۱۹۱۹ پارلمان انتخابی را با رئیس‌جمهوری دارای اختیارات گسترده و منتخب مستقیم مردم ترکیب کرد.|مردم رایشتاگ را برای چهار سال و رئیس‌جمهور را برای هفت سال انتخاب می‌کردند. رئیس‌جمهور صدراعظم را منصوب می‌کرد. دولت به اعتماد پارلمان نیاز داشت. امروز بوندستاگ صدراعظم و مجمع فدرال رئیس‌جمهور را انتخاب می‌کند.|در بحران شدید رئیس‌جمهور طبق مادهٔ ۴۸ می‌توانست اقدام اضطراری انجام دهد. رایشتاگ می‌توانست لغو آن را بخواهد. در نمودار هم اختیار و هم نظارت را مشخص کن.|انتخاب مستقیم با انتصاب فرق دارد. مردم صدراعظم وایمار را مستقیم انتخاب نمی‌کردند.
Weimar and the Basic Law|The Weimar Constitution of 1919 combined an elected parliament with a powerful directly elected president.|Voters elected the Reichstag for four years and the president for seven. The president appointed the chancellor. Ministers needed parliamentary confidence. Today the Bundestag elects the chancellor and the Federal Convention elects the president.|In a severe crisis the president could take emergency measures under Article 48. The Reichstag could demand their repeal. Mark both power and oversight on a diagram.|Appointment differs from direct election. Voters did not elect the Weimar chancellor directly.

Wer ernannte den Reichskanzler in Weimar?|Reichspräsident|Bundesrat|Bundestag|Das Staatsoberhaupt ernannte den Kanzler.
چه کسی صدراعظم وایمار را منصوب می‌کرد؟|رئیس‌جمهور رایش|بوندسرات|بوندستاگ|رئیس کشور صدراعظم را منصوب می‌کرد.
Who appointed the Weimar chancellor?|Reich president|Bundesrat|Bundestag|The head of state appointed the chancellor.

Wie viel länger war die reguläre Amtszeit des Reichspräsidenten als die Wahlperiode des Reichstags?|3 Jahre|4 Jahre|7 Jahre|Vergleiche beide Zeiträume.|Sieben minus vier ergibt drei.
دورهٔ عادی رئیس‌جمهور وایمار چند سال از دورهٔ پارلمان بلندتر بود؟|۳ سال|۴ سال|۷ سال|دو دوره را مقایسه کن.|هفت منهای چهار برابر سه است.
How much longer was the Weimar presidential term than the regular parliamentary term?|3 years|4 years|7 years|Compare both periods.|Seven minus four equals three.

Reichstag|Gewähltes Parlament der Weimarer Republik.|Abgeordnete beraten 1925 ein Reichsgesetz.
رایشتاگ|پارلمان انتخابی جمهوری وایمار.|نمایندگان در ۱۹۲۵ یک قانون را بررسی می‌کنند.
Reichstag|Elected parliament of the Weimar Republic.|Deputies debate national legislation in 1925.

Reichspräsident|Direkt gewähltes Staatsoberhaupt der Weimarer Republik.|Die Bevölkerung wählt das Staatsoberhaupt für sieben Jahre.
رئیس‌جمهور رایش|رئیس کشور وایمار با رأی مستقیم.|مردم رئیس کشور را برای هفت سال برمی‌گزینند.
Reich president|Directly elected head of state in Weimar.|Voters choose a head of state for seven years.

Reichsregierung|Reichskanzler und Reichsminister zusammen.|Kanzler und Minister beraten 1926 gemeinsam.
دولت رایش|مجموع صدراعظم و وزیران رایش.|صدراعظم و وزیران در ۱۹۲۶ جلسه دارند.
Reich government|The Weimar chancellor and ministers together.|The chancellor and ministers meet in 1926.

Artikel 48 WRV|Regelung zu Notbefugnissen in der Weimarer Verfassung.|In einer schweren Krise werden Notmaßnahmen angeordnet.
مادهٔ ۴۸ وایمار|قاعدهٔ اختیارات اضطراری در وایمار.|در بحرانی شدید اقدامات اضطراری دستور داده می‌شود.
Weimar Article 48|Provision for emergency powers under Weimar.|Emergency measures are ordered during a severe crisis.

Bundesversammlung|Gremium zur Wahl des Bundespräsidenten.|Heute wählen Bundestagsmitglieder und Vertreter der Länder das Staatsoberhaupt.
مجمع فدرال|مجمع انتخاب رئیس‌جمهور آلمان امروز.|نمایندگان بوندستاگ و ایالت‌ها رئیس کشور را برمی‌گزینند.
Federal Convention|Body electing Germany’s federal president.|Today Bundestag members and state delegates elect the head of state.
`);
add('it-technik/schutzziele',['BSI','https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/Hilfsmittel/Extern/Diplomarbeiten/Fluchs_MA_Profil.pdf'],`
Schutzbedarf einer CAD-Station|Der Schutzbedarf beschreibt, wie schwer ein Schaden für den Betrieb wäre. Bewerte Vertraulichkeit, Integrität und Verfügbarkeit getrennt.|Nenne zuerst das betroffene Objekt. Überlege dann für jedes Schutzziel, was bei einem Ausfall, einer unerlaubten Änderung oder einer Offenlegung passieren würde. Begründe jede Einstufung mit den Folgen.|Eine geheime Zeichnung gelangt an die Konkurrenz. Das betrifft die Vertraulichkeit. Ein falsches Bohrmaß verursacht Ausschuss und betrifft die Integrität. Kann niemand die Datei öffnen, fehlt Verfügbarkeit.|Eine Ersatzstation hilft bei einem Ausfall. Sie verhindert keine falschen Maße in der gespeicherten Zeichnung.
نیاز حفاظتی ایستگاه CAD|نیاز حفاظتی نشان می‌دهد آسیب به شرکت چقدر جدی خواهد بود. محرمانگی، تمامیت و دسترس‌پذیری را جدا ارزیابی کن.|اول دارایی را مشخص کن. سپس پیامد توقف، تغییر غیرمجاز یا افشا را بررسی کن. برای هر درجهٔ حفاظتی یک پیامد واقعی بنویس.|رسیدن نقشهٔ محرمانه به رقیب مشکل محرمانگی است. تغییر اشتباه اندازهٔ سوراخ قطعه را خراب می‌کند و مربوط به تمامیت است. اگر هیچ‌کس نتواند فایل را باز کند، دسترس‌پذیری مختل شده است.|رایانهٔ جایگزین هنگام خرابی کمک می‌کند اما اندازهٔ غلط داخل فایل را درست نمی‌کند.
Protection needs of a CAD workstation|Protection needs reflect the potential impact of harm. Assess confidentiality, integrity and availability separately.|Identify the asset. Consider the consequences of downtime, unauthorised modification and disclosure. Justify each rating with a specific consequence.|A competitor receives a secret design, affecting confidentiality. A wrong drilling dimension causes scrap, affecting integrity. If nobody can open the file, availability is lost.|A spare workstation helps with downtime but cannot correct a wrong measurement in the stored drawing.

Eine Zeichnung ist lesbar, aber ein Maß wurde verfälscht. Was leidet direkt?|Integrität|Verfügbarkeit|Vertraulichkeit|Der Inhalt ist nicht mehr korrekt.
نقشه باز می‌شود ولی اندازه دست‌کاری شده است. کدام هدف مستقیم آسیب دیده؟|تمامیت|دسترس‌پذیری|محرمانگی|محتوا دیگر درست نیست.
A drawing opens but a dimension was altered incorrectly. What is directly affected?|Integrity|Availability|Confidentiality|The content is no longer accurate.

Welche Angabe begründet hohen Schutzbedarf bei Verfügbarkeit?|Stillstand der Fertigung bei Ausfall|Große Bildschirmdiagonale|Dunkles Gehäuse|Was kostet die Unterbrechung?|Ein Ausfall stoppt die Produktion und verursacht Verluste.
چه چیزی اهمیت دسترس‌پذیری را توجیه می‌کند؟|توقف تولید هنگام خرابی|بزرگی نمایشگر|رنگ تیرهٔ بدنه|قطعی چه هزینه‌ای دارد؟|خرابی تولید را متوقف و زیان ایجاد می‌کند.
What justifies high availability needs?|Downtime stops manufacturing|Large display|Dark case|Consider the cost of interruption.|A failure stops production and causes losses.

Vertraulichkeit|Informationen bleiben auf Berechtigte beschränkt.|Ein fremdes Unternehmen liest interne Pläne.
محرمانگی|اطلاعات فقط در اختیار افراد مجاز است.|شرکت دیگری نقشه‌های داخلی را می‌خواند.
Confidentiality|Only authorised people can access information.|An outside firm reads internal plans.

Integrität|Informationen bleiben korrekt und unverfälscht.|Eine Datei enthält nach einem Speicherfehler falsche Werte.
تمامیت|داده‌ها درست و بدون تحریف می‌مانند.|پس از خطای ذخیره‌سازی عددهای غلط در فایل دیده می‌شوند.
Integrity|Information remains correct and uncorrupted.|A storage error introduces wrong values.

Verfügbarkeit|Ein Dienst ist zum benötigten Zeitpunkt nutzbar.|Der Server ist während der Schicht nicht erreichbar.
دسترس‌پذیری|خدمت در زمان نیاز قابل استفاده است.|سرور در زمان شیفت در دسترس نیست.
Availability|A service is usable when needed.|The server is unreachable during a shift.

Datenschutz|Schutz von Menschen beim Umgang mit personenbezogenen Daten.|Die Personalabteilung prüft, wozu sie private Anschriften benötigt.
حفاظت از اطلاعات شخصی|محافظت از افراد هنگام پردازش اطلاعات شخصی.|منابع انسانی دلیل نیاز به نشانی خانه را بررسی می‌کند.
Data privacy|Protect people when processing personal information.|HR reviews why it needs home addresses.

Datensicherheit|Technische und organisatorische Maßnahmen zum Schutz von Daten.|Ein Team testet Sicherungen für technische Zeichnungen ohne Personenbezug.
امنیت داده|تدابیر فنی و سازمانی برای حفاظت از داده‌ها.|تیم نسخه‌های پشتیبان نقشه‌های بدون اطلاعات شخصی را آزمایش می‌کند.
Data security|Technical and organisational measures to protect data.|A team tests backups of drawings containing no personal information.
`);
})();
