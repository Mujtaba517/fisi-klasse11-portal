// Original practice material based on school topics. No private notebook links.
function schoolReview10(courseId,language){
 const i={de:0,fa:1,en:2}[language]??0;
 const choose=(...values)=>values[i];
 const rows=reviewTopics10[courseId];
 if(!rows)return '';
 const heading=choose('Schulstoff · Selbsttest','مطالب صنف · خودآزمایی','School topics · Self-test');
 const hint=choose('Hinweis','راهنمایی','Hint');
 const answer=choose('Lösung und Begründung','پاسخ و دلیل','Answer and explanation');
 return '<section class="block"><h2>'+heading+'</h2><div class="rows">'+rows.map(topic=>{
  const [name,body,question,tip,solution]=topic[i].split('|').map(esc);
  return '<details class="index-group"><summary>'+icon('book',18)+'<span>'+name+'</span>'+icon('down',18)+'</summary>'+
   '<div class="index-list" style="padding:1rem;overflow-wrap:anywhere;line-height:1.65"><p>'+body+'</p><p><strong>'+question+'</strong></p>'+
   '<details><summary>'+hint+'</summary><p>'+tip+'</p><details><summary>'+answer+'</summary><p>'+solution+'</p></details></details></div></details>';
 }).join('')+'</div></section>';
}
const reviewTopics10={
'k10-aeup':[
 [
  "Funktionen und Rückgabewerte|Eine Funktion bündelt Schritte. Bei def doppelt(x) liefert return x * 2 das Ergebnis an den Aufrufer. print allein zeigt es nur an.|Was ergibt doppelt(3) + doppelt(4)?|Rechne jeden Aufruf einzeln aus.|14, denn die Funktion gibt 6 und 8 zurück.",
  "تابع و مقدار بازگشتی|تابع چند مرحله را یک‌جا اجرا می‌کند. در تابع doppelt دستور return x * 2 دو برابر ورودی را برمی‌گرداند. print فقط آن را نشان می‌دهد.|جمع doppelt(3) و doppelt(4) چقدر است؟|هر فراخوانی را جدا حساب کن.|۱۴، چون خروجی دو تابع ۶ و ۸ است.",
  "Functions and return values|A function groups steps. In doppelt(x), return x * 2 sends the result back to the caller. Printing alone only displays it.|What is doppelt(3) + doppelt(4)?|Evaluate each call separately.|14 because the calls return 6 and 8."
 ],
 [
  "Dictionary und Bibliothek|Ein Dictionary ordnet jedem Schlüssel einen Wert zu. Nutze eine Buchnummer als Schlüssel und den Bestand als Wert. Eine neue Zuweisung ersetzt den alten Wert.|Bestand A ist 4. Zwei Bücher werden verliehen. Was bewirkt bestand[\"A\"] = 2?|Unterscheide Ersetzen und Abziehen.|Der Wert wird auf 2 gesetzt. Für eine allgemeine Ausleihe von zwei Exemplaren nutze -= 2.",
  "دیکشنری در کتابخانه|دیکشنری به هر کلید یک مقدار می‌دهد. شمارهٔ کتاب کلید و تعداد موجودی مقدار است. تعیین مقدار جدید، قبلی را جایگزین می‌کند.|موجودی A چهار جلد است. دستور bestand[\"A\"] = 2 چه می‌کند؟|فرق تعیین مقدار و کم کردن را در نظر بگیر.|موجودی را برابر ۲ می‌گذارد. برای کم‌کردن دو جلد از هر موجودی از ‎-= 2 استفاده کن.",
  "Library dictionary|A dictionary maps a key to a value. Use the book ID as key and stock as value. Assigning a value replaces the old one.|Stock A is four. What does bestand[\"A\"] = 2 do?|Compare assignment with subtraction.|It sets stock to two. Use -= 2 to subtract two from any starting stock."
 ],
 [
  "OOP und Spielfiguren|Eine Klasse ist ein Bauplan. Erzeuge zwei Figuren und speichere die Lebenspunkte jeweils in self.hp. Ein gemeinsamer Zähler wäre hier falsch.|Beide starten mit 5. Nur A verliert 2. Wie viele Punkte hat B?|Wem gehört self.hp beim Treffer?|B behält 5, weil nur das Objekt A geändert wurde.",
  "شیءگرایی در بازی|کلاس الگوی ساخت است. دو شخصیت بساز و جان هرکدام را در self.hp خودش نگه دار. شمارندهٔ مشترک اینجا اشتباه است.|هر دو ۵ جان دارند. فقط A دو جان از دست می‌دهد. B چند جان دارد؟|متغیر مربوط به کدام شیء تغییر کرده؟|B هنوز ۵ جان دارد چون فقط A تغییر کرده است.",
  "Game objects|A class is a blueprint. Create two characters and store health separately in self.hp. A shared counter would be wrong here.|Both start at 5. Only A loses 2. What is B’s health?|Which instance was updated?|B keeps 5 because only A changed."
 ]
],
'k10-projekt':[
 [
  "Vorgehensmodelle|Ein Vorgehensmodell ordnet die Projektarbeit. Beim Wasserfall folgen Phasen aufeinander. Iterativ baut man eine erste Version, holt Feedback und verbessert sie. Auch Iterationen brauchen ein Ziel.|Eine Schule kennt die Anforderungen an ihr Portal noch nicht genau. Wie prüfst du die Bedienung früh?|Wann können Schüler etwas ausprobieren?|Baue einen kleinen Prototyp, teste ihn mit der Klasse und ändere die Navigation vor der nächsten Runde. So erkennst du Missverständnisse früh.",
  "مدل‌های اجرای پروژه|مدل اجرا ترتیب کار را مشخص می‌کند. در مدل آبشاری مرحله‌ها پشت سر هم انجام می‌شوند. در مدل تکراری نسخهٔ اولیه می‌سازی، بازخورد می‌گیری و بهترش می‌کنی. هر دور هدف می‌خواهد.|نیازهای پورتال مکتب هنوز روشن نیست. چطور زود بفهمی استفاده از آن آسان است؟|شاگردان چه وقت می‌توانند آن را امتحان کنند؟|یک نمونهٔ کوچک بساز، با صنف آزمایش کن و منو را قبل از دور بعد اصلاح کن تا سوءتفاهم‌ها زود مشخص شود.",
  "Project approaches|Waterfall organizes work into successive phases. Iterative work builds an early version, collects feedback and improves it. Each cycle still needs a goal.|A school is unsure what its portal needs. How can you check usability early?|When can learners try it?|Test a small prototype with the class and revise navigation before the next cycle to catch misunderstandings early."
 ],
 [
  "Meilensteine|Ein Meilenstein markiert ein überprüfbares Ergebnis. Lege fest, was bis wann fertig sein muss und wer es prüft. Eine Tätigkeit allein ist kein Ergebnis.|Was ist genauer als „Netzwerk testen“?|Nenne ein sichtbares Prüfergebnis.|„Bis Freitag erreichen alle zehn PCs den Testserver und das Protokoll liegt vor.“ So kann das Team den Abschluss prüfen.",
  "نقطهٔ عطف پروژه|نقطهٔ عطف نتیجه‌ای قابل بررسی است. مشخص کن چه چیزی تا چه زمانی آماده شود و چه کسی آن را بررسی کند. نام فعالیت به‌تنهایی کافی نیست.|به‌جای «آزمایش شبکه» چه بنویسیم؟|نتیجهٔ قابل سنجش را بگو.|«تا جمعه هر ده کامپیوتر به سرور آزمایشی وصل می‌شوند و گزارش آماده است.» اکنون تیم می‌تواند پایان مرحله را بررسی کند.",
  "Milestones|A milestone marks a verifiable result. Define the outcome, deadline and reviewer. An activity alone is insufficient.|How can you improve “test the network”?|Specify measurable evidence.|“By Friday all ten PCs reach the test server and the report is ready.” The team can verify completion."
 ],
 [
  "Netzplan für eine Messe|FAZ ist der früheste Anfang, FEZ das früheste Ende. Addiere die Dauer zum FAZ. Bei mehreren Vorgängern zählt das späteste ihrer Enden.|Die Messeziele stehen nach Tag 1 fest. Das Konzept dauert 5 Tage. Wann endet es frühestens?|Die Zeitachse beginnt bei 0. Das Konzept startet bei 1.|FEZ = 1 + 5 = 6. Die fünf Tage sind die Dauer, nicht der Endzeitpunkt.",
  "نمودار زمان‌بندی نمایشگاه|FAZ زودترین شروع و FEZ زودترین پایان است. مدت را به شروع اضافه کن. اگر چند پیش‌نیاز داری، منتظر پایان آخرین آن‌ها بمان.|هدف‌های نمایشگاه بعد از یک روز مشخص می‌شوند. طراحی برنامه پنج روز زمان می‌برد. زودترین پایان چه وقت است؟|محور زمان از صفر شروع و طراحی در زمان ۱ آغاز می‌شود.|زمان پایان ۶ است چون ۱ + ۵ = ۶. پنج روز مدت فعالیت است.",
  "Trade fair project network|FAZ is the earliest start and FEZ the earliest finish. Add the duration to the start. With several prerequisites use the latest of their finishes.|Objectives are ready at time 1. Planning takes 5 days. When can it finish?|The timeline starts at zero. Planning starts at 1.|At time 6 because 1 + 5 = 6. Five days is the duration."
 ]

],
'k10-fuit':[
 [
  "Packet Tracer · Vier gleich große Netze|Teile 192.168.12.0/24 in vier gleich große Subnetze. Zwei weitere Netzbits ergeben /26. Jeder Block enthält 64 Adressen. Die Netzadressen enden auf 0, 64, 128 und 192. Ein Switch allein richtet diese Trennung nicht ein.|Welches Gateway erhält Netz 3, wenn der Router die erste nutzbare Adresse bekommt?|Zähle ab Netz 1. Reserviere Netzadresse und Broadcast.|192.168.12.129/26. Das dritte Netz reicht von .128 bis .191. Nur .129 bis .190 sind Hostadressen.",
  "پکت تریسر · چهار شبکهٔ مساوی|شبکهٔ ‎192.168.12.0/24 را به چهار بخش مساوی تقسیم کن. با گرفتن دو بیت، پیشوند ‎/26 می‌شود. هر بخش ۶۴ آدرس دارد و از ۰، ۶۴، ۱۲۸ و ۱۹۲ شروع می‌شود. اتصال سوئیچ به‌تنهایی این جداسازی را انجام نمی‌دهد.|اگر اولین آدرس قابل‌استفاده به روتر برسد، دروازهٔ شبکهٔ سوم چیست؟|از شبکهٔ اول بشمار و آدرس شبکه و پخش همگانی را کنار بگذار.|‎192.168.12.129/26 چون بخش سوم از ۱۲۸ تا ۱۹۱ است و میزبان‌ها از ۱۲۹ تا ۱۹۰ هستند.",
  "Packet Tracer · Four equal networks|Split 192.168.12.0/24 into four equal networks. Borrow two bits for /26. Blocks of 64 start at 0, 64, 128 and 192. Connecting a switch alone does not create this separation.|What is the third gateway if the router gets the first usable address?|Count from network one. Reserve network and broadcast addresses.|192.168.12.129/26. The block spans .128 to .191 and hosts use .129 through .190."
 ]
],
'k10-ittechnik':[
 [
  "Angebote vergleichen|Beim quantitativen Vergleich zählt der Endpreis. Ziehe zuerst den Rabatt ab und addiere dann den Versand. Beim qualitativen Vergleich zählen auch Kriterien wie Service.|A kostet 100 € mit 10 % Rabatt und 12 € Versand. B kostet 99 € frei Haus. Welches Angebot ist günstiger?|Der Rabatt gilt nur für die Ware.|B ist 3 € günstiger. A kostet 90 + 12 = 102 €. Ein besserer Service kann die Gesamtentscheidung ändern.",
  "مقایسهٔ پیشنهادها|در مقایسهٔ کمی قیمت نهایی مهم است. اول تخفیف کالا را کم کن و بعد هزینهٔ ارسال را بیفزا. در مقایسهٔ کیفی خدمات هم مهم است.|قیمت A صد یورو با ۱۰٪ تخفیف و ۱۲ یورو ارسال است. B با ارسال رایگان ۹۹ یورو است. کدام ارزان‌تر است؟|تخفیف فقط برای کالا است.|B سه یورو ارزان‌تر است چون A در مجموع ۱۰۲ یورو می‌شود. خدمات بهتر ممکن است انتخاب نهایی را تغییر دهد.",
  "Comparing offers|For a quantitative comparison, deduct the discount from the goods and add shipping. A qualitative comparison also considers service.|A costs €100 with 10% off and €12 shipping. B costs €99 delivered. Which is cheaper?|Only the goods are discounted.|B saves €3 because A costs €90 + €12 = €102. Service could affect the final choice."
 ],
 [
  "Stundensatz|Der kostendeckende Stundensatz verteilt Kosten auf abrechenbare Stunden. Teile die Jahreskosten durch diese Stunden. Pausen und Urlaub sind keine Kundenstunden.|60.000 € Kosten, 1.500 abrechenbare Stunden. Was kosten drei Stunden ohne Gewinn und Steuer?|Berechne zuerst eine Stunde.|120 €. Eine Stunde kostet 60.000 ÷ 1.500 = 40 €. Drei Stunden kosten dreimal so viel.",
  "نرخ ساعتی|برای پوشش هزینه‌ها، هزینهٔ سالانه را بر ساعت‌های قابل‌محاسبه برای مشتری تقسیم کن. مرخصی و استراحت را جزو این ساعت‌ها نگیر.|با هزینهٔ ۶۰ هزار یورو و ۱۵۰۰ ساعت، سه ساعت کار بدون سود و مالیات چقدر می‌شود؟|اول نرخ یک ساعت را به دست بیاور.|۱۲۰ یورو. تقسیم ۶۰ هزار بر ۱۵۰۰ می‌شود ۴۰ یورو برای هر ساعت. آن را در سه ضرب کن.",
  "Hourly cost|Divide annual costs by billable hours to find the break-even hourly rate. Do not count holidays as billable time.|Annual costs are €60,000 for 1,500 billable hours. What do three hours cost before profit and tax?|Start with one hour.|€120 because €60,000 divided by 1,500 gives €40 per hour."
 ]
,
 [
  "Green IT und Stromkosten|Watt misst Leistung. Für die Energie in kWh multiplizierst du die mittlere Leistung in kW mit den Betriebsstunden. Vergleiche bei gleicher Arbeit auch Lebensdauer und Reparierbarkeit.|Ein PC spart 30 W an 200 Tagen je 8 Stunden. Was spart er bei 0,30 €/kWh?|Teile Watt durch 1.000. Nutze die tatsächliche Leistungsdifferenz statt der Netzteilangabe.|0,03 × 1.600 = 48 kWh. Das spart 14,40 €.",
  "مصرف برق و فناوری سبز|وات توان است. برای انرژی، توان متوسط به کیلووات را در ساعت کار ضرب کن. برای کار مشابه عمر دستگاه و تعمیرپذیری هم مهم است.|کامپیوتر روزی ۸ ساعت برای ۲۰۰ روز، ۳۰ وات کمتر مصرف می‌کند. با قیمت ۳۰ سنت برای هر کیلووات‌ساعت چقدر صرفه‌جویی می‌شود؟|وات را بر هزار تقسیم کن. توان اسمی منبع تغذیه را به‌جای اختلاف واقعی نگیر.|۰٫۰۳ ضرب در ۱۶۰۰ برابر ۴۸ کیلووات‌ساعت است. هزینه ۱۴٫۴۰ یورو کمتر می‌شود.",
  "Green IT and electricity|Watts measure power. Multiply average kW by running hours for kWh. Compare repairability and lifetime for the same workload too.|A PC saves 30 W for 8 hours on 200 days. What does it save at €0.30 per kWh?|Divide watts by 1,000. Use measured savings rather than the power supply rating.|0.03 × 1,600 = 48 kWh, saving €14.40."
 ],
 [
  "M.2, SATA und NVMe|M.2 beschreibt die Bauform. Eine M.2-SSD kann SATA oder PCIe mit NVMe nutzen. Prüfe Länge, Anschluss und unterstützte Schnittstelle im Handbuch.|Funktioniert eine M.2-SATA-SSD in einem reinen PCIe-Steckplatz?|Mechanische Passform allein reicht nicht.|Nein. Der Anschluss bietet kein SATA-Signal. NVMe über PCIe kann je nach Generation und Anzahl der Lanes mehr Daten pro Sekunde übertragen.",
  "تفاوت M.2 و NVMe|M.2 شکل فیزیکی را مشخص می‌کند. درایو ممکن است SATA یا PCIe با پروتکل NVMe باشد. طول، اتصال و رابط پشتیبانی‌شده را در دفترچه بررسی کن.|آیا مدل M.2 SATA در جایگاهی که فقط PCIe دارد کار می‌کند؟|جا رفتن قطعه کافی نیست.|خیر، رابط SATA در دسترس نیست. سرعت بالاتر NVMe روی PCIe به نسل و تعداد مسیرهای ارتباطی هم بستگی دارد.",
  "M.2, SATA and NVMe|M.2 describes the form factor. An M.2 SSD may use SATA or PCIe with NVMe. Check length, connector and supported interfaces in the manual.|Does an M.2 SATA drive work in a PCIe-only slot?|Physical fit alone is insufficient.|No. The slot lacks SATA signaling. NVMe over PCIe can offer higher throughput depending on generation and lane count."
 ]
],
'k10-pug':[
 [
  "Betriebsrat und Beteiligung|Der Betriebsrat vertritt die Beschäftigten. Prüfe im Fall, wer aktiv wird. Bei Information erhält er Angaben, bei Beratung bespricht er Pläne, bei einer Initiative macht er selbst einen Vorschlag.|Der Betriebsrat schlägt selbst eine neue Pausenregelung vor. Welche Rolle zeigt das?|Wer startet die Diskussion?|Das ist eine Initiative. Der Betriebsrat bringt die Idee ein. Daraus allein folgt noch keine endgültige Entscheidung.",
  "شورای کارکنان و مشارکت|شورای کارکنان نمایندهٔ کارمندان است. ببین چه کسی اقدام می‌کند. در اطلاع‌رسانی شورا خبر می‌گیرد، در مشورت طرح را بررسی می‌کند و در ابتکار خودش پیشنهاد می‌دهد.|شورا برای وقت استراحت طرح تازه‌ای پیشنهاد می‌دهد. این کدام نقش است؟|چه کسی بحث را آغاز کرد؟|ابتکار است چون پیشنهاد از شورا آمده است. پیشنهاد به‌تنهایی به معنی تصمیم نهایی نیست.",
  "Works council participation|The works council represents employees. Identify who acts. Information means receiving facts, consultation means discussing plans and initiative means proposing a change.|The council proposes a new break schedule. Which role does this illustrate?|Who starts the discussion?|Initiative. The council proposes the change. A proposal alone is not a final decision."
 ]
],
'k10-bgwp':[
 [
  "GmbH und Kapitalgesellschaft|Die GmbH ist eine Kapitalgesellschaft. Unterscheide die Gesellschafter, die Anteile halten, von der Geschäftsführung, die das Unternehmen leitet.|Zwei Personen besitzen Anteile. Eine dritte Person übernimmt die Geschäftsführung. Wird sie dadurch automatisch Gesellschafterin?|Trenne die Aufgabe von der Beteiligung.|Nein. Die Leitungsaufgabe allein überträgt keinen Geschäftsanteil.",
  "شرکت GmbH|این نوع شرکت از شرکت‌های سرمایه‌ای است. شریک سهم دارد و مدیر امور شرکت را اداره می‌کند. ممکن است یک نفر هر دو نقش را داشته باشد.|دو نفر سهم دارند و نفر سوم مدیر می‌شود. آیا خودکار شریک می‌شود؟|وظیفهٔ مدیریت را از مالکیت جدا کن.|خیر. تعیین مدیر به‌تنهایی سهمی به او منتقل نمی‌کند.",
  "GmbH and ownership|A GmbH is a capital company. Shareholders own shares and management runs the business. One person may have both roles.|Two people hold shares and a third becomes manager. Does that automatically make the manager a shareholder?|Separate duties from ownership.|No. Appointment as manager alone does not transfer shares."
 ]
],
};
