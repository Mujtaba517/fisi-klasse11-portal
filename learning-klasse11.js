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

// Parallel lesson sections. Calculations and SQL are shared across languages.
(() => {
 function expand(id, ...steps) {
  const lesson=REVISED[id];
  ['de','fa','en'].forEach((lang,i)=>{
   const l=lesson[lang];
   if(!l)return;
   l.sections??=[];
   for(const step of steps){
    const [title,body]=step[i].split('|');
    const data=step[3];
    if(!title||!body)throw Error('Missing lesson step '+id+' '+lang);
    const section={title,body};
    if(typeof data==='string')section.code=data;
    else if(data)section.table=data.map(row=>row.map(cell=>Array.isArray(cell)?cell[i]:cell));
    l.sections.push(section);
   }
  });
 }
 expand('aeup/ddl',
 ['Welche Aufgabe hat SQL?|Ein Schulsekretariat will wissen, wer welchen Kurs besucht. Eine Tabelle beschreibt Personen, eine zweite die Kurse. Eine dritte speichert die Anmeldungen. Bevor du die ersten Namen eintragen kannst, musst du festlegen, welche Spalten erlaubt sind und wie die Tabellen zusammenhängen.',
 'چرا SQL لازم است؟|دفتر مکتب می‌خواهد بداند هر شاگرد در کدام دوره ثبت‌نام کرده است. یک جدول برای اشخاص و یکی برای دوره‌ها می‌سازیم. جدول سوم ارتباط این دو را ثبت می‌کند. پیش از ورود اولین نام باید تعیین کنیم چه ستون‌هایی مجازند و جدول‌ها چطور به هم وصل می‌شوند.',
 'Why use SQL?|A school wants to know who attends each course. Store people and courses separately. A third table records enrolments. Before entering names, decide which columns are allowed and how the tables relate.',
 [[['Bereich','بخش','Group'],['Aufgabe','وظیفه','Purpose'],['Beispiel','مثال','Example']],
 ['DDL',['Struktur definieren','تعریف ساختار','Define structure'],'CREATE, ALTER, DROP'],
 ['DML',['Daten ändern','تغییر داده‌ها','Change records'],'INSERT, UPDATE, DELETE'],
 ['DCL',['Rechte verwalten','مدیریت مجوزها','Manage privileges'],'GRANT, REVOKE'],
 ['TCL',['Transaktion abschließen oder zurücknehmen','ثبت یا لغو تراکنش','Commit or undo a transaction'],'COMMIT, ROLLBACK']]],
 ['1 · Datenbank und Spaltentypen|Arbeite in einer neuen Übungsdatenbank. USE bestimmt, wo die folgenden Tabellen entstehen. INT zählt ganze Zahlen, VARCHAR(80) speichert bis zu 80 Zeichen, CHAR(2) passt zu festen Codes. Für ein Datum nimm DATE und für Preise DECIMAL(7,2), also sieben Stellen insgesamt, davon zwei nach dem Komma. FLOAT arbeitet dagegen mit Näherungen.',
 '۱ · ساخت پایگاه و انتخاب نوع داده|در یک پایگاه تمرینی تازه کار کن. USE تعیین می‌کند جدول‌های بعدی کجا ساخته شوند. INT عدد صحیح و VARCHAR(80) متن تا ۸۰ حرف را نگه می‌دارد. CHAR(2) برای کد ثابت دوحرفی مناسب است. برای تاریخ DATE و برای قیمت DECIMAL(7,2) بگیر، یعنی هفت رقم در مجموع که دو رقم آن اعشاری است. FLOAT مقدار تقریبی ذخیره می‌کند.',
 '1 · Database and types|Use a fresh practice database. USE selects where tables are created. INT holds whole numbers, VARCHAR(80) up to 80 characters and CHAR(2) a fixed-length code. Choose DATE for dates and DECIMAL(7,2) for prices with seven digits in total, two after the decimal point. FLOAT is approximate.',
 `CREATE DATABASE schulprojekt;
USE schulprojekt;
CREATE TABLE person (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  email VARCHAR(120) UNIQUE
);`],
 ['2 · Wie prüft die Datenbank Eingaben?|PRIMARY KEY identifiziert eine Zeile eindeutig. AUTO_INCREMENT erzeugt die Nummer. UNIQUE verhindert doppelte eingetragene E-Mail-Adressen. NOT NULL verbietet NULL, lässt bei Text aber eine leere Zeichenfolge zu. DEFAULT setzt bei ausgelassener Spalte einen Vorgabewert. CHECK prüft eine Bedingung. Ohne Angabe entstehen hier 20 Plätze, bei 0 lehnt MySQL 8.4 den Datensatz ab.',
 '۲ · بانک اطلاعاتی چه چیز را کنترل می‌کند؟|PRIMARY KEY هر سطر را یکتا می‌کند. AUTO_INCREMENT شماره می‌سازد. UNIQUE ایمیل تکراری را رد می‌کند. NOT NULL مقدار NULL را نمی‌پذیرد ولی رشتهٔ خالی را منع نمی‌کند. اگر مقدار ستون را وارد نکنی DEFAULT مقدار پیش‌فرض می‌دهد. CHECK شرط را می‌سنجد. در مثال زیر اگر ظرفیت را ننویسی ۲۰ می‌شود، اما MySQL 8.4 عدد صفر را رد می‌کند.',
 '2 · Validating input|PRIMARY KEY identifies one row and AUTO_INCREMENT supplies its number. UNIQUE blocks duplicate email values. NOT NULL rules out NULL but still allows an empty string. DEFAULT supplies an omitted value. CHECK evaluates a condition. Omitting capacity gives 20 places. MySQL 8.4 rejects zero.',
 `CREATE TABLE kurs (
  id INT PRIMARY KEY,
  titel VARCHAR(80) NOT NULL,
  plaetze INT NOT NULL DEFAULT 20,
  CHECK (plaetze > 0)
);`],
 ['3 · Viele Personen, viele Kurse|Jeder Fremdschlüssel verweist auf eine vorhandene ID. Die beiden Spalten bilden gemeinsam den Primärschlüssel. So sind (1,7) und (1,8) erlaubt, sofern die Kurse existieren. Dieselbe Anmeldung (1,7) zweimal wäre ein Fehler. Ein Primärschlüssel nur auf person_id würde die zweite Anmeldung fälschlich sperren.',
 '۳ · چند شاگرد و چند دوره|هر کلید خارجی به شناسه‌ای موجود ارجاع می‌دهد. دو ستون با هم کلید اصلی را تشکیل می‌دهند. در صورت وجود دوره‌ها، جفت‌های ‎(1,7)‎ و ‎(1,8)‎ مجازند، ولی ‎(1,7)‎ دوبار پذیرفته نمی‌شود. اگر تنها person_id کلید اصلی باشد شاگرد نمی‌تواند در دورهٔ دوم ثبت‌نام کند.',
 '3 · Many people and many courses|Each foreign key must refer to an existing ID. The pair is the primary key. Given both courses, (1,7) and (1,8) are valid, but repeating (1,7) fails. Making person_id alone the primary key would prevent a second enrolment.',
 `CREATE TABLE anmeldung (
  person_id INT,
  kurs_id INT,
  PRIMARY KEY (person_id, kurs_id),
  CONSTRAINT fk_person FOREIGN KEY (person_id)
    REFERENCES person(id),
  CONSTRAINT fk_kurs FOREIGN KEY (kurs_id)
    REFERENCES kurs(id)
);`],
 ['4 · Ergebnis kontrollieren|Lege zuerst die Person und den Kurs an. Erst dann kennt die Datenbank beide IDs. Der erste JOIN sucht den Namen zur Person, der zweite den Titel zur Kursnummer. Die Ausgabe ist Mina, Netzwerke, 20. Fehlt Kurs 7, scheitert bereits das Eintragen der Anmeldung.',
 '۴ · آزمایش نتیجه|اول شخص و دوره را بساز تا هر دو شناسه وجود داشته باشند. JOIN اول نام را از روی شمارهٔ شخص و JOIN دوم عنوان را از روی شمارهٔ دوره می‌یابد. خروجی یک سطر با Mina، عنوان Netzwerke و ظرفیت ۲۰ است. اگر دورهٔ ۷ موجود نباشد ثبت‌نام از همان ابتدا رد می‌شود.',
 '4 · Check the result|Create the person and course first so both IDs exist. The first JOIN retrieves the name and the second the course title. Expect one row with Mina, Netzwerke and 20. Without course 7 the enrolment insert would fail.',
 `INSERT INTO person (name) VALUES ('Mina');
INSERT INTO kurs (id, titel) VALUES (7, 'Netzwerke');
INSERT INTO anmeldung VALUES (1, 7);
SELECT p.name, k.titel, k.plaetze
FROM anmeldung a
JOIN person p ON p.id = a.person_id
JOIN kurs k ON k.id = a.kurs_id;`],
 ['5 · Eine Tabelle nachträglich ändern|ADD ergänzt eine Spalte. MODIFY ändert ihre Definition. Gib dabei alle gewünschten Eigenschaften erneut an. RENAME COLUMN ändert nur den Namen. Mit SHOW CREATE TABLE prüfst du anschließend Typen und die Namen der Fremdschlüssel. Einen Index auf name nutzt die Datenbank eventuell bei häufigen Suchen. Er kostet Speicher und muss beim Schreiben gepflegt werden.',
 '۵ · تغییر جدول موجود|ADD ستون اضافه می‌کند. MODIFY تعریف ستون را تغییر می‌دهد، پس ویژگی‌هایی را که باید بمانند دوباره بنویس. RENAME COLUMN فقط نام را عوض می‌کند. با SHOW CREATE TABLE نام دقیق قیدها را ببین. نمایهٔ روی نام می‌تواند جست‌وجو را سریع کند اما فضا می‌گیرد و با نوشتن داده باید به‌روز شود.',
 '5 · Change an existing table|ADD creates a column. MODIFY changes its definition, so repeat attributes you want to keep. RENAME COLUMN changes the name. SHOW CREATE TABLE displays constraint names. A name index can speed up searches but costs storage and work on writes.',
 `ALTER TABLE kurs ADD raum VARCHAR(12);
ALTER TABLE kurs MODIFY raum VARCHAR(24);
ALTER TABLE kurs RENAME COLUMN raum TO ort;
SHOW CREATE TABLE anmeldung;
CREATE INDEX idx_name ON person(name);`],
 ['6 · Was darf gelöscht werden?|DELETE entfernt ausgewählte Zeilen, DROP TABLE die Tabellenstruktur samt Inhalt und DROP DATABASE die ganze Datenbank. Soll eine referenzierende Spalte weg, prüfe zuerst Fremdschlüssel, Indizes und Primärschlüssel. Hier gehört kurs_id auch zum gemeinsamen Schlüssel. Nur fk_kurs zu entfernen würde die Zuordnung ungeschützt lassen. Plane erst, wie die Anmeldungen erhalten bleiben.',
 '۶ · حذف چه پیامدی دارد؟|DELETE سطرهای انتخابی را حذف می‌کند، DROP TABLE کل جدول همراه داده‌ها و DROP DATABASE تمام پایگاه را. پیش از حذف یک ستون وابسته، کلید خارجی، نمایه و کلید اصلی را بشناس. اینجا kurs_id بخشی از کلید اصلی هم هست. حذف قید fk_kurs به‌تنهایی کنترل ارجاع را از بین می‌برد. اول مشخص کن ثبت‌نام‌های قبلی چطور حفظ می‌شوند.',
 '6 · What would deletion remove?|DELETE removes selected rows, DROP TABLE removes a table and its data, and DROP DATABASE removes the whole database. Before dropping a referencing column, inspect foreign keys, indexes and the primary key. Here kurs_id also belongs to the composite key. Removing fk_kurs alone would leave references unchecked. Plan how to preserve enrolments first.']
 );
 expand('it-systeme/vlsm',
  ["1 · Warum verschiedene Masken?|Vier Standorte benötigen 38, 26, 25 und 2 nutzbare Adressen, einschließlich Router. Bei einer einzigen Maske müsste jeder Standort Platz für 38 Geräte haben. Vier /26 würden das ganze /24 verbrauchen. Mit VLSM passt du die Maske an jede einzelne Anforderung an.","۱ · چرا ماسک‌های مختلف؟|چهار شعبه با احتساب روتر به ۳۸، ۲۶، ۲۵ و ۲ آدرس قابل استفاده نیاز دارند. اگر ماسک یکسان باشد باید حتی برای شعبهٔ دو دستگاهی جا برای ۳۸ دستگاه بگذاری. چهار بلوک ‎/26‎ تمام شبکهٔ ‎/24‎ را مصرف می‌کند. در VLSM برای هر شعبه ماسک متناسب انتخاب می‌کنی.","1 · Why different masks?|Four offices need 38, 26, 25 and 2 usable addresses including routers. A single mask would have to fit 38 hosts even at the smallest office. Four /26 blocks consume a whole /24. VLSM lets each office use the smallest suitable block."],
  ["2 · Das Präfix berechnen|Für 38 Geräte reichen fünf Hostbits nicht. 2⁵ ergibt 32 Adressen, davon 30 nutzbar. Mit sechs Bits erhältst du 64, davon 62 nutzbar. 32 minus 6 ergibt /26. Die letzten sechs Bits der Maske sind null. Das letzte Oktett 11000000 entspricht 128 + 64 = 192.","۲ · محاسبهٔ پیشوند|پنج بیت برای ۳۸ دستگاه کافی نیست. دو به توان پنج برابر ۳۲ است و پس از کنار گذاشتن آدرس شبکه و پخش فقط ۳۰ آدرس می‌ماند. شش بیت ۶۴ آدرس می‌دهد که ۶۲ تای آن قابل استفاده است. از ۳۲ بیت، ۶ بیت را کم کن تا ‎/26‎ به دست آید. در بایت آخر ماسک، ‎11000000‎ برابر ۱۲۸ به اضافهٔ ۶۴ یعنی ۱۹۲ است.","2 · Calculate the prefix|Five host bits give 32 addresses and only 30 usable hosts. Six give 64 and 62 usable. Subtract 6 from 32 to get /26. The last six mask bits are zero, so the final octet is 11000000, or 128 + 64 = 192.",[[["Bedarf","نیاز","Demand"],["Block","بلوک","Block"],"CIDR",["Maske","ماسک","Mask"]],["38","64","/26","255.255.255.192"],["26 / 25","32","/27","255.255.255.224"],["2","4","/30","255.255.255.252"]]],
  ["3 · Den Adressplan lesen|Wir nehmen 192.168.10.0/24. Die Tabelle zeigt das letzte Oktett. Vergib zuerst den größten Block. Der Broadcast ist Start plus Blockgröße minus eins. Die erste und letzte nutzbare Adresse liegen jeweils einen Schritt innerhalb dieser Grenzen.","۳ · خواندن جدول آدرس‌ها|شبکهٔ پایه ‎192.168.10.0/24‎ است. جدول فقط عدد آخر آدرس را نشان می‌دهد. از بزرگ‌ترین بلوک شروع کن. برای پخش، اندازهٔ بلوک را به شروع اضافه و یک واحد کم کن. اولین آدرس قابل استفاده یکی بعد از شروع و آخرین آن یکی قبل از پخش است.","3 · Read the address plan|Start with 192.168.10.0/24. The table shows only the final octet. Place the largest block first. Broadcast equals start plus block size minus one. The usable range starts one above the network address and ends one below broadcast.",[[["Bedarf","نیاز","Demand"],["Netz","شبکه","Network"],["Hosts","میزبان‌ها","Hosts"],["Broadcast","پخش","Broadcast"]],["38",".0/26",".1 – .62",".63"],["26",".64/27",".65 – .94",".95"],["25",".96/27",".97 – .126",".127"],["2",".128/30",".129 – .130",".131"]]],
  ["4 · Warum beginnt das kleine Netz bei 128?|Die dritte Zuteilung endet bei 96 + 32 − 1 = 127. 128 ist durch 4 teilbar und damit ein gültiger /30-Start. 129 und 130 sind Hosts, 131 ist Broadcast. Frei bleiben 256 − 132 = 124 Adressen. Der freie Rest ist kein einzelner CIDR-Block, denn 124 ist keine Zweierpotenz.","۴ · چرا شعبهٔ کوچک از ۱۲۸ آغاز می‌شود؟|بلوک سوم از ۹۶ شروع می‌شود و ۳۲ آدرس دارد، پس در ۱۲۷ تمام می‌شود. عدد ۱۲۸ بر ۴ بخش‌پذیر است و شروع درست ‎/30‎ است. ۱۲۹ و ۱۳۰ برای دستگاه‌ها و ۱۳۱ برای پخش است. از ۲۵۶ آدرس، ۱۳۲ مصرف شده و ۱۲۴ مانده است. چون ۱۲۴ توان دو نیست آن را نمی‌توان یک بلوک CIDR نوشت.","4 · Why start the small network at 128?|The third block ends at 96 + 32 − 1 = 127. Since 128 is divisible by 4, it starts a valid /30. Hosts use 129 and 130, with broadcast at 131. This leaves 256 − 132 = 124 addresses. They cannot form a single CIDR block because 124 is not a power of two."],
  ["5 · Über die Oktettgrenze hinaus|Für 10.158.0.0/21 sind elf Hostbits frei. Die Maske ist 255.255.248.0. Der Sprung im dritten Oktett beträgt 256 − 248 = 8. Das nächste Netz beginnt bei 10.158.8.0, also liegt der Broadcast bei 10.158.7.255. Zwischen 10.158.0.1 und 10.158.7.254 liegen einschließlich beider Grenzen 2046 Hostadressen.","۵ · وقتی شبکه از یک بایت بزرگ‌تر است|در ‎10.158.0.0/21‎ یازده بیت میزبان داریم. ماسک ‎255.255.248.0‎ است. در بایت سوم ۲۴۸ را از ۲۵۶ کم کن. فاصلهٔ دو شبکه ۸ است، پس شروع بعدی ‎10.158.8.0‎ و پخش فعلی ‎10.158.7.255‎ می‌شود. از ‎10.158.0.1‎ تا ‎10.158.7.254‎ در مجموع ۲۰۴۶ آدرس قابل استفاده داریم.","5 · Crossing an octet boundary|10.158.0.0/21 leaves eleven host bits. Its mask is 255.255.248.0. The third octet advances by 256 − 248 = 8. The next network begins at 10.158.8.0 so broadcast is 10.158.7.255. There are 2046 usable addresses from 10.158.0.1 through 10.158.7.254."]
 );
 expand('it-systeme/ospf',
  ["1 · Woher kommt die Karte?|Ein Router kennt zunächst seine eigenen Verbindungen. OSPF-Router entdecken Nachbarn über Hello-Pakete und verbreiten Angaben zu ihren Links in Link-State Advertisements (LSA). Jeder Router sammelt diese Angaben in einer Datenbank seiner Area. Aus derselben Karte berechnet jeder Router seinen eigenen Baum mit sich selbst als Wurzel.","۱ · نقشهٔ شبکه از کجا می‌آید؟|روتر در آغاز فقط اتصال‌های خودش را می‌شناسد. روترهای OSPF با بسته‌های Hello همسایه‌ها را پیدا می‌کنند و وضعیت پیوندها را با پیام‌های LSA پخش می‌کنند. هر روتر اطلاعات ناحیه را در پایگاه دادهٔ خود جمع می‌کند. نقشه مشترک است اما هر روتر خودش را مبدأ می‌گیرد و درخت مسیرها را جداگانه محاسبه می‌کند.","1 · Where does the map come from?|A router initially knows its own links. OSPF routers discover neighbours using Hello packets and advertise link information in link-state advertisements (LSAs). Each builds an area database. Routers use the same map but each places itself at the root of its own shortest-path tree."],
  ["2 · Das Städtenetz aus dem Unterricht|Die Städte stehen für Router. Die Zahlen sind Kosten, keine Kilometer. Von Berlin kostet der Weg nach Paris 2, nach Brüssel 3 und nach London 4. Paris erreicht Brüssel für 2 und London für 3. Brüssel erreicht London für 2, Florida für 6 und New York für 7. London erreicht New York für 8. Von Florida kostet San Francisco 5, von New York 3. Wir rechnen hier in beide Richtungen mit gleichen Kosten.","۲ · شبکهٔ شهرها در درس|هر شهر یک روتر است و عددها هزینه‌اند، نه کیلومتر. از برلین به پاریس ۲، بروکسل ۳ و لندن ۴ است. از پاریس به بروکسل ۲ و لندن ۳ است. از بروکسل به لندن ۲، فلوریدا ۶ و نیویورک ۷ است. از لندن به نیویورک ۸ است. تا سان‌فرانسیسکو از فلوریدا ۵ و از نیویورک ۳ است. در این مثال هزینهٔ رفت‌وبرگشت هر پیوند یکسان است.","2 · The classroom city network|Each city is a router. The numbers represent cost, not distance in kilometres. Berlin reaches Paris for 2, Brussels for 3 and London for 4. Paris reaches Brussels for 2 and London for 3. Brussels reaches London for 2, Florida for 6 and New York for 7. London reaches New York for 8. San Francisco costs 5 from Florida or 3 from New York. Assume symmetric links."],
  ["3 · Warum bleibt Brüssel bei 3?|Nach Berlin ist Paris mit 2 der günstigste offene Knoten. Über Paris würde Brüssel 2 + 2 = 4 kosten. Die direkte 3 bleibt. Auch London bleibt bei 4, denn 2 + 3 ergibt 5. Als Nächstes wird Brüssel fest. Nun erreichen wir Florida für 3 + 6 = 9 und New York für 3 + 7 = 10. Über London wären es 4 + 8 = 12 nach New York.","۳ · چرا بروکسل روی ۳ می‌ماند؟|بعد از برلین کمترین مقدار باز، پاریس با ۲ است. رفتن از راه پاریس به بروکسل ۲ به اضافهٔ ۲ یعنی ۴ می‌شود، پس مسیر مستقیم با هزینهٔ ۳ بهتر است. لندن هم روی ۴ می‌ماند چون مسیر تازه ۵ است. حالا نوبت بروکسل است. هزینهٔ فلوریدا ۳ به اضافهٔ ۶ یعنی ۹ و نیویورک ۳ به اضافهٔ ۷ یعنی ۱۰ است. از راه لندن تا نیویورک ۱۲ می‌شود، پس ۱۰ باقی می‌ماند.","3 · Why does Brussels stay at 3?|After Berlin, Paris at 2 is the cheapest unsettled node. Reaching Brussels via Paris costs 2 + 2 = 4 so keep the direct 3. London stays at 4 because 2 + 3 is 5. Settle Brussels next. Florida now costs 3 + 6 = 9 and New York 3 + 7 = 10. London would give New York 4 + 8 = 12."],
  ["4 · Die erste Lösung ist noch vorläufig|Über Florida erreicht man San Francisco zunächst für 9 + 5 = 14. New York ist mit 10 noch günstiger als 14 und wird deshalb zuerst geprüft. Die Rechnung 10 + 3 = 13 verbessert den bisherigen Wert. Ändere auch den Vorgänger auf New York. Erst wenn San Francisco selbst als günstigster offener Knoten gewählt wird, ist der Wert endgültig.","۴ · چرا اولین جواب نهایی نیست؟|از فلوریدا به سان‌فرانسیسکو ابتدا ۹ به اضافهٔ ۵ یعنی ۱۴ به دست می‌آید. نیویورک با ۱۰ هنوز از ۱۴ کمتر است، پس اول آن را بررسی کن. اکنون ۱۰ به اضافهٔ ۳ یعنی ۱۳ به دست می‌آید. هم هزینه و هم گره قبلی را تغییر بده. مقدار زمانی قطعی می‌شود که خود سان‌فرانسیسکو کم‌هزینه‌ترین گره باز باشد.","4 · The first result is provisional|Florida first gives San Francisco a cost of 9 + 5 = 14. New York at 10 must be processed before 14. It improves the total to 10 + 3 = 13. Update the predecessor to New York too. The value becomes final when San Francisco itself is the cheapest unsettled node.",[[["Geprüft","بررسی‌شده","Processed"],"Florida","New York","San Francisco"],["Berlin","∞","∞","∞"],["Paris","∞","∞","∞"],["Brussels","9","10","∞"],["London","9","10","∞"],["Florida","9","10","14"],["New York","9","10","13"]]],
  ["5 · Was steht in der Routingtabelle?|Lies die Vorgänger rückwärts und drehe den Weg um. Berlin sendet über Brüssel und New York nach San Francisco. Als Next Hop braucht Berlin nur den Nachbarn Brüssel. Für ein konkretes Zielnetz steht dort die IP seiner benachbarten Schnittstelle. Der nächste Router entscheidet erneut. Ein tracert zeigt antwortende Zwischenstationen und Laufzeiten, keine OSPF-Kosten.","۵ · چه چیزی وارد جدول مسیریابی می‌شود؟|گره‌های قبلی را از مقصد دنبال کن و ترتیب را برعکس بخوان. از برلین به بروکسل، سپس نیویورک و سرانجام سان‌فرانسیسکو می‌رویم. برای برلین گام بعدی فقط بروکسل است. در جدول برای شبکهٔ مقصد، آدرس رابط همسایه را می‌نویسیم. روتر بعدی خودش تصمیم می‌گیرد. tracert زمان پاسخ و ایستگاه‌های پاسخ‌دهنده را نشان می‌دهد، نه هزینهٔ OSPF.","5 · What goes into the routing table?|Trace predecessors backwards and reverse the path. Berlin sends via Brussels and New York to San Francisco. Berlin only needs Brussels as its next hop. The entry for a destination network uses the neighbouring interface address. The next router makes its own decision. A tracert shows responding hops and timings, not OSPF costs."]
 );
 expand('bgwp/cloud',
  ["Ausgangslage im Betrieb|Die Server einer Fabrik sind veraltet. Die Entwicklung will Maschinendaten auswerten, während die Buchhaltung ein wartungsarmes ERP benötigt. Die Geschäftsleitung will wissen, was monatlich anfällt. Kläre für jeden Auftrag zuerst, ob der Kunde eine Maschine, eine Umgebung für eigenen Code oder eine fertige Anwendung braucht.","مسئلهٔ کارخانه|سرورهای کارخانه قدیمی‌اند. تیم توسعه می‌خواهد کارکرد ماشین‌ها را تحلیل کند و حسابداری یک سیستم ERP با نگهداری کمتر می‌خواهد. مدیر هزینهٔ ماهانه را می‌پرسد. برای هر بخش اول تشخیص بده چه چیزی تحویل می‌گیرد، یک ماشین، محیط اجرای کد خودش یا یک برنامهٔ آماده.","The factory problem|Ageing servers need replacement. Developers want to analyse machine activity, accounting wants a low-maintenance ERP and management wants predictable costs. Decide separately whether each team needs a machine, an environment for its code or a finished application."],
  ["IaaS · Infrastruktur mieten|Der Anbieter betreibt Gebäude, Hardware und Virtualisierung. Die IT wählt eine virtuelle Maschine und richtet Betriebssystem und Anwendung ein. Vorteile sind freie Systemwahl und kein eigener Serverkauf. Dafür bleiben Updates und Konfiguration beim Team. Laufende Ressourcen kosten auch dann Geld, wenn sie kaum genutzt werden. Das passt zur Altsoftware mit besonderen Systemanforderungen.","IaaS · اجارهٔ زیرساخت|ارائه‌دهنده مرکز داده، سخت‌افزار و مجازی‌سازی را اداره می‌کند. تیم شرکت ماشین مجازی را انتخاب و سیستم‌عامل و برنامه را نصب می‌کند. دو مزیت آن آزادی انتخاب سیستم و نداشتن هزینهٔ خرید سرور است. در مقابل، تنظیمات و به‌روزرسانی با تیم می‌ماند و ماشین روشن حتی با مصرف کم هزینه دارد. برای برنامهٔ قدیمی که سیستم خاص می‌خواهد مناسب است.","IaaS · Rent infrastructure|The provider operates facilities, hardware and virtualisation. The team picks a VM and installs its OS and application. It avoids buying servers and retains system choice. It must still manage updates and configuration, and idle running resources can incur charges. This suits legacy software requiring a specific OS."],
  ["PaaS · Eigene Software betreiben|Für das Dashboard liefert das Team Code, Datenzugriff und Tests. Die Plattform stellt die Laufzeit bereit und pflegt die darunterliegenden Systeme. So beginnt die Entwicklung schneller und muss weniger Server verwalten. Dafür sind die unterstützten Versionen vorgegeben und plattformspezifische Dienste können den Wechsel erschweren.","PaaS · اجرای برنامهٔ اختصاصی|تیم برای داشبورد کد می‌نویسد، دسترسی به داده را تنظیم و برنامه را آزمایش می‌کند. پلتفرم محیط اجرا و سیستم‌های زیر آن را نگهداری می‌کند. توسعه سریع‌تر شروع می‌شود و کار مدیریت سرور کم می‌شود. در عوض نسخه‌های قابل استفاده محدود است و خدمات اختصاصی پلتفرم انتقال به شرکت دیگر را دشوار می‌کند.","PaaS · Run custom software|For the dashboard, developers supply code, data access and tests. The platform maintains the runtime and underlying systems. This shortens setup and reduces server administration. Supported runtime versions can be limited and proprietary services can make migration harder."],
  ["SaaS · Eine Anwendung abonnieren|Für das ERP meldet sich die Buchhaltung an, richtet Benutzer und Abläufe ein und übernimmt die Daten. Der Anbieter aktualisiert die Software. Sie ist schnell verfügbar und spart technische Wartung. Prüfe vorher, ob die Prozesse anpassbar sind und ob ein vollständiger Datenexport beim Anbieterwechsel möglich ist.","SaaS · اشتراک برنامهٔ آماده|حسابداری وارد ERP می‌شود، کاربر و روند کار را تعریف می‌کند و اطلاعات قدیمی را انتقال می‌دهد. ارائه‌دهنده برنامه را به‌روز می‌کند. شروع سریع و کاهش نگهداری فنی مزیت‌اند. محدودیت تغییر روندهای اختصاصی و دشواری انتقال اطلاعات هنگام تغییر ارائه‌دهنده را هم بررسی کن.","SaaS · Subscribe to an application|Accounting signs in, configures users and workflows and migrates data. The provider updates the application. Setup is fast and technical maintenance decreases. Check the limits on custom workflows and whether a complete export is available if you switch providers."],
  ["Kosten transparent begründen|Bei einem fiktiven Preis von 18 € pro Person und Monat kosten 30 Zugänge 540 € monatlich. Mit 600 € einmaliger Migration ergibt das im ersten Jahr 7.080 €. Vergleiche mit dem bisherigen Gesamtaufwand einschließlich Wartungszeit. Ein niedriger Monatspreis allein belegt keine Ersparnis.","مقایسهٔ واقعی هزینه|فرض کن اشتراک هر کاربر ماهانه ۱۸ یورو است. برای ۳۰ کاربر ماهی ۵۴۰ یورو می‌شود. دوازده ماه ۶۴۸۰ یورو و انتقال یک‌باره ۶۰۰ یورو است. سال اول در مجموع ۷۰۸۰ یورو می‌پردازی. آن را با هزینهٔ قبلی همراه زمان نگهداری مقایسه کن. قیمت ماهانه به‌تنهایی صرفه‌جویی را ثابت نمی‌کند.","Justify the costs|At a fictional €18 per user per month, 30 accounts cost €540 per month. Add €600 for migration to twelve monthly bills to get €7,080 in year one. Compare this with the previous total including maintenance time. A low subscription price alone does not establish savings."]
 );
 expand('bgwp/lebenszyklus',
  ["Vor der Installation|Der Lebenszyklus beginnt mit dem Bedarf. Welche Programme braucht eine neue Mitarbeiterin? Welche Anschlüsse sind nötig? Vergleiche Anschaffung, Lizenzen, Support und spätere Verwertung. Weise dem beschafften Gerät eine Inventarnummer zu. Dadurch bleiben spätere Aufträge auch bei einem Benutzerwechsel nachvollziehbar.","پیش از نصب|چرخه از بررسی نیاز شروع می‌شود. کارمند تازه چه برنامه و چه اتصال‌هایی نیاز دارد؟ قیمت خرید، مجوزها، پشتیبانی و بازیافت بعدی را مقایسه کن. به دستگاه خریداری‌شده یک شمارهٔ دارایی بده تا حتی پس از تغییر کاربر بتوانی سابقهٔ خدمات را پیدا کنی.","Before installation|Start with the need. Which applications and ports does the new employee require? Compare purchase, licences, support and eventual disposal. Assign an asset number so service history remains traceable when users change."],
  ["Install und Move unterscheiden|Ein neuer Arbeitsplatz wird aufgebaut, konfiguriert, getestet und übergeben. Das ist Install. Zieht derselbe Arbeitsplatz in die Buchhaltung, dokumentiere den alten Standort, transportiere die Geräte und teste am Ziel Netzwerk und Drucker. Trotz erneutem Anschließen lautet der Auftrag Move, weil sich der Standort ändert.","تفاوت Install و Move|برای کارمند تازه میز کار را راه‌اندازی، تنظیم، آزمایش و تحویل می‌دهی. این Install است. اگر همان تجهیزات به حسابداری منتقل شوند محل قبلی را ثبت کن، وسایل را انتقال بده و در مقصد شبکه و چاپگر را آزمایش کن. با وجود اتصال دوبارهٔ کابل‌ها، هدف انتقال محل است و کار Move محسوب می‌شود.","Install versus Move|Set up, configure, test and hand over a new workstation. That is Install. When that same workstation moves to accounting, record the old location, transport the equipment and test networking and printing at the destination. Reconnecting cables is part of Move because the location changes."],
  ["Add oder Change?|Ein Mitarbeiter bekommt zusätzlich eine CAD-Lizenz. Der Funktionsumfang wächst, also Add. Wird die vorhandene CAD-Version durch eine neuere ersetzt, ändert sich der bestehende Zustand, also Change. Frage bei unklaren Aufträgen, ob nachher etwas zusätzlich vorhanden oder etwas Bestehendes verändert ist.","Add یا Change؟|کارمند علاوه بر برنامه‌های قبلی مجوز CAD می‌گیرد. یک قابلیت اضافه شده، پس Add است. اگر همان CAD قبلی به نسخهٔ جدید ارتقا پیدا کند وضعیت موجود تغییر کرده، پس Change است. در سؤال مبهم وضعیت قبل و بعد را مقایسه کن.","Add or Change?|An extra CAD licence extends the workstation, so classify it as Add. Upgrading the existing CAD application changes what is already there, so choose Change. Compare the inventory before and after the request."],
  ["Remove oder Dispose?|Bei einer Rückgabe klärt die IT, welche Daten übernommen werden müssen, entzieht Zugriffe und nimmt das Gerät aus dem Betrieb. Ein funktionsfähiges Gerät kann nach freigegebener Datenbereinigung erneut eingesetzt werden. Erst bei endgültiger Aussonderung folgen fachgerechte Verwertung und Nachweis. Das Entfernen eines Programms ist daher kein Entsorgungsauftrag.","Remove یا Dispose؟|هنگام برگشت دستگاه، تیم مشخص می‌کند چه اطلاعاتی باید منتقل شود، دسترسی را پس می‌گیرد و دستگاه را از سرویس خارج می‌کند. اگر سالم باشد بعد از پاک‌سازی تأییدشده می‌توان دوباره استفاده‌اش کرد. فقط هنگام کنارگذاری نهایی آن را به بازیافت می‌فرستند و رسید می‌گیرند. حذف برنامه از رایانه به معنی بازیافت دستگاه نیست.","Remove or Dispose?|At return, identify data to transfer, withdraw access and remove the device from service. After approved data clearing a working device may be reassigned. Final retirement involves appropriate disposal and evidence. Uninstalling software alone is not disposal."],
  ["Auftrag aus beiden Perspektiven|Ein Büro zieht um und erhält zwei neue Monitore. Teile den Auftrag in Move und Add auf. Der Kunde sieht, welche Leistungen er bezahlt, und prüft das Ergebnis. Der Dienstleister kann Transport, Material und Personal getrennt planen. Schließe erst nach Funktionstest, aktualisiertem Inventar und dokumentierter Übergabe ab.","یک درخواست از دو دیدگاه|دفتر منتقل می‌شود و دو نمایشگر تازه می‌گیرد. درخواست را به Move و Add تقسیم کن. مشتری می‌فهمد بابت چه کاری پول می‌دهد و نتیجه را کنترل می‌کند. شرکت خدماتی حمل، تجهیزات و نیروی کار را جدا برنامه‌ریزی می‌کند. پس از آزمایش، ثبت موجودی تازه و تحویل مستند کار را ببند.","Two views of one request|An office moves and receives two extra monitors. Split the work into Move and Add. The customer can check deliverables and charges. The provider can plan transport, equipment and labour separately. Close the ticket after testing, updating inventory and recording handover."]
 );
 expand('it-technik/schutzziele',
  ["1 · Was wird geschützt?|Auf einem PC liegen lokal zwei Arten von Dateien. Die CAD-Anwendung speichert Badentwürfe mit genauen Maßen. Die Textverarbeitung enthält Namen, Anschriften und Preise in Kundenangeboten. Beurteile jede Anwendung einzeln. Dass beide auf derselben Festplatte liegen, bedeutet nicht, dass die Folgen eines Schadens gleich sind.","۱ · چه چیزی را حفاظت می‌کنیم؟|روی یک رایانه دو نوع فایل محلی داریم. برنامهٔ CAD نقشهٔ سه‌بعدی حمام و اندازه‌ها را ذخیره می‌کند. فایل پیشنهاد قیمت شامل نام، نشانی مشتری و مبلغ است. هر کاربرد را جدا ارزیابی کن. قرار داشتن هر دو روی یک دیسک به معنی یکسان بودن پیامد خرابی نیست.","1 · What is being protected?|One PC stores two kinds of local files. CAD stores bathroom plans with precise dimensions. A word processor stores customer names, addresses and prices in quotations. Assess the two applications separately. Sharing one disk does not make the consequences identical."],
  ["2 · Das Signal im Aufgabentext erkennen|Frage bei jedem Satz, was genau schiefgeht. Jemand erfährt einen fremden Preis. Das ist Offenlegung. Der Preis ändert sich unbemerkt von 1.500 auf 150 Euro. Das ist eine Verfälschung. Das Angebot ist korrekt, lässt sich vor der Frist aber nicht öffnen. Hier fehlt der rechtzeitige Zugriff.","۲ · نشانهٔ اصلی را در سؤال پیدا کن|در هر جمله از خودت بپرس چه اتفاقی افتاده است. شخصی قیمت محرمانهٔ دیگری را می‌بیند، پس مشکل افشاست. مبلغ ۱۵۰۰ یورو بدون اطلاع به ۱۵۰ تبدیل می‌شود، پس اطلاعات نادرست شده است. اگر پیشنهاد درست باشد اما پیش از مهلت باز نشود، مشکل دسترسی به‌موقع است.","2 · Find the clue|Ask exactly what goes wrong. Someone learns another customer's price, which is disclosure. A price silently changes from €1,500 to €150, which is corruption. The quote is correct but cannot be opened before the deadline, so timely access has failed."],
  ["3 · Die Einstufung begründen|Normal bedeutet begrenzte, beherrschbare Folgen. Bei hohem Bedarf droht erheblicher Schaden. Sehr hoch steht für besonders schwere, möglicherweise existenzbedrohende Folgen. Im Arbeitsblatt sind die Stufen vorgegeben. Ergänze das passende Schutzziel aus der Begründung. Personenbezug allein führt im Betrieb nicht automatisch zur höchsten Stufe.","۳ · دلیل سطح حفاظت|سطح عادی یعنی خسارت محدود و قابل کنترل است. سطح بالا نشان‌دهندهٔ زیان جدی است. سطح بسیار بالا یعنی پیامد می‌تواند حتی ادامهٔ فعالیت شرکت را تهدید کند. در کاربرگ سطح‌ها داده شده‌اند و تو باید هدف را از روی دلیل پیدا کنی. در عمل صرف وجود اطلاعات شخصی به‌تنهایی بالاترین سطح را تعیین نمی‌کند.","3 · Explain the rating|Normal describes a limited, manageable impact. High indicates considerable harm. Very high indicates exceptionally serious harm that might threaten the business. The worksheet supplies the ratings. Infer the objective from each reason. Personal data alone do not automatically imply the highest rating.",[[["Hinweis","نشانه","Clue"],["Ziel","هدف","Objective"],["Stufe","سطح","Rating"]],[["CAD mit wenigen persönlichen Angaben","اطلاعات شخصی محدود در نقشه","Few personal details in CAD"],["Vertraulichkeit","محرمانگی","Confidentiality"],["normal","عادی","normal"]],[["Ohne Pläne steht die Fertigung","توقف تولید بدون نقشه","Production stops without plans"],["Verfügbarkeit","دسترس‌پذیری","Availability"],["sehr hoch","بسیار بالا","very high"]],[["Fehler im Angebot","خطای مبلغ","Incorrect quote"],["Integrität","تمامیت","Integrity"],["hoch","بالا","high"]],[["Offenlegung von Kundendaten","افشای اطلاعات مشتری","Disclosure of customer data"],["Vertraulichkeit","محرمانگی","Confidentiality"],["sehr hoch","بسیار بالا","very high"]]]],
  ["4 · Welche Maßnahme passt?|Gegen unbefugtes Lesen helfen passende Zugriffsrechte. Gegen falsche Preise hilft eine zweite Prüfung vor Versand. Gegen den Verlust lokaler Dateien helfen getrennte Sicherungen mit erprobter Wiederherstellung. Prüfe zusätzlich die benötigte Zeit. Eine Wiederherstellung in zwei Tagen hilft wenig, wenn der Auftrag in zwei Stunden fällig ist.","۴ · چه راهکاری مناسب است؟|برای جلوگیری از خواندن غیرمجاز، دسترسی را مطابق وظیفه تنظیم کن. برای قیمت اشتباه، پیش از ارسال از نفر دوم بخواه عددها را بررسی کند. برای از دست رفتن فایل محلی، نسخهٔ پشتیبان جدا و بازیابی آزمایش‌شده لازم است. زمان را هم بسنج. اگر دو ساعت تا تحویل مانده، بازیابی دو روزه کافی نیست.","4 · Match the measure|Restrict permissions to prevent unauthorised reading. Ask a second person to check prices before sending. Keep separate backups and test recovery for local files. Measure recovery time too. A two-day restore is inadequate when delivery is due in two hours."]
 );
 expand('pug/staat',
  ["Gedankenexperiment auf einer Insel|Eine Gruppe strandet auf einer Insel. Es gibt nur einen Brunnen. Wer darf Wasser holen, wer organisiert die Verteilung und wer entscheidet bei Streit? Vereinbart eine Regel, eine zuständige Stelle und eine unabhängige Prüfung. Damit werden die Aufgaben Gesetzgebung, Vollzug und Rechtsprechung greifbar.","آزمایش فکری جزیره|گروهی در جزیره‌ای مانده‌اند که فقط یک چاه دارد. چه کسی حق برداشتن آب دارد، چه کسی تقسیم آب را اجرا می‌کند و اختلاف‌ها را چه کسی حل می‌کند؟ یک قاعده بنویس، مسئول اجرا و داور مستقل تعیین کن. این سه نقش به فهم قانون‌گذاری، اجرا و قضاوت کمک می‌کنند.","Island thought experiment|A group lands on an island with one well. Who may draw water, who manages distribution and who resolves disputes? Draft a rule, appoint an administrator and choose an independent reviewer. These roles illustrate legislation, execution and adjudication."],
  ["Drei Elemente am Beispiel|Das abgegrenzte Gebiet beantwortet die Frage wo. Das Staatsvolk umfasst die Staatsangehörigen und beantwortet die Frage wer. Die Staatsgewalt erklärt, wer allgemein verbindliche Regeln tatsächlich durchsetzen kann. Eine Reisegruppe am Strand hat zwar Mitglieder und Regeln, verfügt aber nicht über die Hoheitsgewalt über das Gebiet.","سه عنصر در مثال|قلمرو پاسخ می‌دهد کجا. مجموعهٔ شهروندان مشخص می‌کند چه کسانی تابعیت دارند. قدرت عمومی توضیح می‌دهد چه نهادی می‌تواند قواعد الزام‌آور را در آن قلمرو اجرا کند. یک گروه گردشگر عضو و مقررات دارد ولی بر ساحل حاکمیت ندارد.","Three elements in practice|Territory answers where. The citizenry identifies who holds nationality. Public authority explains who can enforce binding rules over that territory. A tour group on a beach has members and rules but lacks sovereign power over the area."],
  ["Bund, Land und Gemeinde|Der Bund hat Aufgaben wie die Verteidigung. Die Länder gestalten weitgehend das Schulwesen. Eine Gemeinde betreibt beispielsweise eine örtliche Bibliothek. Sie gehört zu einem Land. Nach Art. 30 und 70 GG liegt die Zuständigkeit grundsätzlich bei den Ländern, soweit das Grundgesetz keine andere Regelung trifft.","فدراسیون، ایالت و شهرداری|دفاع از کشور از وظایف سطح فدرال است. ایالت‌ها بیشتر امور مدرسه را تعیین می‌کنند. شهرداری مثلاً کتابخانهٔ محلی را اداره می‌کند و بخشی از یک ایالت است. طبق مواد ۳۰ و ۷۰ قانون اساسی آلمان اصل بر صلاحیت ایالت‌هاست مگر قانون اساسی ترتیب دیگری تعیین کند.","Federation, state and municipality|Defence is a federal responsibility. States largely shape school education. A municipality might run the local library and is part of a state. Under Articles 30 and 70 of the Basic Law powers generally lie with the states unless the constitution assigns them otherwise."],
  ["Wie wirken die Länder mit?|Die Bevölkerung wählt den Landtag. In Bayern wählt dieser den Ministerpräsidenten. Die Staatsregierung entsendet Mitglieder in den Bundesrat. Dort gibt jedes Land seine Stimmen einheitlich ab. Das erklärt, warum eine Landtagswahl mittelbar Entscheidungen auf Bundesebene beeinflussen kann.","ایالت چگونه مشارکت می‌کند؟|مردم پارلمان ایالت را انتخاب می‌کنند. در بایرن پارلمان رئیس دولت ایالتی را برمی‌گزیند. دولت ایالت نمایندگانی به بوندسرات می‌فرستد و هر ایالت رأی‌هایش را یکپارچه می‌دهد. به این ترتیب نتیجهٔ انتخابات ایالتی می‌تواند غیرمستقیم روی تصمیم فدرال اثر بگذارد.","How do states participate?|Voters elect a state parliament. In Bavaria it elects the minister-president. The state government delegates members to the Bundesrat, where each state casts its votes as a unit. State elections can therefore indirectly affect federal decisions."]
 );
 expand('pug/rechte',
  ["1 · Würde und Menschenrechte|Würde hängt weder von Leistung noch Herkunft ab. Ein Mensch behält sie auch dann, wenn er eine unbeliebte Meinung vertritt. Artikel 1 des Grundgesetzes verpflichtet die staatliche Gewalt, die Würde zu achten und zu schützen. Menschenrechte wie das Recht auf Leben gelten dem Anspruch nach weltweit für alle.","۱ · کرامت و حقوق بشر|کرامت به موفقیت یا تبار فرد وابسته نیست. حتی کسی که دیدگاه نامحبوبی دارد کرامتش را از دست نمی‌دهد. مادهٔ ۱ قانون اساسی آلمان دولت را موظف به احترام و حفاظت از کرامت می‌کند. حقوق بشر مانند حق زندگی برای همهٔ انسان‌ها در سراسر جهان مطرح است.","1 · Dignity and human rights|Dignity does not depend on achievement or origin. Even someone expressing an unpopular opinion retains it. Article 1 of the Basic Law requires public authorities to respect and protect dignity. Human rights such as the right to life are universal in scope."],
  ["2 · Grundrechte und Bürgerrechte|Eine Verfassung regelt den Aufbau des Staates und die Grenzen seiner Macht. Lies bei einem Grundrecht zuerst, wer angesprochen ist. Artikel 5 GG schützt die Meinungsäußerung jeder Person. Artikel 8 GG nennt für die Versammlungsfreiheit ausdrücklich Deutsche. Solche Rechte heißen im Unterricht Bürgerrechte. Auch andere Personen haben Schutz, etwa über die allgemeine Handlungsfreiheit.","۲ · حقوق بنیادی و حقوق شهروندی|قانون اساسی ساختار دولت و مرز قدرت آن را تعیین می‌کند. در هر ماده اول ببین مخاطب کیست. مادهٔ ۵ آزادی بیان هر فرد را حمایت می‌کند. مادهٔ ۸ در مورد آزادی تجمع مشخصاً از آلمانی‌ها نام می‌برد. در درس، این دسته را حقوق شهروندی می‌نامند. افراد دیگر هم از حمایت‌هایی مانند آزادی عمومی عمل برخوردارند.","2 · Fundamental rights and citizens’ rights|A constitution sets up public institutions and limits their power. First check who a right addresses. Article 5 protects expression for everyone. Article 8 explicitly refers to Germans for freedom of assembly. The lesson calls such guarantees citizens’ rights. Others also enjoy protection, for instance through general freedom of action."],
  ["3 · Das sinkende Schiff|Stell dir vor, du dürftest für die Rettung nur drei Rechte mitnehmen. Welche würdest du auswählen? Wer Bildung aufgibt, erschwert später den Zugang zu Informationen. Wer keine Meinung äußern darf, kann Missstände schwer ansprechen. Die Übung macht Zusammenhänge sichtbar. Menschenrechte können im wirklichen Leben nicht wie Gepäck abgegeben werden.","۳ · کشتی در حال غرق‌شدن|فرض کن هنگام نجات فقط سه حق را می‌توانی همراه ببری. کدام را انتخاب می‌کنی؟ از دست دادن آموزش ممکن است دسترسی آینده به اطلاعات را دشوار کند. بدون آزادی بیان اعتراض به بی‌عدالتی سخت می‌شود. هدف تمرین دیدن ارتباط میان حقوق است. در واقعیت نمی‌توان حقوق بشر را مثل بار اضافی کنار گذاشت.","3 · The sinking ship|Imagine being allowed to carry only three rights to safety. Which would you choose? Losing education can limit access to information. Without expression it becomes harder to challenge injustice. The exercise reveals connections. Human rights cannot actually be discarded like luggage."],
  ["4 · Einen Fall auswerten|Eine Stadt untersagt eine friedliche Kundgebung allein wegen Kritik am Rathaus. Nenne den Akteur, beschreibe die konkrete Handlung und ordne die Rechte zu. Das gemeinsame Auftreten betrifft die Versammlung, der Inhalt die Meinungsäußerung. Suche dann die Begründung und prüfe, ob eine weniger einschneidende Maßnahme denkbar wäre. Trenne belegte Tatsachen von deiner Bewertung.","۴ · تحلیل یک رویداد|شهرداری تجمعی آرام را صرفاً به دلیل انتقاد از مسئولان ممنوع می‌کند. ابتدا عامل و اقدام را بنویس. گردهمایی به حق تجمع و محتوای اعتراض به آزادی بیان مربوط است. سپس دلیل محدودیت را پیدا کن و بپرس آیا اقدام کم‌محدودکننده‌تری ممکن بود. آنچه سند دارد را از نظر خودت جدا بنویس.","4 · Analyse a case|A city prohibits a peaceful rally solely because it criticises the council. Identify the actor and action. Gathering concerns assembly, while the message concerns expression. Examine the stated justification and consider less restrictive alternatives. Keep documented facts separate from your evaluation."]
 );
 expand('pug/weimar',
  ["1 · Zwei Wahlen, zwei Machtzentren|Nach dem Ende der Monarchie entstand 1919 eine parlamentarische Demokratie mit einem starken Präsidenten. Die Wähler bestimmten sowohl das Parlament als auch das Staatsoberhaupt direkt. Beide konnten sich daher auf eine eigene demokratische Legitimation berufen. Zeichne zwei getrennte Wahlpfeile vom Volk aus.","۱ · دو انتخابات و دو مرکز قدرت|پس از پایان پادشاهی در ۱۹۱۹ نظامی پارلمانی با رئیس‌جمهوری قدرتمند شکل گرفت. مردم هم پارلمان و هم رئیس کشور را مستقیم انتخاب می‌کردند. بنابراین هر کدام می‌توانست بگوید مستقیماً از مردم اختیار گرفته است. در نمودار از مردم دو پیکان جدا رسم کن.","1 · Two elections, two centres of power|After the monarchy ended, the 1919 constitution combined parliamentary democracy with a powerful president. Voters elected both parliament and the head of state directly. Both had their own democratic mandate. Draw two separate election arrows from the people."],
  ["2 · Wer war von wem abhängig?|Der Reichstag beschloss Gesetze und kontrollierte die Regierung. Der Reichspräsident ernannte und entließ den Kanzler. Der Kanzler bestimmte die politischen Richtlinien. Entzog der Reichstag dem Kanzler ausdrücklich das Vertrauen, musste dieser zurücktreten. Dafür brauchte das Parlament damals noch keinen gemeinsamen Nachfolger.","۲ · چه کسی به چه کسی وابسته بود؟|رایشتاگ قانون تصویب می‌کرد و بر دولت نظارت داشت. رئیس‌جمهور صدراعظم را منصوب و برکنار می‌کرد. صدراعظم جهت عمومی سیاست را مشخص می‌کرد. اگر رایشتاگ رسماً از او سلب اعتماد می‌کرد، باید استعفا می‌داد. پارلمان آن زمان مجبور نبود هم‌زمان بر جانشین توافق کرده باشد.","2 · Who depended on whom?|The Reichstag passed laws and supervised government. The president appointed and dismissed the chancellor. The chancellor set policy guidelines. If the Reichstag explicitly withdrew its confidence, the chancellor had to resign. Members did not yet need to agree on a successor."],
  ["3 · Was machte Krisen gefährlich?|Artikel 25 erlaubte dem Präsidenten die Auflösung des Reichstags unter bestimmten Voraussetzungen. Artikel 48 gab ihm in schweren Notlagen besondere Befugnisse. Ab 1930 regierten Präsidialkabinette zunehmend über Notverordnungen. Das schwächte die parlamentarische Willensbildung. Wirtschaftskrise, politische Gewalt und Gegner der Demokratie trugen ebenfalls zum Scheitern bei.","۳ · چرا بحران‌ها خطرناک بودند؟|مادهٔ ۲۵ با شرایطی به رئیس‌جمهور اجازهٔ انحلال رایشتاگ می‌داد. مادهٔ ۴۸ در وضعیت اضطراری اختیارات ویژه می‌داد. از ۱۹۳۰ دولت‌های متکی به رئیس‌جمهور بیشتر با فرمان اضطراری حکومت کردند. این روند نقش پارلمان را ضعیف کرد. بحران اقتصادی، خشونت سیاسی و مخالفان دموکراسی هم در شکست جمهوری نقش داشتند.","3 · Why did crises become dangerous?|Article 25 allowed the president to dissolve parliament under certain conditions. Article 48 granted emergency powers in severe crises. From 1930 presidential cabinets relied increasingly on emergency decrees, weakening parliamentary decision-making. Economic crisis, political violence and opponents of democracy also contributed to collapse."],
  ["4 · Vergleich mit heute|Stell dir ein Parlament mit 100 Mitgliedern vor. 55 lehnen den Kanzler ab, aber nur 45 stimmen für dieselbe Nachfolgerin. Nach Artikel 67 GG reicht das nicht. Erst mit mindestens 51 Stimmen für eine konkrete Nachfolge gelingt das konstruktive Misstrauensvotum. Eine Mehrheit gegen jemanden allein kann die Regierung so nicht stürzen.","۴ · مقایسه با امروز|پارلمانی فرضی با ۱۰۰ عضو را تصور کن. ۵۵ نفر مخالف صدراعظم‌اند ولی فقط ۴۵ نفر به یک جانشین مشخص رأی می‌دهند. طبق مادهٔ ۶۷ قانون اساسی فعلی کافی نیست. دست‌کم ۵۱ نفر باید همان جانشین را انتخاب کنند تا رأی عدم اعتماد سازنده موفق شود. فقط توافق بر مخالفت با صدراعظم کافی نیست.","4 · Compare with today|Imagine a parliament of 100 members. Fifty-five oppose the chancellor but only 45 vote for the same successor. Under Article 67 of the Basic Law this fails. At least 51 must elect a specific replacement for a constructive vote of no confidence to succeed. Opposition alone is insufficient.",[[["Frage","پرسش","Question"],["Weimar","وایمار","Weimar"],["Heute","امروز","Today"]],[["Parlament","پارلمان","Parliament"],"Reichstag","Bundestag"],[["Wer wählt das Staatsoberhaupt?","انتخاب رئیس کشور","Elects head of state"],["Volk","مردم","Voters"],["Bundesversammlung","مجمع فدرال","Federal Convention"]],[["Kanzler","صدراعظم","Chancellor"],["Ernennung durch Präsident","انتصاب رئیس‌جمهور","Presidential appointment"],["Wahl durch Bundestag","انتخاب بوندستاگ","Election by Bundestag"]],[["Misstrauen","عدم اعتماد","No confidence"],["Ohne Nachfolger möglich","بدون جانشین ممکن بود","No successor required"],["Nachfolger wählen","انتخاب جانشین","Elect successor"]]]]
 );
 const hw=REVISED['fachpraxis/hw'];
 hw.de.explanation=hw.de.explanation.replace(' (aktuell Version 15)','');
 hw.fa.explanation=hw.fa.explanation.replace(' (اکنون نسخه ۱۵)','');
 hw.en={title:'Router hardware and memory',definition:LernovaLocale.overview(CATALOG.find(c=>c.id==='fachpraxis'),'hw').definition,
 explanation:'On the lab router the console port allows initial setup before IP connectivity is available. The Ethernet ports carry network traffic. Check the actual interface names before configuring them.',
 example:'A router keeps its IOS image after losing power. A changed hostname disappears if you never save the running configuration.',
 mistake:'Turning a router off in Packet Tracer to fit a module also clears unsaved changes.'};
 const routing=REVISED['it-systeme/routing'];
 routing.en={...CATALOG.find(c=>c.id==='it-systeme').en.routing,
 terms:routing.de.terms.map(([key])=>{const [label,,meaning]=LESSON_LOCALES['it-systeme/routing'].terms[key];return [label,meaning]})};
 expand('fachpraxis/hw',
  ["1 · Was passiert beim Einschalten?|Im klassischen Labormodell prüft der Router zuerst die Hardware. Das Startprogramm aus dem ROM sucht das IOS-Abbild im Flash. Nach dem Laden übernimmt IOS die gespeicherte startup-config in die aktive running-config im RAM. Erst jetzt stehen die konfigurierten Schnittstellen und Einstellungen zur Verfügung.","۱ · هنگام روشن شدن چه اتفاقی می‌افتد؟|در روتر تمرینی ابتدا سخت‌افزار بررسی می‌شود. برنامهٔ آغازین داخل ROM فایل سیستم‌عامل IOS را در Flash پیدا می‌کند. پس از بارگذاری، تنظیمات ذخیره‌شدهٔ startup-config به تنظیمات فعال running-config در RAM منتقل می‌شود. حالا رابط‌ها و تنظیمات دستگاه طبق پیکربندی آماده می‌شوند.","1 · Power-on sequence|On the classic lab router, hardware checks run first. The bootstrap in ROM finds the IOS image in flash. Once loaded, IOS reads startup-config into the active running-config in RAM. The configured interfaces and settings can now take effect."],
  ["2 · Versuch im Packet Tracer|Verwende einen Übungsrouter. Öffne die CLI und ändere den Namen auf Labor. Der Prompt zeigt ihn sofort. Vergleiche die Zeile hostname in beiden Ausgaben. Bei einem neuen Gerät gibt es möglicherweise noch keine Startkonfiguration. Der neue Name ist im Moment nur im Arbeitsspeicher aktiv.","۲ · آزمایش در Packet Tracer|روی روتر تمرینی وارد CLI شو و نام را به Labor تغییر بده. نام فوراً در خط فرمان دیده می‌شود. سطر hostname را در خروجی دو فرمان آخر مقایسه کن. ممکن است دستگاه نو هنوز تنظیمات ذخیره‌شده نداشته باشد. نام تازه فعلاً فقط در حافظهٔ فعال است.","2 · Packet Tracer experiment|Use a lab router. Open its CLI and change its name to Labor. The prompt reflects the change immediately. Compare hostname in the last two outputs. A new router may have no startup configuration yet. The change is currently in working memory.","enable\nconfigure terminal\nhostname Labor\nend\nshow running-config\nshow startup-config"],
  ["3 · Warum ist die Kopierrichtung wichtig?|Beim Kopieren steht zuerst die Quelle und dann das Ziel. Du möchtest den aktuellen Zustand für den nächsten Start sichern. Bestätige den vorgeschlagenen Dateinamen und kontrolliere danach die gespeicherte Zeile. Jetzt bleibt der Name beim Neustart erhalten. Das IOS-Abbild selbst wurde nicht verändert.","۳ · چرا جهت کپی مهم است؟|در دستور کپی ابتدا مبدأ و سپس مقصد می‌آید. می‌خواهی وضعیت فعال را برای راه‌اندازی بعدی ذخیره کنی. نام پیشنهادی فایل را تأیید کن و بعد سطر ذخیره‌شده را بررسی کن. اکنون نام پس از راه‌اندازی دوباره می‌ماند. خود فایل IOS تغییر نکرده است.","3 · Why does copy direction matter?|The source comes first, followed by the destination. Save the active state for the next boot. Accept the suggested filename and inspect the saved hostname. It now survives a restart. The IOS image itself has not changed.","copy running-config startup-config\nshow startup-config"],
  ["4 · Ein Modul einsetzen|Speichere zuerst. Schalte den simulierten Router in der physischen Ansicht aus, setze ein passendes Modul in einen freien Steckplatz und schalte wieder ein. Vergleiche die Schnittstellen mit der vorherigen Liste. Ein neuer Port kann vorhanden und dennoch administrativ abgeschaltet sein. Prüfe deshalb Name und Status getrennt.","۴ · افزودن ماژول|ابتدا ذخیره کن. در نمای فیزیکی روتر شبیه‌سازی‌شده را خاموش کن، ماژول مناسب را در جای خالی بگذار و دوباره روشن کن. فهرست رابط‌ها را با قبل مقایسه کن. ممکن است درگاه جدید شناسایی شده باشد اما از نظر مدیریتی غیرفعال باشد. پس نام و وضعیت را جداگانه بررسی کن.","4 · Fit a module|Save first. In the physical view turn off the simulated router, fit a compatible module into a free slot and power it back on. Compare interface lists. A detected port may still be administratively disabled. Check both name and status.","show ip interface brief"]
 );
 expand('it-systeme/routing',
  ["1 · Was entscheidet der PC?|Ein PC mit 192.168.10.20/24 möchte 192.168.20.8 erreichen. Mit seiner Maske vergleicht er 192.168.10.0 und 192.168.20.0. Die Netze sind verschieden. Über ARP ermittelt er im lokalen Ethernet die MAC-Adresse seines Gateways. Im IP-Paket bleibt die Zieladresse 192.168.20.8 erhalten.","۱ · تصمیم اول رایانه|رایانهٔ ‎192.168.10.20/24‎ می‌خواهد با ‎192.168.20.8‎ تماس بگیرد. با ماسک خودش دو شبکهٔ ‎192.168.10.0‎ و ‎192.168.20.0‎ را به دست می‌آورد. چون متفاوت‌اند، در اترنت محلی با ARP نشانی MAC دروازه را پیدا می‌کند. مقصد بستهٔ IP همچنان ‎192.168.20.8‎ است.","1 · What does the PC decide?|A PC at 192.168.10.20/24 wants to reach 192.168.20.8. Applying its mask yields networks 192.168.10.0 and 192.168.20.0. They differ. On local Ethernet it uses ARP to find its gateway’s MAC address. The IP packet still targets 192.168.20.8."],
  ["2 · Welche Zeile gewinnt?|Alle drei Einträge passen zu 192.168.20.8. Das längste passende Präfix ist /24. Der Router übergibt das Paket an 10.0.0.2. Bei 192.168.30.8 greift dagegen /16. Für 203.0.113.8 bleibt die Standardroute. Ein günstigerer Weg zu einem anderen Präfix ersetzt diese Auswahl nicht.","۲ · کدام سطر انتخاب می‌شود؟|برای ‎192.168.20.8‎ هر سه سطر معتبرند. دقیق‌ترین پیشوند ‎/24‎ است، پس بسته به ‎10.0.0.2‎ می‌رود. برای ‎192.168.30.8‎ سطر ‎/16‎ انتخاب می‌شود. برای ‎203.0.113.8‎ فقط مسیر پیش‌فرض می‌ماند. کم بودن هزینهٔ مسیر یک شبکهٔ کلی‌تر این انتخاب را عوض نمی‌کند.","2 · Which row wins?|All three rows match 192.168.20.8. The longest matching prefix is /24 so forward to 10.0.0.2. For 192.168.30.8 the /16 wins instead. Only the default matches 203.0.113.8. A lower cost on a less specific route does not override this choice.",[[["Zielnetz","شبکهٔ مقصد","Prefix"],["Nächster Router","روتر بعدی","Next hop"]],["192.168.20.0/24","10.0.0.2"],["192.168.0.0/16","10.0.0.3"],["0.0.0.0/0","10.0.0.4"]]],
  ["3 · Wie entstehen die Einträge?|Statische Routen setzt die Administration. RIP lernt erreichbare Netze über Nachbarn und zählt Routerübergänge. OSPF verteilt Zustände von Verbindungen und berechnet Pfade anhand von Kosten. BGP tauscht Erreichbarkeit zwischen autonomen Systemen aus und berücksichtigt Richtlinien. Das erklärt, warum eine BGP-Entscheidung nicht einfach der kürzeste geografische Weg ist.","۳ · سطرها چطور ساخته می‌شوند؟|مسیر ثابت را مدیر تعیین می‌کند. RIP از همسایه‌ها شبکه‌های قابل دسترسی را یاد می‌گیرد و تعداد گام‌ها را می‌شمارد. OSPF وضعیت پیوندها را منتشر و مسیر را با هزینه محاسبه می‌کند. BGP دسترسی میان سیستم‌های مستقل را اعلام می‌کند و سیاست‌های شبکه را در نظر می‌گیرد. بنابراین مسیر انتخابی آن الزاماً کوتاه‌ترین فاصلهٔ جغرافیایی نیست.","3 · Where do entries come from?|Administrators configure static routes. RIP learns reachability from neighbours and counts hops. OSPF distributes link states and computes path costs. BGP advertises reachability between autonomous systems and applies policy. A BGP path need not be the shortest geographical route."],
  ["4 · Der Rückweg|Der Zielrechner bekommt die Anfrage, aber die Antwort fehlt. Prüfe nun die Route zurück zum Quellnetz 192.168.10.0/24. Ein Router auf der Gegenseite kennt möglicherweise nur seine direkt angeschlossenen Netze. Prüfe danach, ob die jeweilige Antwort erlaubt ist. Ein fehlender Ping allein beweist keinen Leitungsausfall.","۴ · مسیر برگشت|فرض کن درخواست به مقصد رسیده ولی پاسخ نیامده است. حالا مسیر برگشت به ‎192.168.10.0/24‎ را بررسی کن. شاید روتر آن طرف فقط شبکه‌های مستقیم خود را بشناسد. بعد ببین آیا ارسال پاسخ مجاز است. جواب ندادن پینگ به تنهایی خرابی کابل را ثابت نمی‌کند.","4 · Return traffic|The destination received the request but no reply arrived. Check the return route to 192.168.10.0/24. A remote router may know only its connected networks. Then check whether the reply is permitted. A missing ping reply alone does not establish a cable fault."]
 );
})();
