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
 ],
 [
  "Fehler abfangen · try und except|Ein Laufzeitfehler kann das Programm stoppen. Setze nur die gefährdete Umwandlung in try. Fange ValueError mit except ab und fordere eine neue Eingabe an. Ein allgemeines except verdeckt auch Programmfehler.|Was passiert bei int(\"3.5\") in Python?|Prüfe, ob der Text eine ganze Zahl darstellt.|ValueError. Der Punkt gehört nicht zu einer Ganzzahl. Für Dezimalwerte passt float(\"3.5\").",
  "مدیریت خطا در پایتون|خطای زمان اجرا ممکن است برنامه را متوقف کند. تبدیل ورودی را در try بگذار، با except ValueError خطای تبدیل را بگیر و ورودی تازه بخواه. گرفتن همهٔ خطاها می‌تواند عیب دیگری را پنهان کند.|دستور int(\"3.5\") چه می‌کند؟|آیا متن نشان‌دهندهٔ عدد صحیح است؟|خطای ValueError رخ می‌دهد. نقطه در متن عدد صحیح مجاز نیست. برای اعشار از float(\"3.5\") استفاده کن.",
  "Handling exceptions|A runtime error can stop execution. Put the conversion in try, catch ValueError and request another input. Catching every error can hide bugs.|What happens with int(\"3.5\") in Python?|Is the string an integer literal?|It raises ValueError because the string contains a decimal point. Use float(\"3.5\") for decimals."
 ],
 [
  "Parallelisierung|Unabhängige Aufgaben können gleichzeitig laufen. Zeichne zuerst die Abhängigkeiten, gruppiere unabhängige Schritte und warte vor dem Zusammenführen auf beide Ergebnisse. Gemeinsame Änderungen können Daten verfälschen.|Zwei unabhängige Prüfungen dauern 4 und 7 Sekunden. Danach dauert der Bericht 2 Sekunden. Ideale Gesamtdauer bei parallelem Start?|Der Bericht braucht beide Ergebnisse.|9 Sekunden. Die längere Prüfung bestimmt die Wartezeit. Nacheinander wären es 13 Sekunden.",
  "اجرای موازی|کارهای مستقل می‌توانند هم‌زمان اجرا شوند. وابستگی‌ها را مشخص کن، کارهای مستقل را باهم آغاز کن و قبل از ترکیب منتظر هر دو نتیجه بمان. تغییر هم‌زمان دادهٔ مشترک ممکن است نتیجه را خراب کند.|دو آزمایش مستقل ۴ و ۷ ثانیه و گزارش بعدی ۲ ثانیه زمان می‌گیرند. زمان ایده‌آل اجرای موازی چقدر است؟|گزارش به هر دو نتیجه نیاز دارد.|۹ ثانیه. باید ۷ ثانیه منتظر آزمایش طولانی‌تر ماند و سپس ۲ ثانیه برای گزارش. اجرای پشت سر هم ۱۳ ثانیه است.",
  "Parallel execution|Map dependencies, run independent tasks together and wait for both before combining results. Concurrent writes to shared data can corrupt results.|Two checks take 4 and 7 seconds. A final report takes 2 more. Ideal parallel time?|Both results are needed.|9 seconds. Wait for the longer check and add 2 seconds. Sequential execution takes 13."
 ],
 [
  "IP-Adresse mit Bedingungen prüfen|Zerlege die Eingabe am Punkt. Prüfe genau vier Teile, jeweils nur ASCII-Ziffern und einen Wert von 0 bis 255. Prüfe leere Teile vor int().|Warum ist 10.1.256.4 ungültig?|Wie viele Werte hat ein Byte?|Ein Byte hat 256 Werte ab 0. Der größte Wert ist 255. Der dritte Teil überschreitet ihn.",
  "بررسی آدرس IPv4 با شرط|متن را از روی نقطه جدا کن. باید چهار بخش داشته باشد و هر بخش فقط شامل رقم‌های انگلیسی و مقداری از صفر تا ۲۵۵ باشد. پیش از تبدیل، بخش خالی را رد کن.|چرا ‎10.1.256.4 معتبر نیست؟|یک بایت چند مقدار می‌گیرد؟|۲۵۶ مقدار از صفر شروع می‌شوند، پس بزرگ‌ترین مقدار ۲۵۵ است. بخش سوم بیش از حد است.",
  "Validating IPv4 with conditions|Split on dots. Require four nonempty parts with ASCII digits and values from 0 to 255. Check for empty parts before conversion.|Why is 10.1.256.4 invalid?|How many values fit in a byte?|256 values start at zero, so the maximum is 255. The third part exceeds it."
 ]
,
 [
  "Netzwerkgeräte überwachen|Speichere Namen und Auslastung in gleicher Reihenfolge. Prüfe für jeden Index zuerst Last < 50, danach Last < 80, sonst ist das Gerät überlastet. Erhöhe nur im letzten Zweig den Zähler. Prüfe vorab, ob beide Listen gleich lang sind.|Welche Zustände liefern 65, 85, 45 und 95 Prozent? Was passiert bei genau 80?|Nach dem ersten Vergleich bleiben nur Werte ab 50 übrig.|Beobachten, überlastet, normal, überlastet. Der Zähler ist 2. Genau 80 ist ebenfalls überlastet, weil 80 < 80 falsch ist.",
  "کنترل بار دستگاه‌های شبکه|نام و بار دستگاه‌ها را به ترتیب یکسان ذخیره کن. اول بررسی کن بار زیر ۵۰ است، سپس زیر ۸۰، در غیر این صورت دستگاه زیر بار بیش از حد است. شمارنده را فقط در شاخهٔ آخر زیاد کن. طول دو فهرست را پیشاپیش بسنج.|برای ۶۵، ۸۵، ۴۵ و ۹۵ درصد چه وضعیتی داریم؟ خود ۸۰ چطور؟|بعد از شرط اول فقط مقادیر ۵۰ به بالا باقی می‌مانند.|به ترتیب نیاز به بررسی، اضافه‌بار، عادی و اضافه‌بار. شمارنده ۲ است. ۸۰ هم اضافه‌بار است چون از ۸۰ کوچک‌تر نیست.",
  "Monitoring devices|Keep names and loads in matching order. Check equal lengths. For each index test load < 50, then load < 80, otherwise count an overloaded device.|Classify 65, 85, 45 and 95 percent. What about 80?|After the first test only values of at least 50 remain.|Observe, overloaded, normal, overloaded. Count 2. Exactly 80 is overloaded because 80 < 80 is false."
 ],
 [
  "Listen filtern und auswerten|Gehe die Liste [3, 8, 2, 15, 6] einmal durch. Addiere jeden Wert zur Summe und speichere sein Quadrat in einer neuen Liste. Gib nur Werte über 5 aus. Teile erst am Ende durch die Anzahl aller Werte.|Was sind Ausgabe, Mittelwert und Quadrate?|Die Bedingung betrifft nur die Ausgabe. Teile nie durch die Länge einer leeren Liste.|Ausgabe 8, 15, 6. Summe 34, Mittelwert 34 ÷ 5 = 6,8. Quadrate [9, 64, 4, 225, 36]. Die ursprüngliche Liste bleibt gleich.",
  "فیلتر و محاسبه روی فهرست|روی فهرست ‎[3, 8, 2, 15, 6] یک بار حلقه بزن. هر عدد را به مجموع بیفزا و مربعش را در فهرست تازه ذخیره کن. فقط اعداد بزرگ‌تر از پنج را چاپ کن. در پایان مجموع را بر تعداد همهٔ عددها تقسیم کن.|خروجی، میانگین و مربع‌ها چیست؟|شرط فقط برای چاپ است. برای فهرست خالی بر صفر تقسیم نکن.|خروجی ۸، ۱۵، ۶ است. مجموع ۳۴ و میانگین ۶٫۸ است. مربع‌ها ‎[9, 64, 4, 225, 36] هستند. فهرست اصلی تغییری نمی‌کند.",
  "Filtering and aggregation|Walk through [3, 8, 2, 15, 6]. Sum all values, append each square to another list, and print only values above 5. Divide by the full count at the end.|Find the output, mean and squares.|Filter only the printed values. Guard against empty lists.|Print 8, 15, 6. Sum 34, mean 34 ÷ 5 = 6.8. Squares [9, 64, 4, 225, 36]. The original list is unchanged."
 ],
 [
  "Logische Bedingungen beim Einlass|In diesem Übungsszenario brauchen unter 18-Jährige eine Begleitung, einen Beginn vor 20 Uhr und höchstens 80 % Auslastung. Verknüpfe alle drei Bedingungen mit UND. Teste Grenzwerte einzeln.|Eine 17-jährige Person kommt begleitet. Einlass bei Beginn 19:59 und 80 %? Und bei 20:00?|„Vor“ schließt den Grenzwert aus. „Höchstens“ schließt ihn ein.|Um 19:59 ja, denn alle Bedingungen stimmen. Um 20:00 nein, weil der Beginn nicht mehr vor 20 Uhr liegt.",
  "شرط‌های منطقی ورود|در این مثال آموزشی فرد زیر ۱۸ سال باید همراه داشته باشد، زمان شروع قبل از ساعت ۲۰ و ظرفیت پرشده حداکثر ۸۰ درصد باشد. هر سه را با «و» ترکیب کن. مرز هر شرط را جدا بررسی کن.|فرد ۱۷ ساله همراه دارد. با شروع ۱۹:۵۹ و ظرفیت ۸۰ درصد اجازه دارد؟ در ۲۰:۰۰ چطور؟|«قبل از» شامل مرز نیست. «حداکثر» شامل مرز است.|در ۱۹:۵۹ بله چون هر سه شرط درست‌اند. در ۲۰:۰۰ خیر چون دیگر پیش از ساعت ۲۰ نیست.",
  "Boolean admission rules|In this exercise a minor needs an adult companion, a start before 20:00 and occupancy at most 80%. Combine all three with AND and test boundaries.|An accompanied 17-year-old arrives at 80% occupancy. Is a 19:59 start allowed? What about 20:00?|Before excludes equality. At most includes it.|Yes at 19:59 because all checks pass. No at 20:00 because the time check fails."
 ],
 [
  "UML und Klassen|Ein Attribut speichert Zustand, etwa level als int. Der Konstruktor setzt Startwerte. Eine Methode ändert das Objekt. In entwickeln(neues_level: int): void ist neues_level der Eingang und void bedeutet keinen Rückgabewert.|Darf eine void-Methode trotzdem das Level von 2 auf 3 setzen?|Trenne die Änderung am Objekt vom Ergebnis des Aufrufs.|Ja. Die Methode kann das Attribut ändern, ohne einen Wert zurückzugeben. Prüfe danach das Level der Figur.",
  "کلاس و UML|ویژگی وضعیت را نگه می‌دارد، مثلاً level یک عدد صحیح است. سازنده مقدار آغازین می‌دهد. متد رفتار را مشخص می‌کند. در ‎entwickeln(neues_level: int): void ورودی یک عدد است و void یعنی خروجی برنمی‌گردد.|آیا چنین متدی می‌تواند مرحله را از ۲ به ۳ تغییر دهد؟|تغییر وضعیت شیء را از مقدار بازگشتی جدا کن.|بله. متد می‌تواند ویژگی را تغییر دهد بدون آنکه چیزی برگرداند. پس از فراخوانی، مرحلهٔ شخصیت را بررسی کن.",
  "UML classes|Attributes hold state such as an integer level. A constructor sets initial values. In entwickeln(neues_level: int): void the parameter is an integer and void indicates no returned value.|Can this method still change level 2 to 3?|Separate state changes from returned values.|Yes. It can update the attribute without returning anything. Inspect the character afterwards."
 ]
,
 [
  "Bibliothek · Rückgabe prüfen|Eine Funktion erhält Benutzer-ID und Buch-ID. Suche die offene Ausleihe genau dieses Benutzers. Schließe sie nur bei einem Treffer und erhöhe den Bestand einmal. Die Historie bleibt erhalten.|Das Buch wurde bereits zurückgegeben. Was passiert beim zweiten Scan?|Eine alte Ausleihe ist kein offener Vorgang.|Melde, dass keine offene Ausleihe vorliegt. Eine zweite Erhöhung würde ein zusätzliches Exemplar vortäuschen.",
  "کتابخانه و پس دادن کتاب|تابع شناسهٔ کاربر و کتاب را می‌گیرد. امانت فعال همین کاربر را جست‌وجو کن. اگر پیدا شد آن را ببند و موجودی را یک بار زیاد کن. سابقه باقی می‌ماند.|کتاب قبلاً پس داده شده است. اگر دوباره اسکن شود چه می‌شود؟|سابقهٔ قبلی با امانت فعال فرق دارد.|پیام بده که امانت بازی وجود ندارد. افزایش دوبارهٔ موجودی یک نسخهٔ خیالی ایجاد می‌کند.",
  "Library returns|A function receives a user ID and a book ID. Find that user’s open loan. Close it and increase stock once only if found. Preserve history.|What if a returned book is scanned again?|A historic record need not be active.|Report no open loan. Increasing stock again would invent a copy."
 ],
 [
  "Versandkosten und Sichtbarkeit|ShippingCalculator speichert maxWeight, expressSurcharge, upTo10kg und above10kg als private double-Werte. In UML bedeutet − privat und + öffentlich. Prüfe je Paket die Gewichtsgrenze, wähle den Tarif und addiere Express nur bei Bedarf.|Beispiel mit maximal 20 kg, bis 10 kg 5 €, darüber 8 €, Express 3 €. Was kosten 10 kg mit Express und 12 kg normal zusammen?|Genau 10 kg gehören zum ersten Tarif.|5 + 3 + 8 = 16 €. Die öffentliche Methode gibt die Gesamtsumme zurück. Die internen Preise bleiben privat.",
  "هزینهٔ ارسال و سطح دسترسی|کلاس ShippingCalculator حداکثر وزن، هزینهٔ فوری و دو نرخ وزن را به صورت double خصوصی نگه می‌دارد. در UML منفی یعنی خصوصی و مثبت یعنی عمومی. اول وزن مجاز، سپس نرخ و در آخر هزینهٔ فوری را بررسی کن.|حداکثر وزن ۲۰ کیلو، تا ۱۰ کیلو ۵ یورو، بیشتر از آن ۸ و ارسال فوری ۳ یورو است. یک بستهٔ ۱۰ کیلویی فوری و ۱۲ کیلویی عادی چقدر می‌شود؟|خود ۱۰ کیلو هم در نرخ اول است.|۵ به‌علاوهٔ ۳ و ۸ می‌شود ۱۶ یورو. متد عمومی مجموع را برمی‌گرداند و نرخ‌های داخلی خصوصی می‌مانند.",
  "Shipping calculator and visibility|ShippingCalculator has private double attributes for maximum weight, express fee and two rates. UML uses − for private and + for public. Check weight, choose the rate and add express if requested.|Maximum 20 kg. Up to 10 kg costs €5, heavier costs €8, express adds €3. Total for 10 kg express and 12 kg standard?|Exactly 10 kg uses the lower rate.|€5 + €3 + €8 = €16. The public method returns the total while rates remain private."
 ]
,
 [
  "Vererbung und Überschreiben|Die Basisklasse Figur enthält Name und Lebenspunkte. Die Unterklasse Heiler übernimmt diese Merkmale und ergänzt heilen(). Definiert sie angreifen() neu, überschreibt sie die geerbte Methode.|Muss der Name in jeder Unterklasse erneut angelegt werden?|Unterscheide gemeinsame Merkmale und besondere Fähigkeiten.|Nein. Initialisiere die gemeinsamen Daten im Basiskonstruktor, etwa über super().__init__(name, hp). So vermeidest du doppelte Logik.",
  "وراثت و بازنویسی متد|کلاس پایهٔ شخصیت نام و جان را دارد. کلاس فرزند درمانگر این ویژگی‌ها را به ارث می‌برد و قابلیت درمان را اضافه می‌کند. اگر متد حمله را دوباره تعریف کند رفتار قبلی را بازنویسی می‌کند.|آیا باید نام در هر فرزند دوباره ساخته شود؟|ویژگی مشترک را از توانایی ویژه جدا کن.|خیر. با ‎super().__init__(name, hp) داده‌های مشترک را در سازندهٔ پایه مقداردهی کن تا منطق تکرار نشود.",
  "Inheritance and overriding|A base character holds name and health. A healer subclass inherits these and adds healing. Defining its own attack method overrides the inherited behavior.|Must every subclass reimplement name handling?|Separate shared state from special abilities.|No. Call the base initializer with super().__init__(name, hp) to reuse common logic."
 ],
 [
  "Würfelprojekt und Spielzustand|Speichere Würfelwerte in einer Liste und Punkte pro Person in einem Dictionary. Lege fest, welche Würfel gehalten werden. Ersetze bei einem neuen Wurf nur die übrigen Positionen.|Die Liste ist [2, 5, 2, 4, 6]. Beide Zweien bleiben. Welche Python-Indizes werden neu gewürfelt?|Der erste Index ist 0.|Die Indizes 1, 3 und 4. An 0 und 2 stehen die gehaltenen Zweien. Ändere nur die ausgewählten Einträge.",
  "پروژهٔ تاس و وضعیت بازی|نتیجهٔ تاس‌ها را در فهرست و امتیاز هر نفر را در دیکشنری نگه دار. مشخص کن کدام تاس‌ها ثابت می‌مانند و فقط بقیه را دوباره بینداز.|در فهرست ‎[2, 5, 2, 4, 6] هر دو عدد ۲ می‌مانند. کدام اندیس‌های پایتون تغییر می‌کنند؟|اندیس اول صفر است.|اندیس‌های ۱، ۳ و ۴ تغییر می‌کنند. در صفر و ۲ تاس‌های ثابت هستند.",
  "Dice project and state|Store dice in a list and player scores in a dictionary. Record held dice and reroll only the remaining positions.|With [2, 5, 2, 4, 6] hold both twos. Which Python indices are rerolled?|Indexing starts at zero.|Indices 1, 3 and 4. Positions 0 and 2 hold the twos."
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
,
 [
  "Gesamtpuffer und freier Puffer|Der Gesamtpuffer zeigt, wie weit sich ein Vorgang ohne Verschiebung des Projektendes verzögern darf. Rechne SAZ minus FAZ. Für den freien Puffer ziehst du vom kleinsten FAZ der direkten Nachfolger das eigene FEZ ab. Hier gelten Ende-Anfang-Beziehungen ohne Zeitabstand.|FAZ 3, FEZ 7, SAZ 6. Die Nachfolger starten frühestens bei 8 und 10. Wie groß sind beide Puffer?|Für den freien Puffer zählt der frühere Nachfolger.|Gesamtpuffer 6 − 3 = 3. Freier Puffer 8 − 7 = 1. Zwei Tage Verzögerung verschieben bereits einen Nachfolger, aber noch nicht das Projektende.",
  "زمان شناور کل و آزاد|شناوری کل زمان تأخیر مجاز بدون عقب افتادن پایان پروژه است. از آخرین شروع مجاز، اولین شروع را کم کن. برای شناوری آزاد، پایان زودترین حالت فعالیت را از زودترین شروع جانشین‌ها کم کن. فرض بر وابستگی پایان به شروع بدون فاصله است.|شروع زودترین ۳، پایان زودترین ۷ و شروع دیرترین ۶ است. کارهای بعدی در ۸ و ۱۰ شروع می‌شوند. دو شناوری چندند؟|برای شناوری آزاد، عدد کوچک‌تر را بگیر.|کل برابر ۶ منهای ۳ یعنی ۳ است. آزاد برابر ۸ منهای ۷ یعنی ۱ است. دو روز تأخیر کار بعدی را عقب می‌اندازد ولی هنوز پایان پروژه را تغییر نمی‌دهد.",
  "Total and free float|Total float is latest minus earliest start without delaying project completion. For zero-lag finish-to-start links, free float is the earliest successor start minus this task’s earliest finish.|Earliest start 3, finish 7, latest start 6. Successors start at 8 and 10. Find both floats.|Use the earlier successor.|Total float is 6 − 3 = 3. Free float is 8 − 7 = 1. A two-day delay moves a successor without delaying completion."
 ]
,
 [
  "Kapazitätsplanung|Liste Personal, Geräte und Material auf. Schätze den Bedarf je Zeitraum, ermittle verfügbare Kapazität, vergleiche beide und löse Engpässe durch Verschieben oder zusätzliche Ressourcen.|Zwei Personen haben je sechs freie Stunden. Für die Installation sind 15 Personenstunden nötig. Reicht der Tag?|Addiere verfügbare Stunden, nicht die Anzahl der Personen.|Es fehlen drei Personenstunden. Auch bei 12 Stunden Gesamtangebot kann ein einzelnes Testgerät zusätzlich zum Engpass werden.",
  "برنامه‌ریزی ظرفیت|افراد، تجهیزات و مواد را فهرست کن. نیاز زمانی را تخمین بزن، ظرفیت آزاد را پیدا کن، مقایسه کن و کمبود را با تغییر زمان یا افزودن منابع حل کن.|دو نفر هرکدام شش ساعت فرصت دارند. نصب به ۱۵ نفرساعت نیاز دارد. یک روز کافی است؟|ساعت‌های آزاد را جمع کن.|خیر، سه نفرساعت کم است. حتی با ۱۲ نفرساعت موجود ممکن است تنها یک دستگاه آزمایشی هم مانع اجرای هم‌زمان شود.",
  "Capacity planning|List people, tools and materials. Estimate demand per interval, check available capacity, compare and resolve shortages by rescheduling or adding resources.|Two people each have six hours available. Installation needs 15 person-hours. Is one day enough?|Sum available hours.|No. The shortfall is three person-hours. A single shared test device can also limit parallel work."
 ]
,
 [
  "Teambildung nach Tuckman|Im Forming orientiert sich die Gruppe. Im Storming entstehen Konflikte um Rollen. Im Norming vereinbart das Team Regeln. Im Performing arbeitet es eingespielt. Im Adjourning wird die Zusammenarbeit abgeschlossen. Rückschritte sind möglich.|Zwei Personen streiten darüber, wer Änderungen am Server freigibt. Was hilft?|Geht es um technische Leistung oder Zuständigkeit?|Das passt zum Storming. Vereinbart eine Zuständigkeit und einen Vertretungsplan. Solche Regeln unterstützen das Norming.",
  "مراحل تشکیل تیم تاکمن|در Forming افراد آشنا می‌شوند. در Storming اختلاف نقش‌ها آشکار می‌شود. در Norming قواعد تعیین می‌شود. در Performing تیم هماهنگ کار می‌کند و در Adjourning همکاری پایان می‌یابد. برگشت به مرحلهٔ قبلی ممکن است.|دو نفر اختلاف دارند چه کسی تغییر سرور را تأیید کند. چه باید کرد؟|بحث دربارهٔ توان فنی است یا مسئولیت؟|این نشانهٔ Storming است. مسئول تأیید و جانشین را مشخص کنید. این توافق به مرحلهٔ Norming کمک می‌کند.",
  "Team development|In forming members find their bearings. Storming exposes conflicts, norming sets rules, performing brings coordinated work and adjourning closes cooperation. Teams can revisit earlier stages.|Two members disagree about who approves server changes. What helps?|Is the issue technical performance or responsibility?|This suggests storming. Agree on an approver and backup. Such rules help the team move toward norming."
 ]

],
'k10-fuit':[
 [
  "Packet Tracer · Vier gleich große Netze|Teile 192.168.12.0/24 in vier gleich große Subnetze. Zwei weitere Netzbits ergeben /26. Jeder Block enthält 64 Adressen. Die Netzadressen enden auf 0, 64, 128 und 192. Ein Switch allein richtet diese Trennung nicht ein.|Welches Gateway erhält Netz 3, wenn der Router die erste nutzbare Adresse bekommt?|Zähle ab Netz 1. Reserviere Netzadresse und Broadcast.|192.168.12.129/26. Das dritte Netz reicht von .128 bis .191. Nur .129 bis .190 sind Hostadressen.",
  "پکت تریسر · چهار شبکهٔ مساوی|شبکهٔ ‎192.168.12.0/24 را به چهار بخش مساوی تقسیم کن. با گرفتن دو بیت، پیشوند ‎/26 می‌شود. هر بخش ۶۴ آدرس دارد و از ۰، ۶۴، ۱۲۸ و ۱۹۲ شروع می‌شود. اتصال سوئیچ به‌تنهایی این جداسازی را انجام نمی‌دهد.|اگر اولین آدرس قابل‌استفاده به روتر برسد، دروازهٔ شبکهٔ سوم چیست؟|از شبکهٔ اول بشمار و آدرس شبکه و پخش همگانی را کنار بگذار.|‎192.168.12.129/26 چون بخش سوم از ۱۲۸ تا ۱۹۱ است و میزبان‌ها از ۱۲۹ تا ۱۹۰ هستند.",
  "Packet Tracer · Four equal networks|Split 192.168.12.0/24 into four equal networks. Borrow two bits for /26. Blocks of 64 start at 0, 64, 128 and 192. Connecting a switch alone does not create this separation.|What is the third gateway if the router gets the first usable address?|Count from network one. Reserve network and broadcast addresses.|192.168.12.129/26. The block spans .128 to .191 and hosts use .129 through .190."
 ],
 [
  "Packet Tracer · Letzte Hostadresse als Gateway|Im Beispiel 192.168.172.0/26 ist die Blockgröße 64. Markiere zuerst Netz und Broadcast. Vergib ab der ersten Hostadresse die PCs und reserviere die letzte Hostadresse für den Router. Teste zuerst das Gateway, dann den entfernten PC.|Welche Werte braucht PC 1 und warum scheitert .63 als Gateway?|Die nächste Netzadresse ist .64.|PC 1 erhält 192.168.172.1, Maske 255.255.255.192 und Gateway 192.168.172.62. Die .63 ist Broadcast. Für andere Netze muss der Router auch einen passenden Weiterleitungsweg haben.",
  "پکت تریسر و آخرین آدرس میزبان|برای مثال ‎192.168.172.0/26 اندازهٔ بلوک ۶۴ است. آدرس شبکه و پخش همگانی را مشخص کن. اولین آدرس قابل‌استفاده را به کامپیوتر و آخرین را به روتر بده. اول دروازه و سپس کامپیوتر شبکهٔ دیگر را پینگ کن.|تنظیمات کامپیوتر اول چیست و چرا ۶۳ دروازه نمی‌شود؟|شبکهٔ بعدی از ۶۴ شروع می‌شود.|آدرس ‎192.168.172.1، ماسک ‎255.255.255.192 و دروازه ‎192.168.172.62 است. عدد ۶۳ آدرس پخش است. روتر برای ارسال به شبکهٔ دیگر مسیر مناسب هم لازم دارد.",
  "Packet Tracer · Last host as gateway|For 192.168.172.0/26 mark the network and broadcast in the block of 64. Assign PCs from the first host and reserve the last for the router. Ping the gateway before a remote PC.|What does PC 1 need and why cannot .63 be the gateway?|The next network starts at .64.|Use 192.168.172.1, mask 255.255.255.192 and gateway 192.168.172.62. The .63 is broadcast. The router also needs a route to the remote network."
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
 ],
 [
  "CPU und Cache|Die CPU holt Befehle, entschlüsselt sie und führt sie aus. Häufig benötigte Daten liegen möglichst im schnellen Cache. Fehlen sie dort, muss die CPU auf langsamere Speicher zugreifen.|Ist eine CPU mit 4 GHz immer schneller als eine mit 3 GHz?|Vergleiche die Arbeit pro Takt und die Aufgabe.|Nein. Architektur, Cache und nutzbare Kerne beeinflussen die Laufzeit. Vergleiche dasselbe Programm unter gleichen Bedingungen.",
  "پردازنده و حافظهٔ کش|پردازنده دستور را می‌خواند، رمزگشایی می‌کند و اجرا می‌کند. داده‌های پراستفاده در کش سریع نگهداری می‌شوند. اگر داده آنجا نباشد باید از حافظه‌ای کندتر خوانده شود.|آیا پردازندهٔ ۴ گیگاهرتزی همیشه سریع‌تر از ۳ گیگاهرتزی است؟|مقدار کار در هر چرخه و نوع کار را مقایسه کن.|خیر. معماری، کش و هسته‌های قابل‌استفاده مؤثرند. یک برنامه را در شرایط یکسان مقایسه کن.",
  "CPU and cache|The CPU fetches, decodes and executes instructions. A cache holds frequently accessed data. A miss can require slower memory access.|Is a 4 GHz CPU always faster than a 3 GHz CPU?|Consider work per cycle.|No. Architecture, cache and usable cores matter. Test the same workload."
 ],
 [
  "RAM und ECC|RAM hält aktive Programme und Daten vorübergehend bereit. ECC ergänzt Prüfbits, um bestimmte Speicherfehler zu erkennen und zu korrigieren. Prüfe CPU, Mainboard und Modul zusammen.|Ersetzt ECC ein Backup bei Stromausfall?|Unterscheide Bitfehler und Datenverlust.|Nein. Auch ECC-RAM ist normalerweise flüchtig. Eine Sicherung muss unabhängig erhalten bleiben.",
  "حافظهٔ RAM و ECC|رم برنامه‌ها و داده‌های فعال را موقت نگه می‌دارد. ECC با بیت‌های کنترلی بعضی خطاها را شناسایی و اصلاح می‌کند. پشتیبانی پردازنده، مادربرد و ماژول را بررسی کن.|آیا ECC هنگام قطع برق جای پشتیبان را می‌گیرد؟|خطای بیت را از پاک شدن حافظه جدا کن.|خیر. رم ECC معمولی هم با قطع برق اطلاعاتش را از دست می‌دهد. نسخهٔ پشتیبان باید جدا بماند.",
  "RAM and ECC|RAM temporarily stores active code and data. ECC adds check bits to detect and correct certain errors. Verify CPU, board and module support.|Does ECC replace a backup during a power failure?|Distinguish bit errors from data loss.|No. Ordinary ECC RAM is volatile too. A backup must survive independently."
 ],
 [
  "Firmware und Betriebssystem|Nach dem Einschalten initialisiert die Firmware Hardware. UEFI kann einen Bootloader starten, der das Betriebssystem lädt. Erst danach starten die üblichen Anwendungen.|Der PC öffnet nur das UEFI. Was prüfst du zuerst?|Suche den Datenträger und den Starteintrag.|Prüfe, ob die SSD erkannt wird und ein passender Boot-Eintrag gewählt ist. Eine fehlende App erklärt diesen frühen Fehler nicht.",
  "میان‌افزار و سیستم‌عامل|بعد از روشن شدن، میان‌افزار سخت‌افزار را آماده می‌کند. UEFI می‌تواند راه‌انداز را اجرا کند تا سیستم‌عامل بارگذاری شود. بعد برنامه‌ها اجرا می‌شوند.|اگر فقط صفحهٔ UEFI باز می‌شود، اول چه چیزی را بررسی می‌کنی؟|دیسک و گزینهٔ بوت را پیدا کن.|ببین SSD شناسایی می‌شود و گزینهٔ بوت درست است یا خیر. نبود یک برنامه دلیل این خطای اولیه نیست.",
  "Firmware and operating system|Firmware initializes hardware. UEFI can start a bootloader that loads the operating system. Applications run later.|The PC only opens UEFI. What should you check first?|Look for the drive and boot entry.|Check SSD detection and the selected boot entry. A missing application cannot explain this early failure."
 ],
 [
  "SATA, HDD und SSD|SATA ist eine Schnittstelle. Eine HDD bewegt einen Kopf über rotierende Scheiben. Eine SSD nutzt Flash-Speicher. Prüfe bei einer internen SATA-Platte Daten- und Stromanschluss.|Warum kann eine SATA-SSD viele kleine Dateien schneller öffnen als eine SATA-HDD?|Welche Wartezeit entfällt?|Die SSD muss keinen Kopf bewegen und keine Umdrehung abwarten. Die gleiche Schnittstelle bedeutet keine gleiche Zugriffszeit.",
  "رابط SATA و دیسک‌ها|SATA رابط اتصال است. هارد HDD سر خواندن را روی صفحهٔ چرخان جابه‌جا می‌کند. SSD حافظهٔ فلش دارد. برای دیسک داخلی SATA هم برق و هم کابل داده را بررسی کن.|چرا SSD با همان رابط فایل‌های کوچک را سریع‌تر باز می‌کند؟|کدام انتظار حذف می‌شود؟|در SSD حرکت سر خواندن و انتظار برای چرخش صفحه وجود ندارد. رابط یکسان به معنی زمان دسترسی یکسان نیست.",
  "SATA, HDD and SSD|SATA connects drives. An HDD moves a head across spinning platters. An SSD uses flash. Check both power and data cables on internal SATA drives.|Why can a SATA SSD open many small files faster than a SATA HDD?|Which delay disappears?|No head movement or rotational wait is necessary. A shared interface does not imply equal latency."
 ],
 [
  "Grafik und Ein-/Ausgabe|Die GPU berechnet Bilder. Der Bildschirm gibt sie aus. Zeichne den Weg vom Eingabegerät über die Verarbeitung bis zur Ausgabe. Manche Geräte erfüllen zwei Rollen.|Wo gehört ein Touchscreen im EVA-Modell hin?|Betrachte Berührung und Bild getrennt.|Zu Eingabe und Ausgabe. Der Sensor meldet die Position, das Display zeigt die Reaktion.",
  "گرافیک و ورودی و خروجی|پردازندهٔ گرافیکی تصویر را محاسبه و نمایشگر آن را نشان می‌دهد. مسیر را از ورودی به پردازش و خروجی دنبال کن. یک وسیله ممکن است دو نقش داشته باشد.|صفحهٔ لمسی در مدل EVA کجا قرار می‌گیرد؟|لمس و نمایش را جدا بررسی کن.|هم ورودی و هم خروجی است. حسگر موقعیت را می‌فرستد و نمایشگر نتیجه را نشان می‌دهد.",
  "Graphics and I/O|The GPU computes images and the display presents them. Trace input through processing to output. A device can serve two roles.|Where does a touchscreen fit in the input-process-output model?|Separate touch and display.|Both input and output. A sensor reports coordinates and the display shows the response."
 ],
 [
  "Zahlensysteme|Binärstellen haben von rechts die Werte 1, 2, 4, 8 und so weiter. Addiere nur gesetzte Stellen. Für Hexadezimal gruppierst du von rechts je vier Bits.|Was bedeutet 0010 1101 in Dezimal und Hex?|Die linke Gruppe zählt Sechzehner.|32 + 8 + 4 + 1 = 45. Die Gruppen ergeben 2 und 13, also 2D. D steht für 13.",
  "سیستم‌های عددی|ارزش بیت‌ها از راست ۱، ۲، ۴، ۸ و به همین ترتیب دو برابر می‌شود. فقط جایگاه‌های یک را جمع کن. برای مبنای شانزده از راست چهارتایی گروه‌بندی کن.|عدد ‎0010 1101 در ده‌دهی و شانزدهی چیست؟|گروه چپ شمارندهٔ شانزده‌هاست.|جمع ۳۲، ۸، ۴ و ۱ برابر ۴۵ است. گروه‌ها ۲ و ۱۳ هستند، پس جواب 2D است چون D یعنی ۱۳.",
  "Number systems|Binary positions double from 1 on the right. Add only positions containing a one. Group four bits from the right for hexadecimal.|Convert 0010 1101 to decimal and hex.|The left group counts sixteens.|32 + 8 + 4 + 1 = 45. The groups represent 2 and 13, giving 2D because D means 13."
 ],
 [
  "Schutzbedarf|Frage bei jedem System, was bei Offenlegung, falschen Daten oder Ausfall passiert. Das sind Vertraulichkeit, Integrität und Verfügbarkeit. Begründe den Bedarf mit einem konkreten Schaden.|Die Notenliste ist erreichbar, aber Punkte wurden unbemerkt verändert. Welches Ziel ist direkt verletzt?|Ist der Inhalt noch korrekt?|Integrität. Die Daten sind verfälscht. Eine Zugriffskontrolle und ein Änderungsprotokoll helfen, Änderungen zu begrenzen und zu erkennen.",
  "نیاز به حفاظت|برای هر سیستم پیامد افشا، تغییر نادرست و قطع دسترسی را بررسی کن. این سه هدف محرمانگی، یکپارچگی و دسترس‌پذیری‌اند. شدت نیاز را با خسارت توضیح بده.|فهرست نمره‌ها باز می‌شود اما امتیازها پنهانی تغییر کرده‌اند. چه هدفی نقض شده؟|آیا داده هنوز صحیح است؟|یکپارچگی. داده تحریف شده است. کنترل دسترسی و ثبت تغییرات برای محدود کردن و کشف تغییر کمک می‌کنند.",
  "Protection needs|Assess the consequences of disclosure, incorrect data and outages. These concern confidentiality, integrity and availability. Justify the rating with concrete harm.|Grades remain accessible but scores were secretly altered. Which goal failed directly?|Is the content correct?|Integrity. The data was altered. Permissions and change logs help restrict and detect changes."
 ]
,
 [
  "Beschaffungsprozess|Ermittle zuerst den Bedarf und Muss-Kriterien. Hole Angebote ein, prüfe die Mindestanforderungen und vergleiche dann Preise und Qualität. Kontrolliere nach Bestellung die Lieferung und danach die Rechnung.|Ein günstiger Monitor hat nur HDMI. Laut Auftrag ist DisplayPort ohne Adapter Pflicht. Darf er über den Preis gewinnen?|Trenne Pflichtkriterien von Wünschen.|Nein. Der Monitor scheidet vor der Punktevergabe aus. Ein Muss-Kriterium kann nicht durch Preisvorteile ersetzt werden.",
  "روند خرید|اول نیاز و شرط‌های اجباری را تعیین کن. پیشنهاد بگیر، شرط‌ها را بررسی کن و سپس قیمت و کیفیت را مقایسه کن. بعد از سفارش، تحویل و صورت‌حساب را کنترل کن.|نمایشگر ارزان فقط HDMI دارد اما DisplayPort بدون مبدل الزامی است. آیا ارزانی باعث برنده شدن می‌شود؟|الزام را از ترجیح جدا کن.|خیر. پیش از امتیازدهی حذف می‌شود. قیمت پایین شرط اجباری را جبران نمی‌کند.",
  "Procurement|Identify needs and mandatory criteria. Request offers, check requirements and compare eligible options. Verify delivery and invoice after ordering.|The cheapest monitor only has HDMI. Native DisplayPort is mandatory. Can price win?|Separate requirements from preferences.|No. Reject it before scoring because price cannot replace a required feature."
 ],
 [
  "Nutzwertanalyse|Lege vor dem Vergleich die Skala fest. Hohe Punkte bedeuten immer bessere Erfüllung. Multipliziere jeden Punktwert mit seinem Gewicht und addiere. Alle Gewichte ergeben 100 %.|Preis zählt 60 %, Service 40 %. A erhält 5 und 2 Punkte, B erhält 3 und 5. Wer gewinnt?|Rechne mit 0,6 und 0,4. Die erste Zahl ist bereits eine Preisbewertung.|A erreicht 3,8 und B ebenfalls 3,8. Es gibt keinen eindeutigen Sieger. Prüfe ein vorher vereinbartes Zusatzkriterium.",
  "ماتریس تصمیم‌گیری|پیش از مقایسه مقیاس را تعیین کن. امتیاز بیشتر همیشه بهتر است. هر امتیاز را در وزنش ضرب کن و جمع بزن. مجموع وزن‌ها صد درصد است.|قیمت ۶۰٪ و خدمات ۴۰٪ است. امتیازهای A به ترتیب ۵ و ۲ و B برابر ۳ و ۵ است. کدام بهتر است؟|از ۰٫۶ و ۰٫۴ استفاده کن. عدد اول امتیاز قیمت است و قیمت به یورو نیست.|هر دو ۳٫۸ می‌گیرند. برای A حاصل ۳ به‌علاوهٔ ۰٫۸ و برای B برابر ۱٫۸ به‌علاوهٔ ۲ است. معیار تکمیلی از پیش تعیین‌شده لازم است.",
  "Weighted scoring|Define the scale first. Higher scores always mean better performance. Multiply each score by its weight and sum. Weights must total 100%.|Price weighs 60% and service 40%. A scores 5 and 2, B scores 3 and 5. Who wins?|Use 0.6 and 0.4. Price has already been scored.|Both score 3.8. Use a previously agreed tie-breaker."
 ],
 [
  "Angebotskalkulation|Berechne zuerst Menge mal Stückpreis. Ziehe Rabatt ab, berechne danach ein vereinbartes Skonto vom verminderten Betrag und addiere Bezugskosten. Alle Beträge hier sind netto.|Zehn Monitore kosten je 100 €. Du erhältst 10 % Rabatt, nutzt 2 % Skonto und zahlst 30 € Versand. Bezugspreis insgesamt?|Die 2 % beziehen sich auf 900 €. |1.000 − 100 − 18 + 30 = 912 €. Rabatt und Skonto werden nicht einfach zu 12 % addiert.",
  "محاسبهٔ قیمت خرید|تعداد را در قیمت واحد ضرب کن. تخفیف را کم کن، تخفیف پرداخت زودهنگام را از مبلغ باقی‌مانده حساب کن و هزینهٔ تحویل را بیفزا. مبلغ‌ها بدون مالیات‌اند.|ده نمایشگر هرکدام صد یورو، تخفیف ۱۰٪، تخفیف پرداخت زودهنگام ۲٪ و ارسال ۳۰ یورو. مجموع چقدر است؟|دو درصد از ۹۰۰ یورو محاسبه می‌شود.|از هزار یورو ۱۰۰ و ۱۸ کم کن و ۳۰ بیفزا. مجموع ۹۱۲ یورو است. دو درصد را با ده درصد جمع نکن.",
  "Purchase cost|Multiply unit price by quantity. Deduct the discount, calculate early payment savings on the reduced amount and add freight. Values exclude tax.|Ten €100 monitors, 10% discount, 2% early payment discount used and €30 freight. Total?|Calculate 2% of €900.|€1,000 − €100 − €18 + €30 = €912. The discounts have different bases."
 ],
 [
  "Finanzierung|Vergleiche bei Kauf, Kredit und Leasing denselben Zeitraum. Addiere Anzahlungen, Raten und Gebühren. Prüfe auch Eigentum, Rückgabe und Restwert. Eine geringe Rate sagt wenig über die Gesamtkosten.|36 Raten zu 40 € plus 150 € Anzahlung. Wie viel wird ohne weitere Gebühren gezahlt?|Die Anzahlung fällt einmal an.|1.590 €. Die Raten ergeben 1.440 €. Ob das Gerät danach dir gehört, steht im Vertrag.",
  "تأمین مالی|خرید، وام و لیزینگ را در مدت یکسان مقایسه کن. پیش‌پرداخت، قسط و هزینه‌ها را جمع کن. مالکیت، برگشت دستگاه و ارزش باقی‌مانده هم مهم است.|۳۶ قسط ۴۰ یورویی و ۱۵۰ یورو پیش‌پرداخت بدون هزینهٔ دیگر چقدر می‌شود؟|پیش‌پرداخت فقط یک بار است.|۱۵۹۰ یورو، چون قسط‌ها ۱۴۴۰ یورو می‌شوند. مالکیت بعد از پایان به قرارداد بستگی دارد.",
  "Financing|Compare purchase, credit and leasing over the same period. Add deposits, instalments and fees. Check ownership, return terms and residual value.|36 payments of €40 and €150 upfront. Total with no fees?|Count the deposit once.|€1,590 including €1,440 in instalments. Ownership depends on the contract."
 ],
 [
  "Kaufvertrag und Anfechtung|Beim Kauf schuldet der Verkäufer grundsätzlich Übergabe und Eigentumsübertragung, der Käufer Kaufpreis und Abnahme (§ 433 BGB). Prüfe bei Fehlern, ob eine Erklärung von Anfang an nichtig oder erst anfechtbar ist.|Jemand vertippt sich bei einer Bestellung. Ist die Erklärung allein deshalb automatisch nichtig?|Unterscheide Irrtum und wirksame Anfechtung.|Nein. Ein relevanter Erklärungsirrtum kann eine Anfechtung ermöglichen (§ 119 BGB). Erst eine wirksame Anfechtung bewirkt rückwirkende Nichtigkeit (§ 142 BGB).",
  "قرارداد خرید و اعتراض به اعتبار آن|طبق مادهٔ ۴۳۳ قانون مدنی آلمان، فروشنده باید کالا و مالکیت را انتقال دهد و خریدار مبلغ را بپردازد و کالا را تحویل بگیرد. بطلان اولیه با قابلیت اعتراض متفاوت است.|آیا اشتباه تایپی هنگام سفارش خودکار به معنی باطل بودن است؟|اشتباه را از اعتراض معتبر جدا کن.|خیر. اشتباه در بیان ممکن است طبق مادهٔ ۱۱۹ حق اعتراض بدهد. با اعتراض معتبر، مادهٔ ۱۴۲ معامله را از ابتدا بی‌اعتبار می‌داند.",
  "Sale and avoidance|Under BGB § 433 the seller generally owes delivery and transfer of ownership. The buyer owes payment and acceptance. Distinguish invalidity from avoidability.|Does a typing error automatically void an order?|Distinguish mistake from effective avoidance.|No. A relevant mistake may allow avoidance under § 119. Effective avoidance results in retroactive invalidity under § 142."
 ]
,
 [
  "MT/s, GT/s und Bandbreite|Eine Million Transfers pro Sekunde sind 1 MT/s. Eine Milliarde sind 1 GT/s. Für die theoretische Datenrate multiplizierst du mit den Nutzbytes pro Transfer. Die Latenz misst dagegen die Wartezeit.|Ein 64-Bit-Kanal überträgt mit 3.200 MT/s. Wie groß ist das theoretische Maximum in GB/s?|64 Bit entsprechen acht Byte. Rechne dezimal.|3.200 Millionen × 8 Byte ergeben 25,6 GB/s. Wartezeiten und Protokollaufwand können den nutzbaren Wert senken.",
  "تعداد انتقال و پهنای باند|یک میلیون انتقال در ثانیه یک MT/s و یک میلیارد یک GT/s است. برای نرخ نظری، تعداد انتقال را در بایت مفید هر انتقال ضرب کن. تأخیر مدت انتظار است.|کانال ۶۴ بیتی با ۳۲۰۰ میلیون انتقال در ثانیه حداکثر چند گیگابایت در ثانیه می‌فرستد؟|۶۴ بیت هشت بایت است. ده‌دهی حساب کن.|۳۲۰۰ میلیون ضرب در هشت بایت برابر ۲۵٫۶ گیگابایت در ثانیه است. انتظار و سربار می‌توانند مقدار واقعی را کاهش دهند.",
  "Transfers and bandwidth|One MT/s is a million transfers per second. One GT/s is a billion. Multiply by bytes per transfer for theoretical throughput. Latency measures waiting time.|A 64-bit channel runs at 3,200 MT/s. Peak GB/s?|Convert 64 bits to eight bytes and use decimal units.|3,200 million times eight bytes gives 25.6 GB/s. Waiting and protocol overhead can lower actual throughput."
 ]

],
'k10-pug':[
 [
  "Betriebsrat und Beteiligung|Der Betriebsrat vertritt die Beschäftigten. Prüfe im Fall, wer aktiv wird. Bei Information erhält er Angaben, bei Beratung bespricht er Pläne, bei einer Initiative macht er selbst einen Vorschlag.|Der Betriebsrat schlägt selbst eine neue Pausenregelung vor. Welche Rolle zeigt das?|Wer startet die Diskussion?|Das ist eine Initiative. Der Betriebsrat bringt die Idee ein. Daraus allein folgt noch keine endgültige Entscheidung.",
  "شورای کارکنان و مشارکت|شورای کارکنان نمایندهٔ کارمندان است. ببین چه کسی اقدام می‌کند. در اطلاع‌رسانی شورا خبر می‌گیرد، در مشورت طرح را بررسی می‌کند و در ابتکار خودش پیشنهاد می‌دهد.|شورا برای وقت استراحت طرح تازه‌ای پیشنهاد می‌دهد. این کدام نقش است؟|چه کسی بحث را آغاز کرد؟|ابتکار است چون پیشنهاد از شورا آمده است. پیشنهاد به‌تنهایی به معنی تصمیم نهایی نیست.",
  "Works council participation|The works council represents employees. Identify who acts. Information means receiving facts, consultation means discussing plans and initiative means proposing a change.|The council proposes a new break schedule. Which role does this illustrate?|Who starts the discussion?|Initiative. The council proposes the change. A proposal alone is not a final decision."
 ],
 [
  "BBiG und Ausbildung|Der Ausbildungsbetrieb muss die beruflichen Fähigkeiten planmäßig vermitteln. Vergleiche eine Aufgabe mit dem Ausbildungsziel und prüfe, welche Fähigkeit dabei geübt wird. Grundlage ist § 14 BBiG.|Ein IT-Azubi erledigt wochenlang nur private Besorgungen des Chefs. Was fehlt?|Suche den Bezug zum Ausbildungsberuf.|Die Besorgungen dienen hier keinem Ausbildungsziel. Ein geplanter Aufbau eines Testnetzes würde dagegen Fachkenntnisse vermitteln.",
  "قانون آموزش حرفه‌ای BBiG|طبق مادهٔ ۱۴ شرکت باید مهارت‌های شغل را طبق برنامه آموزش دهد. وظیفه را با هدف دوره مقایسه کن و ببین چه مهارتی تمرین می‌شود.|کارآموز آی‌تی هفته‌ها فقط خرید شخصی مدیر را انجام می‌دهد. مشکل چیست؟|ارتباط با رشته را پیدا کن.|این کار به هدف آموزشی مرتبط نیست. ساخت یک شبکهٔ آزمایشی مهارت تخصصی ایجاد می‌کند.",
  "Vocational training law|Under BBiG § 14, employers must teach occupational skills systematically. Compare each task with a training goal.|An IT apprentice only runs personal errands for the manager for weeks. What is missing?|Look for a training objective.|Personal errands here serve no training purpose. Building a test network would teach relevant skills."
 ],
 [
  "Arbeitsvertrag und Tarifvertrag|Der Arbeitsvertrag verbindet Arbeitnehmer und Arbeitgeber. Ein Tarifvertrag regelt etwa Entgeltgruppen für seinen Geltungsbereich. Eine Gewerkschaft verhandelt dafür mit einem Arbeitgeber oder Arbeitgeberverband.|Ist eine einzelne Gehaltsabsprache mit der Chefin ein Tarifvertrag?|Prüfe die Vertragsparteien.|Nein. Es ist eine individuelle Vereinbarung. Die Gewerkschaft ist hier keine Vertragspartei. Siehe § 611a BGB und §§ 1–2 TVG.",
  "قرارداد کار و قرارداد جمعی|قرارداد فردی بین کارمند و کارفرماست. قرارداد جمعی برای محدودهٔ خودش مثلاً گروه‌های معاش را تعیین می‌کند. اتحادیه با کارفرما یا انجمن کارفرمایان مذاکره می‌کند.|آیا توافق شخصی با مدیر برای معاش قرارداد جمعی است؟|طرف‌های قرارداد را بررسی کن.|خیر. توافق فردی است چون اتحادیه طرف این توافق نیست. مواد ۱ و ۲ قانون TVG و مادهٔ ۶۱۱a قانون BGB.",
  "Employment and collective agreements|An employment contract links worker and employer. A collective agreement can set pay groups within its scope. A union negotiates with an employer or employers’ association.|Is a personal pay deal with a manager a collective agreement?|Identify the parties.|No. It is an individual agreement without a union as a party. See BGB § 611a and TVG §§ 1–2."
 ],
 [
  "Arbeitszeit und Ruhepausen|Für Erwachsene gilt im Regelfall nach § 4 ArbZG bei mehr als sechs bis neun Stunden Arbeit mindestens eine halbe Stunde Pause. Bei mehr als neun Stunden sind es 45 Minuten. Rechne Pausen nicht als Arbeitszeit.|Eine erwachsene Person arbeitet von 8 bis 17 Uhr mit 30 Minuten Mittagspause. Wie lange arbeitet sie tatsächlich?|Ziehe die Pause von der Anwesenheit ab.|8,5 Stunden. Die Anwesenheit dauert neun Stunden. Für Minderjährige gelten eigene Regeln.",
  "ساعت کار و وقفه|در حالت عادی طبق مادهٔ ۴ قانون ArbZG برای بزرگ‌سالان، بیش از شش تا نه ساعت کار حداقل ۳۰ دقیقه و بیشتر از نه ساعت حداقل ۴۵ دقیقه وقفه دارد. وقفه را جزو کار نگیر.|فرد بزرگ‌سال از ۸ تا ۱۷ حاضر است و نیم ساعت استراحت دارد. کار واقعی چقدر است؟|از مدت حضور وقفه را کم کن.|۸٫۵ ساعت چون حضور ۹ ساعت بوده است. برای زیر ۱۸ سال مقررات جداگانه وجود دارد.",
  "Working time and breaks|Under the usual adult rule in ArbZG § 4, over six through nine working hours require 30 minutes of breaks and over nine require 45. Exclude breaks from work time.|An adult is present from 8 to 17 with a half-hour break. Actual work time?|Subtract the break.|8.5 hours from nine hours on site. Minors have separate rules."
 ],
 [
  "Kündigungsschutz und Arbeitsgericht|Bei einer schriftlichen Arbeitgeberkündigung ist für eine Kündigungsschutzklage grundsätzlich die Frist von drei Wochen ab Zugang wichtig (§ 4 KSchG). Im Güteverfahren sucht das Gericht zunächst eine Einigung (§ 54 ArbGG).|Beginnt die Frist grundsätzlich erst am letzten Arbeitstag?|Unterscheide Zugang und Vertragsende.|Nein. Maßgeblich ist grundsätzlich der Zugang der schriftlichen Kündigung. Eine Güteverhandlung kann später stattfinden.",
  "حمایت در برابر اخراج و دادگاه کار|برای اعتراض قضایی به اخراج کتبی از طرف کارفرما، مهلت معمول سه هفته از زمان وصول نامه است. در جلسهٔ سازش دادگاه ابتدا تلاش می‌کند توافق حاصل شود. مادهٔ ۴ KSchG و ۵۴ ArbGG.|آیا مهلت از آخرین روز کار آغاز می‌شود؟|بین وصول نامه و پایان قرارداد فرق بگذار.|خیر. اصل بر زمان وصول اخراج کتبی است. جلسهٔ سازش ممکن است بعدتر باشد.",
  "Dismissal and labour court|An action challenging written dismissal generally has a three-week deadline from receipt under KSchG § 4. The court first seeks agreement at conciliation under ArbGG § 54.|Does the deadline normally start on the final working day?|Separate receipt from contract end.|No. Receipt of written dismissal generally counts. Conciliation may happen later."
 ],
 [
  "Sozialversicherung und Unfallbericht|Unterscheide Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung. Beschreibe einen Unfall sachlich mit Ort, Zeitpunkt, Tätigkeit, Ablauf und Folgen. Trenne Beobachtungen von Vermutungen.|Ein Techniker stürzt bei der Montage im Betrieb. Welcher Zweig ist zuerst zu prüfen?|Achte auf den Zusammenhang mit der Arbeit.|Die gesetzliche Unfallversicherung. Die Montage ist eine betriebliche Tätigkeit. Die genaue Anerkennung hängt vom Einzelfall ab.",
  "بیمه‌های اجتماعی و گزارش حادثه|پنج شاخه شامل درمان، مراقبت، بازنشستگی، بیکاری و حوادث است. برای گزارش حادثه، محل، زمان، کار، روند و پیامد را ثبت کن. مشاهده را از حدس جدا کن.|تخنیکر هنگام نصب در شرکت زمین می‌خورد. اول کدام بیمه بررسی می‌شود؟|ارتباط حادثه با وظیفه را ببین.|بیمهٔ قانونی حوادث، چون نصب وظیفهٔ کاری بوده است. پذیرش قطعی به جزئیات بستگی دارد.",
  "Social insurance and incident reports|Distinguish health, long-term care, pension, unemployment and accident insurance. Record place, time, activity, sequence and consequences separately from guesses.|A technician falls during installation at work. Which branch should be checked first?|Look at the work connection.|Statutory accident insurance because installation was a work task. Coverage depends on individual facts."
 ],
 [
  "Streik und Verhandlung|Ein Streik ist eine gemeinsame, geplante Arbeitsniederlegung zur Durchsetzung von Forderungen. Unterscheide Forderung, Verhandlung und Arbeitskampf. Die rechtliche Zulässigkeit ist eine eigene Frage.|Eine Gewerkschaft fordert mehr Lohn. Alle arbeiten weiter. Ist die Forderung bereits ein Streik?|Was geschieht mit der Arbeit?|Nein. Eine Forderung allein ist noch keine gemeinsame Arbeitsniederlegung.",
  "اعتصاب و مذاکره|اعتصاب توقف جمعی و برنامه‌ریزی‌شدهٔ کار برای پیگیری مطالبات است. مطالبه، مذاکره و توقف کار سه مفهوم جدا هستند. قانونی بودن اعتصاب بررسی جدا می‌خواهد.|اتحادیه معاش بیشتر می‌خواهد و همه مشغول کارند. آیا اعتصاب آغاز شده؟|آیا کار متوقف شده است؟|خیر. صرف مطرح کردن مطالبه توقف جمعی کار نیست.",
  "Strike and negotiation|A strike is a coordinated work stoppage to pursue demands. Distinguish demands, negotiations and industrial action. Legality is a separate issue.|A union demands higher pay while everyone continues working. Is this already a strike?|Has work stopped?|No. A demand alone is not a collective stoppage."
 ]
,
 [
  "Weitere Schutzbestimmungen|Prüfe vor der Schichtplanung zuerst, welche besonderen Regeln gelten. § 4 MuSchG begrenzt die tägliche Arbeit für schwangere oder stillende Erwachsene im Regelfall auf 8,5 Stunden. Zusätzlich gelten weitere Grenzen.|Sind neun Arbeitsstunden ohne eingerechnete Pausen im Regelfall zulässig?|Vergleiche reine Arbeit mit der Tagesgrenze.|Nein. Neun Stunden überschreiten die Grenze um eine halbe Stunde. Eine zusätzliche Pause allein kürzt die tatsächliche Arbeit nicht.",
  "مقررات حمایتی دیگر|پیش از برنامه‌ریزی شیفت، مقررات ویژه را بررسی کن. طبق مادهٔ ۴ قانون حمایت از مادران، کار روزانهٔ افراد بزرگ‌سال باردار یا شیرده در حالت معمول حداکثر هشت‌ونیم ساعت است. محدودیت‌های دیگری هم وجود دارد.|آیا نه ساعت کار خالص در حالت عادی مجاز است؟|زمان واقعی کار را با سقف روزانه بسنج.|خیر. نیم ساعت بیشتر است. افزودن وقفه بدون کم کردن کار واقعی، مشکل را حل نمی‌کند.",
  "Additional protections|Check special rules before scheduling shifts. Under MuSchG § 4 the usual daily cap for pregnant or breastfeeding adults is 8.5 hours of work. Other limits also apply.|Are nine actual work hours normally allowed here?|Compare actual work with the cap.|No. This exceeds the limit by half an hour. Adding a break alone does not reduce actual work time."
 ],
 [
  "Kommunalwahl in Bayern|Bei Gemeinderatswahlen bedeutet Kumulieren, dass eine Person mehrere Stimmen erhält. Panaschieren verteilt Stimmen auf verschiedene Listen. Prüfe immer die zulässige Gesamtzahl auf dem Stimmzettel.|Zwei Stimmen gehen an eine Person der Liste A und eine an eine Person der Liste B. Welche Verfahren siehst du?|Betrachte zuerst die Person, dann die Listen.|Beide. Die erste Person erhält mehrere Stimmen und die ausgewählten Personen stehen auf verschiedenen Listen.",
  "انتخابات محلی بایرن|در انتخابات شورای محلی، Kumulieren یعنی چند رأی دادن به یک نامزد و Panaschieren یعنی پخش رأی میان فهرست‌های مختلف. سقف مجموع رأی را روی برگه ببین.|دو رأی به یک نفر از فهرست A و یک رأی به یک نفر از فهرست B داده شده. کدام روش استفاده شده؟|اول نامزد، بعد فهرست‌ها را بررسی کن.|هر دو. یک نفر چند رأی گرفته و نامزدها در دو فهرست متفاوت‌اند.",
  "Local elections in Bavaria|In municipal council elections, cumulation gives several votes to one person. Panachage spreads votes across lists. Check the ballot for the total allowed.|Two votes go to one person on list A and one to someone on list B. Which methods are used?|Check the person and then the lists.|Both. One candidate receives multiple votes and the candidates come from different lists."
 ]

],
'k10-bgwp':[
 [
  "GmbH und Kapitalgesellschaft|Die GmbH ist eine Kapitalgesellschaft. Unterscheide die Gesellschafter, die Anteile halten, von der Geschäftsführung, die das Unternehmen leitet.|Zwei Personen besitzen Anteile. Eine dritte Person übernimmt die Geschäftsführung. Wird sie dadurch automatisch Gesellschafterin?|Trenne die Aufgabe von der Beteiligung.|Nein. Die Leitungsaufgabe allein überträgt keinen Geschäftsanteil.",
  "شرکت GmbH|این نوع شرکت از شرکت‌های سرمایه‌ای است. شریک سهم دارد و مدیر امور شرکت را اداره می‌کند. ممکن است یک نفر هر دو نقش را داشته باشد.|دو نفر سهم دارند و نفر سوم مدیر می‌شود. آیا خودکار شریک می‌شود؟|وظیفهٔ مدیریت را از مالکیت جدا کن.|خیر. تعیین مدیر به‌تنهایی سهمی به او منتقل نمی‌کند.",
  "GmbH and ownership|A GmbH is a capital company. Shareholders own shares and management runs the business. One person may have both roles.|Two people hold shares and a third becomes manager. Does that automatically make the manager a shareholder?|Separate duties from ownership.|No. Appointment as manager alone does not transfer shares."
 ],
 [
  "Angebot und Nachfrage|Vergleiche bei zwei Nachfragekurven zuerst die Menge beim gleichen Preis. Eine Verschiebung nach links bedeutet, dass Käufer bei diesem Preis weniger nachfragen. Der Schnittpunkt mit dem Angebot zeigt das Gleichgewicht.|Bei 20 € sank die nachgefragte Menge von 80 auf 60. Beweist das schlechte Werbung?|Trenne die beobachtete Änderung von ihrer Ursache.|Nein. Nachweisbar sind 20 Einheiten weniger bei gleichem Preis. Für eine Ursache brauchst du weitere Informationen.",
  "عرضه و تقاضا|در دو منحنی تقاضا، مقدار را در قیمت یکسان مقایسه کن. جابه‌جایی به چپ یعنی در همان قیمت مقدار کمتری خواسته می‌شود. نقطهٔ تقاطع با عرضه تعادل را نشان می‌دهد.|با قیمت ۲۰ یورو تقاضا از ۸۰ به ۶۰ رسید. آیا تبلیغ ضعیف ثابت شد؟|مشاهده را از علت جدا کن.|خیر. فقط کاهش ۲۰ واحد در قیمت ثابت معلوم است. برای علت اطلاعات بیشتری لازم است.",
  "Supply and demand|Compare quantities at the same price across demand curves. A shift left means less demand at that price. The supply intersection shows equilibrium.|At €20 demand fell from 80 to 60. Does this prove poor advertising?|Separate observation and cause.|No. The data show 20 fewer units at the same price. Causes require more evidence."
 ],
 [
  "Marktformen bestimmen|Grenze zuerst Produkt und Gebiet ab. Zähle dann Anbieter und Nachfrager. Bei vielen Kunden bedeuten ein Anbieter Monopol, wenige Oligopol und viele Polypol.|Eine Stadt hat drei PC-Shops. Ist der relevante Markt sicher ein Oligopol?|Können Käufer online oder außerhalb der Stadt einkaufen?|Nur wenn diese drei die wesentlichen Anbieter im abgegrenzten Markt sind. Onlinehandel kann die Einordnung verändern.",
  "تشخیص ساختار بازار|اول محصول و منطقه را مشخص کن و سپس فروشندگان و خریداران را بشمار. با خریداران زیاد، یک فروشنده انحصار، چند فروشندهٔ محدود اولیگوپول و فروشندگان بسیار پولیپول است.|شهری سه فروشگاه کامپیوتر دارد. آیا بازار حتماً اولیگوپول است؟|آیا مشتری می‌تواند آنلاین خرید کند؟|فقط اگر همین سه فروشنده عرضه‌کنندگان اصلی بازار تعریف‌شده باشند. فروشگاه‌های آنلاین می‌توانند نتیجه را تغییر دهند.",
  "Market structures|Define product and geography before counting sellers and buyers. With many buyers, one seller means monopoly, few mean oligopoly and many mean polypoly.|Do three local PC shops guarantee an oligopoly?|Can customers buy online?|Only if those shops are the main sellers in the defined market. Online sellers can change the classification."
 ],
 [
  "Personalentwicklung|Job Rotation bedeutet geplanten Arbeitsplatzwechsel zum Lernen. Blended Learning kombiniert digitale Übungen mit Präsenzunterricht. Prüfe, ob sich die Tätigkeit oder die Lernform ändert.|Eine Auszubildende wechselt vom Support ins Netzwerkteam und besucht dort einen Onlinekurs mit Präsenztagen. Welche Methoden nutzt sie?|Betrachte den Wechsel und den Kurs einzeln.|Beide. Der Wechsel erweitert die Praxiserfahrung. Der Kurs kombiniert zwei Lernformen.",
  "رشد مهارت کارمندان|Job Rotation جابه‌جایی برنامه‌ریزی‌شده میان بخش‌ها برای یادگیری است. Blended Learning ترکیب آموزش آنلاین و حضوری است. مشخص کن وظیفه تغییر کرده یا روش یادگیری.|کارآموز از پشتیبانی به تیم شبکه می‌رود و دوره‌ای آنلاین با جلسه‌های حضوری می‌گیرد. کدام روش است؟|دوره و جابه‌جایی را جدا ببین.|هر دو. جابه‌جایی تجربهٔ کاری را افزایش می‌دهد و دوره دو شیوهٔ یادگیری را ترکیب می‌کند.",
  "Staff development|Job rotation means planned moves between roles to learn. Blended learning combines digital activities with in-person classes.|A trainee moves from support to networking and takes an online course with classroom days. Which methods apply?|Consider the transfer and the course separately.|Both. The move builds practical experience while the course combines two learning formats."
 ]

],
};
const reviewSources10={
 'BBiG und Ausbildung':[['BBiG § 14','https://www.gesetze-im-internet.de/bbig_2005/__14.html']],
 'Arbeitsvertrag und Tarifvertrag':[['BGB § 611a','https://www.gesetze-im-internet.de/bgb/__611a.html'],['TVG § 2','https://www.gesetze-im-internet.de/tvg/__2.html']],
 'Arbeitszeit und Ruhepausen':[['ArbZG § 4','https://www.gesetze-im-internet.de/arbzg/__4.html']],
 'Kündigungsschutz und Arbeitsgericht':[['KSchG § 4','https://www.gesetze-im-internet.de/kschg/__4.html'],['ArbGG § 54','https://www.gesetze-im-internet.de/arbgg/__54.html']],
 'Weitere Schutzbestimmungen':[['MuSchG § 4','https://www.gesetze-im-internet.de/muschg_2018/__4.html']],
 'Sozialversicherung und Unfallbericht':[['DGUV','https://www.dguv.de/de/versicherung/arbeitsunfaelle/index.jsp']],
 'Streik und Verhandlung':[['bpb','https://www.bpb.de/kurz-knapp/lexika/lexikon-der-wirtschaft/20775/streik/']],
 'Kaufvertrag und Anfechtung':[433,119,142].map(n=>['BGB § '+n,'https://www.gesetze-im-internet.de/bgb/__'+n+'.html'])
};
const schoolUnits10=[
 {
  "course": "k10-aeup",
  "key": "daten",
  "ids": [
   0,
   1,
   7,
   10,
   13
  ],
  "intro": [
   [
    "Funktionen und Datenstrukturen",
    "Eine Funktion kapselt einen Arbeitsschritt. Eine Datenstruktur legt fest, wie die Werte für diesen Schritt zusammengehören.",
    "Du kannst eine Ausleihe prüfen, einen Bestand aktualisieren und das Ergebnis zurückgeben.",
    "Ein Buch ist nur einmal vorhanden. Zwei Anfragen treffen nacheinander ein. Lies vor jeder Ausgabe den aktuellen Bestand, prüfe ihn und speichere die Änderung, bevor die nächste Anfrage beginnt.",
    "Ein Ausdruck auf dem Bildschirm aktualisiert weder den Bestand noch den Rückgabewert.",
    "Wähle die Liste für eine Reihenfolge und das Dictionary für den Zugriff über eine eindeutige ID."
   ],
   [
    "توابع و ساختارهای داده",
    "تابع یک کار مشخص را انجام می‌دهد. ساختار داده تعیین می‌کند مقدارهای مربوط به این کار چگونه کنار هم قرار بگیرند.",
    "می‌توانی درخواست امانت را بررسی کنی، موجودی را تغییر بدهی و نتیجه را برگردانی.",
    "یک نسخه از کتاب مانده و دو درخواست پشت سر هم می‌رسند. پیش از هر تحویل موجودی فعلی را بخوان، آن را بررسی کن و تغییر را پیش از درخواست بعدی ذخیره کن.",
    "چاپ نتیجه روی صفحه نه موجودی را تغییر می‌دهد و نه مقداری به فراخواننده برمی‌گرداند.",
    "برای حفظ ترتیب از فهرست و برای یافتن با شناسهٔ یکتا از دیکشنری استفاده کن."
   ],
   [
    "Functions and data structures",
    "A function groups a specific operation. A data structure organizes the values it needs.",
    "Check a loan, update stock and return the result.",
    "Two requests arrive in sequence for the last copy. Read current stock before each loan, check it and save the update before handling the next request.",
    "Printing a value neither updates stock nor returns it to the caller.",
    "Use lists for order and dictionaries for access by unique ID."
   ]
  ],
  "tasks": [
   [
    "0",
    "14",
    "7",
    "24"
   ],
   [
    "7",
    "6,8",
    "11,33",
    "34"
   ],
   [
    "1",
    "2",
    "4",
    "6"
   ]
  ],
  "code": "def borrow(stock, key):\n    if stock.get(key, 0) < 1:\n        return False\n    stock[key] -= 1\n    return True\n\nbooks = {\"A\": 1}\nprint(borrow(books, \"A\"))  # True\nprint(borrow(books, \"A\"))  # False",
  "glossary": [
   [
    "Rückgabewert",
    "مقدار بازگشتی",
    "Return value",
    "Ergebnis, das der aufrufende Code weiterverwenden kann.",
    "نتیجه‌ای که کد فراخواننده می‌تواند دوباره استفاده کند.",
    "Result available to the calling code.",
    "Ein Aufrufer soll mit dem Ergebnis weiterrechnen, statt es nur zu sehen.",
    "فراخواننده باید با نتیجه محاسبه کند و فقط آن را نبیند.",
    "A caller needs a result for further calculations rather than display."
   ],
   [
    "Dictionary",
    "دیکشنری",
    "Dictionary",
    "Speicher für eindeutige Schlüssel und zugehörige Werte.",
    "ساختاری برای نگهداری کلید یکتا و مقدار مربوط به آن.",
    "A mapping from unique keys to values.",
    "Du willst ein Buch direkt über seine ISBN finden.",
    "می‌خواهی کتاب را با شناسهٔ ISBN پیدا کنی.",
    "Look up a book directly by ISBN."
   ],
   [
    "Filter",
    "فیلتر",
    "Filter",
    "Auswahl von Elementen nach einer Bedingung.",
    "انتخاب اعضا طبق یک شرط.",
    "Selection of elements satisfying a condition.",
    "Nur Geräte über 80 Prozent Last sollen erscheinen.",
    "فقط دستگاه‌های با بار بیش از ۸۰ درصد باید دیده شوند.",
    "Show only devices above 80% load."
   ],
   [
    "Bestandsänderung",
    "تغییر موجودی",
    "Stock update",
    "Anpassung der Anzahl nach einer gültigen Buchung.",
    "تغییر تعداد پس از یک ثبت معتبر.",
    "Adjusting a quantity after a valid transaction.",
    "Eine bestätigte Rückgabe erhöht die verfügbare Menge um eins.",
    "برگشت تأییدشده تعداد موجود را یک واحد بیشتر می‌کند.",
    "A confirmed return increases available copies by one."
   ],
   [
    "Index",
    "اندیس",
    "Index",
    "Position innerhalb einer Folge, in Python ab null.",
    "جایگاه در دنباله که در پایتون از صفر شروع می‌شود.",
    "Position in a sequence, starting at zero in Python.",
    "Du brauchst die Position des dritten Elements in einer Python-Liste.",
    "جایگاه عضو سوم فهرست پایتون را لازم داری.",
    "Find the position of the third list element in Python."
   ]
  ]
 },
 {
  "course": "k10-aeup",
  "key": "prueflogik",
  "ids": [
   3,
   5,
   8,
   6,
   4
  ],
  "intro": [
   [
    "Eingaben prüfen und Abläufe steuern",
    "Eine Eingabeprüfung entscheidet, ob ein Wert verarbeitet werden darf. Trenne das Format von der fachlichen Regel.",
    "Du erkennst ungültige Daten und testest die Grenzen jeder Bedingung.",
    "Bei einem Netzwerkmonitor kommt die Last als Text. Wandle sie in eine Zahl um und prüfe den Bereich 0 bis 100. Erst dann entscheidest du, ob eine Warnung nötig ist. Teste 49, 50, 79 und 80.",
    "Ein Wert von 150 ist als Zahl lesbar, aber keine gültige Auslastung auf dieser Skala.",
    "Prüfe zuerst die Eingabe, dann die Grenzwerte und zuletzt die Ausgabe."
   ],
   [
    "اعتبار ورودی و کنترل برنامه",
    "اعتبارسنجی تعیین می‌کند آیا می‌توان ورودی را پردازش کرد. قالب داده و قاعدهٔ کاربردی را جداگانه بررسی کن.",
    "می‌توانی دادهٔ نامعتبر را تشخیص بدهی و مرزهای هر شرط را آزمایش کنی.",
    "بار شبکه به شکل متن می‌رسد. ابتدا آن را به عدد تبدیل کن، سپس بازهٔ صفر تا صد را بررسی کن. بعد تصمیم بگیر هشدار لازم است یا خیر. مقادیر ۴۹، ۵۰، ۷۹ و ۸۰ را امتحان کن.",
    "۱۵۰ یک عدد معتبر است ولی درصد بار در این مقیاس نمی‌تواند ۱۵۰ باشد.",
    "اول ورودی، بعد مرزها و در پایان خروجی را بررسی کن."
   ],
   [
    "Validating input and controlling flow",
    "Validation decides whether a value may be processed. Separate its format from the rule for its use.",
    "Detect bad input and test each boundary.",
    "A monitor receives load as text. Convert it to a number, check the range 0 to 100 and then decide whether to warn. Test 49, 50, 79 and 80.",
    "150 is a valid integer but not a valid percentage on this scale.",
    "Check the input, then the boundaries and finally the output."
   ]
  ],
  "tasks": [
   [
    "4",
    "9 s",
    "13 s",
    "7 s"
   ],
   [
    "3",
    "ValueError",
    "3",
    "3.5"
   ],
   [
    "8",
    "19:59 ✓ · 20:00 ✗",
    "19:59 ✓ · 20:00 ✓",
    "19:59 ✗ · 20:00 ✗"
   ]
  ],
  "code": "def status(value):\n    try:\n        n = int(value)\n    except ValueError:\n        return \"invalid\"\n    if not 0 <= n <= 100:\n        return \"invalid\"\n    if n < 50:\n        return \"OK\"\n    return \"watch\" if n < 80 else \"alert\"",
  "glossary": [
   [
    "ValueError",
    "خطای مقدار",
    "ValueError",
    "Python-Fehler bei einem ungeeigneten Wert des passenden Typs.",
    "خطای پایتون برای مقدار نامناسب با نوع درست.",
    "Python exception for an inappropriate value of the expected type.",
    "int(\"abc\") scheitert trotz gültigem String-Typ.",
    "تبدیل ‎int(\"abc\") با وجود نوع متنی مجاز شکست می‌خورد.",
    "Calling int(\"abc\") fails although strings are accepted."
   ],
   [
    "Oktett",
    "اکتت",
    "Octet",
    "Gruppe aus acht Bits mit 256 möglichen Mustern.",
    "هشت بیت با ۲۵۶ ترکیب ممکن.",
    "Eight bits with 256 possible patterns.",
    "Eine IPv4-Adresse besteht aus vier solchen 8-Bit-Gruppen.",
    "آدرس IPv4 از چهار گروه هشت‌بیتی تشکیل می‌شود.",
    "An IPv4 address consists of four such eight-bit groups."
   ],
   [
    "Konjunktion",
    "و منطقی",
    "Conjunction",
    "Verknüpfung, die nur bei erfüllten Teilbedingungen wahr ist.",
    "شرطی که فقط با درستی همهٔ بخش‌ها درست می‌شود.",
    "Combination requiring all conditions to hold.",
    "Zutritt erfordert eine gültige Karte UND eine gültige PIN.",
    "ورود هم کارت معتبر و هم پین معتبر می‌خواهد.",
    "Access requires both a valid card and a valid PIN."
   ],
   [
    "Schwellenwert",
    "آستانه",
    "Threshold",
    "Grenze, an der die Einstufung wechselt.",
    "مرزی که در آن دسته‌بندی تغییر می‌کند.",
    "Boundary where classification changes.",
    "Ab 85 °C wechselt die Anzeige von Grün auf Rot. Welche Rolle spielt 85?",
    "از ۸۵ درجه رنگ سبز به قرمز تغییر می‌کند. نقش عدد ۸۵ چیست؟",
    "The indicator turns red at 85°C. What does 85 represent?"
   ],
   [
    "Parallelisierung",
    "اجرای موازی",
    "Parallelism",
    "Gleichzeitige Ausführung unabhängiger Arbeitsschritte.",
    "اجرای هم‌زمان گام‌های مستقل.",
    "Simultaneous execution of independent operations.",
    "Zwei Kerne bearbeiten gleichzeitig unabhängige Aufgaben.",
    "دو هسته هم‌زمان دو کار مستقل انجام می‌دهند.",
    "Two cores run independent jobs at the same time."
   ]
  ]
 },
 {
  "course": "k10-aeup",
  "key": "objektmodell",
  "ids": [
   2,
   9,
   11,
   12
  ],
  "intro": [
   [
    "Objekte modellieren und vererben",
    "Ein Objekt verbindet Daten mit den Operationen, die diese Daten verändern dürfen. Eine Klasse legt die gemeinsamen Regeln fest.",
    "Du übersetzt ein Klassendiagramm in Code und unterscheidest Zustand, Verhalten und Sichtbarkeit.",
    "Zwei Figuren starten mit fünf Punkten. Erzeuge zwei Instanzen. Rufe die Schadensmethode nur für die erste auf. Vergleiche anschließend beide Werte. So prüfst du, ob ihre Zustände unabhängig sind.",
    "Eine gemeinsam genutzte Liste für das Inventar aller Figuren führt dazu, dass jede Figur dieselben Gegenstände sieht.",
    "Initialisiere veränderliche Daten pro Objekt. Vererbe nur tatsächlich gemeinsame Eigenschaften."
   ],
   [
    "مدل‌سازی شیء و وراثت",
    "شیء داده‌ها و عملیات مجاز روی آن‌ها را کنار هم قرار می‌دهد. کلاس قواعد مشترک را مشخص می‌کند.",
    "می‌توانی نمودار کلاس را به کد تبدیل کنی و وضعیت، رفتار و سطح دسترسی را تشخیص بدهی.",
    "دو شخصیت با پنج امتیاز بساز. متد کم کردن امتیاز را فقط روی اولی اجرا کن. مقدار هر دو را مقایسه کن تا استقلال وضعیت آن‌ها را بسنجی.",
    "اگر فهرست وسایل را میان تمام شخصیت‌ها مشترک کنی، هر شخصیت وسایل دیگران را هم می‌بیند.",
    "دادهٔ متغیر هر شیء را جدا مقداردهی کن و فقط ویژگی مشترک را به ارث بده."
   ],
   [
    "Objects and inheritance",
    "An object combines data with operations that may change it. A class defines common rules.",
    "Translate a class diagram into code and distinguish state, behavior and visibility.",
    "Create two characters with five points each. Apply damage only to the first. Compare both values to check that their states are independent.",
    "Sharing one inventory list across characters makes every item appear in every inventory.",
    "Initialize mutable data per instance and inherit only genuinely shared properties."
   ]
  ],
  "tasks": [
   [
    "2",
    "5",
    "3",
    "7"
   ],
   [
    "11",
    "16 €",
    "13 €",
    "19 €"
   ],
   [
    "9",
    "Ja, ohne Rückgabe/بله، بدون مقدار بازگشتی/Yes, without returning a value",
    "Nein, void sperrt Änderungen/خیر، تغییر ممنوع است/No, void prevents changes",
    "Nur bei statischen Methoden/فقط متد ایستا/Only for static methods"
   ]
  ],
  "code": "class Figure:\n    def __init__(self, hp):\n        self.hp = hp\n    def hit(self, damage):\n        self.hp = max(0, self.hp - damage)\n\na, b = Figure(5), Figure(5)\na.hit(2)\nprint(a.hp, b.hp)  # 3 5",
  "glossary": [
   [
    "Instanz",
    "نمونهٔ کلاس",
    "Instance",
    "Ein einzelnes Objekt mit eigenem Zustand.",
    "یک شیء مشخص با وضعیت خودش.",
    "An individual object with its own state.",
    "Aus dem Bauplan Auto entsteht ein einzelnes Auto mit eigenem Kilometerstand.",
    "از روی الگوی موتر یک موتر با کیلومترشمار خودش ساخته می‌شود.",
    "A car blueprint produces one car with its own mileage."
   ],
   [
    "void",
    "بدون مقدار بازگشتی",
    "void",
    "Kennzeichnet eine Methode ohne Rückgabewert.",
    "نشانهٔ متدی که مقدار برنمی‌گرداند.",
    "Marks a method that returns no value.",
    "Eine UML-Methode speichert einen Wert und liefert nichts zurück.",
    "یک متد UML مقداری ذخیره می‌کند ولی چیزی برنمی‌گرداند.",
    "A UML operation stores a value and returns nothing."
   ],
   [
    "Kapselung",
    "کپسوله‌سازی",
    "Encapsulation",
    "Interne Daten werden über eine definierte Schnittstelle benutzt.",
    "استفاده از دادهٔ داخلی از طریق رابط مشخص.",
    "Accessing internal state through a defined interface.",
    "Der Preis ist privat und nur über eine geprüfte Methode änderbar.",
    "قیمت خصوصی است و فقط از طریق متدی با بررسی ورودی تغییر می‌کند.",
    "A private price can only be changed through a validated method."
   ],
   [
    "Vererbung",
    "وراثت",
    "Inheritance",
    "Übernahme von Eigenschaften oder Verhalten einer Basisklasse.",
    "دریافت ویژگی یا رفتار از کلاس پایه.",
    "Using attributes or behavior from a base class.",
    "Eine Unterklasse nutzt die Methoden der Elternklasse weiter.",
    "کلاس فرزند از متدهای کلاس والد استفاده می‌کند.",
    "A subclass reuses its parent’s methods."
   ]
  ]
 },
 {
  "course": "k10-ittechnik",
  "key": "rechner",
  "ids": [
   6,
   4,
   5,
   16,
   8,
   9
  ],
  "intro": [
   [
    "Vom Einschalten bis zur Bildausgabe",
    "Ein Rechner lädt Programme aus dauerhaftem Speicher in den Arbeitsspeicher. Prozessor und Grafikeinheit verarbeiten die Daten für die Ausgabe.",
    "Du verfolgst den Start und unterscheidest Wartezeit, Datenrate und Rechenleistung.",
    "Ein PC zeigt das Herstellerlogo, startet aber kein System. Prüfe zuerst, ob das Laufwerk erkannt wird. Startet das System und wird erst bei vielen geöffneten Programmen langsam, prüfe die Speicherauslastung. Derselbe Eindruck „langsam“ kann verschiedene Ursachen haben.",
    "GHz, GB und GT/s messen verschiedene Größen. Eine größere Zahl allein erklärt keinen Engpass.",
    "Ordne jedem Symptom die betroffene Phase und eine passende Messgröße zu."
   ],
   [
    "از روشن شدن تا نمایش تصویر",
    "کامپیوتر برنامه را از حافظهٔ دائمی به رم می‌آورد. پردازنده و بخش گرافیک داده‌ها را برای نمایش آماده می‌کنند.",
    "مسیر راه‌اندازی را دنبال می‌کنی و زمان انتظار، نرخ انتقال و قدرت پردازش را جدا می‌سنجی.",
    "اگر لوگوی سازنده دیده می‌شود ولی سیستم بالا نمی‌آید، اول شناسایی دیسک را بررسی کن. اگر سیستم بالا می‌آید و با باز شدن چند برنامه کند می‌شود، مصرف رم را ببین. کندی علت‌های متفاوت دارد.",
    "گیگاهرتز، گیگابایت و نرخ انتقال سه کمیت متفاوت‌اند. عدد بزرگ‌تر به تنهایی دلیل کندی را نشان نمی‌دهد.",
    "هر نشانه را به مرحلهٔ درست و یک اندازه‌گیری مناسب وصل کن."
   ],
   [
    "From power-on to display",
    "A computer loads programs from persistent storage into RAM. The processor and GPU process data for output.",
    "Trace startup and distinguish latency, throughput and processing power.",
    "If only the manufacturer logo appears, check drive detection. If startup succeeds but many open applications slow the system, inspect memory use.",
    "GHz, GB and GT/s measure different quantities. A larger number alone cannot locate a bottleneck.",
    "Match symptoms to a stage and a measurement."
   ]
  ],
  "tasks": [
   [
    "9",
    "45 · 2D",
    "45 · 3D",
    "42 · 2A"
   ],
   [
    "16",
    "25,6 GB/s",
    "3,2 GB/s",
    "204,8 GB/s"
   ],
   [
    "8",
    "E + A",
    "E",
    "A"
   ]
  ],
  "code": "UEFI → Bootloader → OS → RAM ↔ CPU → GPU → Display",
  "glossary": [
   [
    "Firmware",
    "میان‌افزار",
    "Firmware",
    "Gerätenahe Software, die Hardware steuert oder initialisiert.",
    "نرم‌افزاری نزدیک به سخت‌افزار برای کنترل یا آماده‌سازی آن.",
    "Low-level software that controls or initializes hardware.",
    "Schon vor dem Betriebssystem wird die Hardware initialisiert.",
    "پیش از سیستم‌عامل، سخت‌افزار آماده می‌شود.",
    "Hardware initialization happens before the operating system starts."
   ],
   [
    "Cache",
    "کش",
    "Cache",
    "Schneller Zwischenspeicher für erneut benötigte Daten.",
    "حافظهٔ سریع موقت برای داده‌های مورد نیاز مجدد.",
    "Fast temporary storage for likely reuse.",
    "Der Prozessor findet wiederholt benötigte Daten in einem kleinen schnellen Speicher.",
    "پردازنده دادهٔ پراستفاده را در حافظهٔ کوچک سریع می‌یابد.",
    "A processor finds frequently reused data in a small, fast store."
   ],
   [
    "ECC",
    "تصحیح خطای حافظه",
    "ECC",
    "Prüfinformationen zur Erkennung und Korrektur bestimmter Bitfehler.",
    "اطلاعات کمکی برای تشخیص و اصلاح برخی خطاهای بیت.",
    "Check information for detecting and correcting certain bit errors.",
    "Ein Speichermodul korrigiert einen einzelnen Bitfehler mit Prüfbits.",
    "ماژول حافظه خطای یک بیت را با بیت‌های کنترلی اصلاح می‌کند.",
    "A memory module corrects a single-bit error using check bits."
   ],
   [
    "Bandbreite",
    "پهنای باند",
    "Bandwidth",
    "Übertragbare Datenmenge je Zeiteinheit.",
    "مقدار دادهٔ قابل انتقال در واحد زمان.",
    "Data transfer capacity per unit of time.",
    "Ein Datenkanal kann maximal 32 GB pro Sekunde übertragen. Was beschreibt dieser Wert?",
    "یک کانال حداکثر ۳۲ گیگابایت در ثانیه انتقال می‌دهد. این مقدار بیانگر چیست؟",
    "A channel can move up to 32 GB per second. What does this measure describe?"
   ],
   [
    "EVA",
    "ورودی، پردازش، خروجی",
    "Input–process–output",
    "Modell für die drei Schritte der Datenverarbeitung.",
    "مدل سه مرحله‌ای جریان داده.",
    "Three stages of data processing.",
    "Ein Scanner liest ein, Software erkennt Text und ein Display zeigt ihn.",
    "اسکنر می‌خواند، برنامه متن را تشخیص می‌دهد و نمایشگر نشان می‌دهد.",
    "A scanner reads a page, software recognizes text and a display shows it."
   ],
   [
    "Hexadezimalsystem",
    "مبنای شانزده",
    "Hexadecimal",
    "Zahlensystem mit 16 Ziffern von 0 bis F.",
    "سامانهٔ عددی با شانزده نماد از صفر تا F.",
    "Base-16 notation with digits 0 through F.",
    "Die Ziffernfolge FF steht für den Dezimalwert 255.",
    "نماد FF نشان‌دهندهٔ مقدار ده‌دهی ۲۵۵ است.",
    "The digits FF represent decimal 255."
   ]
  ]
 },
 {
  "course": "k10-ittechnik",
  "key": "auswahl",
  "ids": [
   11,
   3,
   7,
   10,
   2
  ],
  "intro": [
   [
    "Hardware bedarfsgerecht auswählen",
    "Eine Anforderung beschreibt, was ein Arbeitsplatz leisten muss. Übersetze sie in eine überprüfbare Eigenschaft, bevor du Geräte vergleichst.",
    "Du prüfst Kompatibilität, Schutzbedarf und Energieverbrauch eines Arbeitsplatzes.",
    "Ein Büro ersetzt die SSD eines Rechners mit vertraulichen Daten. Notiere zunächst Steckplatz, unterstütztes Protokoll und Platz. Sichere die Daten und prüfe die Wiederherstellung. Vergleiche erst danach geeignete Laufwerke nach Leistung und Strombedarf.",
    "Ein passender Stecker garantiert weder die elektrische Kompatibilität noch einen erfolgreichen Start.",
    "Schließe ungeeignete Geräte aus, bevor du Vorteile bewertest."
   ],
   [
    "انتخاب سخت‌افزار بر اساس نیاز",
    "نیاز مشخص می‌کند محل کار چه کاری باید انجام دهد. پیش از مقایسه، نیاز را به مشخصه‌ای قابل آزمایش تبدیل کن.",
    "سازگاری، نیاز حفاظتی و مصرف برق سیستم را بررسی می‌کنی.",
    "دفتر می‌خواهد دیسک کامپیوتری با اطلاعات محرمانه را تعویض کند. جایگاه، پروتکل و فضای نصب را مشخص کن. پشتیبان بگیر و بازیابی را آزمایش کن. سپس مدل‌های سازگار را از نظر سرعت و مصرف مقایسه کن.",
    "جا رفتن اتصال به تنهایی سازگاری الکتریکی یا راه‌اندازی موفق را تضمین نمی‌کند.",
    "پیش از امتیازدهی گزینه‌های نامناسب را حذف کن."
   ],
   [
    "Selecting hardware",
    "A requirement states what a workstation must do. Convert it into a testable property before comparing devices.",
    "Check compatibility, protection needs and energy use.",
    "An office replaces a drive holding confidential files. Identify slot, protocol and space. Back up the data and test recovery. Then compare compatible drives for speed and power.",
    "Physical fit alone does not ensure electrical compatibility or successful startup.",
    "Eliminate unsuitable devices before scoring advantages."
   ]
  ],
  "tasks": [
   [
    "2",
    "14,40 €",
    "48 €",
    "144 €"
   ],
   [
    "3",
    "Nein/خیر/No",
    "Ja/بله/Yes",
    "Nur ab 1 TB/فقط از یک ترابایت/Only from 1 TB"
   ],
   [
    "10",
    "Integrität/یکپارچگی/Integrity",
    "Verfügbarkeit/دسترس‌پذیری/Availability",
    "Vertraulichkeit/محرمانگی/Confidentiality"
   ]
  ],
  "code": "30 W ÷ 1000 = 0.03 kW\n8 h × 200 = 1600 h\n0.03 kW × 1600 h = 48 kWh",
  "glossary": [
   [
    "Muss-Kriterium",
    "شرط ضروری",
    "Mandatory criterion",
    "Anforderung, deren Fehlen zum Ausschluss führt.",
    "شرطی که نبود آن باعث حذف گزینه می‌شود.",
    "Requirement whose absence disqualifies an option.",
    "Ohne Gigabit-Anschluss scheidet ein Gerät unabhängig vom Preis aus.",
    "دستگاه بدون پورت گیگابیت با هر قیمتی حذف می‌شود.",
    "A device without gigabit connectivity is rejected regardless of price."
   ],
   [
    "M.2",
    "فرم M.2",
    "M.2",
    "Bauform, die allein noch kein Übertragungsprotokoll festlegt.",
    "شکل فیزیکی که به تنهایی پروتکل را تعیین نمی‌کند.",
    "Physical format that alone does not determine protocol.",
    "Die Bezeichnung 2280 beschreibt hier eine 22 mm breite und 80 mm lange SSD-Platine.",
    "عدد ۲۲۸۰ برای این برد SSD عرض ۲۲ و طول ۸۰ میلی‌متر را نشان می‌دهد.",
    "The code 2280 identifies an SSD board 22 mm wide and 80 mm long."
   ],
   [
    "Zugriffszeit",
    "زمان دسترسی",
    "Access time",
    "Zeitspanne zwischen Anforderung und Zugriff auf Daten.",
    "فاصلهٔ زمانی میان درخواست و دسترسی به داده.",
    "Delay between requesting and accessing data.",
    "Zwischen Leseanforderung und ersten Daten vergehen 8 ms.",
    "از درخواست خواندن تا دریافت اولین داده هشت میلی‌ثانیه می‌گذرد.",
    "The first data arrive 8 ms after a read request."
   ],
   [
    "Integrität",
    "یکپارچگی",
    "Integrity",
    "Schutz vor unzulässigen Änderungen an Daten.",
    "حفاظت از داده در برابر تغییر غیرمجاز.",
    "Protection against improper data changes.",
    "Eine Prüfsumme zeigt eine unerwartete Änderung der Datei. Welches Schutzziel ist betroffen?",
    "مجموع کنترلی تغییر غیرمنتظرهٔ فایل را نشان می‌دهد. کدام هدف حفاظتی درگیر است؟",
    "A checksum reveals an unexpected file change. Which protection goal is involved?"
   ],
   [
    "Energieverbrauch",
    "مصرف انرژی",
    "Energy use",
    "Mittlere Leistung multipliziert mit Betriebsdauer.",
    "توان متوسط ضرب در زمان کارکرد.",
    "Average power multiplied by operating time.",
    "Ein Messgerät zeigt für den letzten Monat 42 kWh an.",
    "دستگاه اندازه‌گیری برای ماه گذشته ۴۲ کیلووات‌ساعت نشان می‌دهد.",
    "A meter reports 42 kWh for last month."
   ]
  ]
 },
 {
  "course": "k10-ittechnik",
  "key": "kalkulation",
  "ids": [
   0,
   13,
   1,
   12,
   14,
   15
  ],
  "intro": [
   [
    "Angebote kalkulieren und begründen",
    "Der Bezugspreis ist der Betrag für die Beschaffung einschließlich Bezugskosten nach vereinbarten Abzügen. Die wirtschaftliche Bewertung berücksichtigt zusätzlich Betrieb und Leistung.",
    "Du berechnest den Preis, vergleichst Angebote und begründest eine Kaufentscheidung.",
    "Ein Betrieb kauft fünf Monitore zu je 160 €. Nach 5 % Rabatt bleiben 760 €. Mit 20 € Versand sind es 780 €. Zwei Stunden Einrichtung zu 45 € erhöhen die Gesamtkosten auf 870 €. Vergleiche diesen Betrag mit einer Alternative inklusive Installation.",
    "Ein niedriger Stückpreis ist kein vollständiger Vergleich. Prüfe Menge, Lieferumfang, Laufzeit und identische Steuerbasis.",
    "Berechne zuerst Kosten auf derselben Grundlage. Bewerte danach Qualität und Vertragsbedingungen."
   ],
   [
    "محاسبه و مقایسهٔ پیشنهادها",
    "بهای خرید شامل قیمت پس از تخفیف‌ها و هزینهٔ تهیه است. برای ارزیابی اقتصادی هزینهٔ بهره‌برداری و خدمات را هم بررسی می‌کنیم.",
    "قیمت را حساب می‌کنی، پیشنهادها را می‌سنجی و برای انتخاب دلیل می‌آوری.",
    "پنج نمایشگر هرکدام ۱۶۰ یورو است. با پنج درصد تخفیف ۷۶۰ یورو می‌ماند. ارسال ۲۰ یورو است. دو ساعت نصب ساعتی ۴۵ یورو قیمت کل را به ۸۷۰ می‌رساند. حالا با پیشنهاد شامل نصب مقایسه کن.",
    "قیمت واحد کافی نیست. تعداد، خدمات، مدت قرارداد و یکسان بودن مبنای مالیات را بررسی کن.",
    "اول هزینه‌ها را هم‌مبنا کن. بعد کیفیت و شرایط قرارداد را بسنج."
   ],
   [
    "Comparing offers and costs",
    "Acquisition cost includes purchase expenses after agreed discounts. Economic decisions also consider operation and service.",
    "Calculate costs and justify a purchasing decision.",
    "Five monitors cost €160 each. A 5% discount leaves €760. Add €20 shipping and two hours of installation at €45 to reach €870. Compare with a quote including installation.",
    "Check quantity, included services, duration and tax basis before comparing prices.",
    "Establish comparable costs before scoring quality and terms."
   ]
  ],
  "tasks": [
   [
    "13",
    "912 €",
    "910 €",
    "930 €"
   ],
   [
    "1",
    "120 €",
    "40 €",
    "180 €"
   ],
   [
    "14",
    "1590 €",
    "1440 €",
    "1650 €"
   ]
  ],
  "code": "5 × 160 € = 800 €\n800 € × 0.95 = 760 €\n760 € + 20 € + 2 × 45 € = 870 €",
  "glossary": [
   [
    "Bezugspreis",
    "بهای تمام‌شدهٔ خرید",
    "Acquisition cost",
    "Preis nach Abzügen zuzüglich Bezugskosten.",
    "قیمت پس از کسر تخفیف‌ها و افزودن هزینه‌های خرید.",
    "Net purchase amount plus acquisition expenses.",
    "Nach allen Preisnachlässen rechnest du noch die Fracht hinzu. Welcher Preis entsteht?",
    "پس از تمام تخفیف‌ها کرایهٔ حمل را اضافه می‌کنی. چه قیمتی به دست می‌آید؟",
    "Add freight after all discounts. Which price results?"
   ],
   [
    "Skonto",
    "تخفیف پرداخت زودهنگام",
    "Early payment discount",
    "Vereinbarter Nachlass für rechtzeitige Zahlung innerhalb der Skontofrist.",
    "کاهش توافقی مبلغ برای پرداخت در مهلت مشخص.",
    "Agreed reduction for payment within a specified period.",
    "Bei Zahlung innerhalb von zehn Tagen werden zwei Prozent abgezogen.",
    "برای پرداخت طی ده روز دو درصد کسر می‌شود.",
    "Paying within ten days reduces the bill by two percent."
   ],
   [
    "Stundensatz",
    "نرخ ساعتی",
    "Hourly rate",
    "Betrag für eine abrechenbare Arbeitsstunde.",
    "مبلغ هر ساعت کار قابل‌محاسبه.",
    "Amount charged per billable hour.",
    "Ein Techniker berechnet für jede Arbeitsstunde 65 €. Was sind die 65 €?",
    "تخنیکر برای هر ساعت ۶۵ یورو می‌گیرد. این مبلغ بیانگر چیست؟",
    "A technician charges €65 for each hour. What does €65 represent?"
   ],
   [
    "Gewichtung",
    "وزن‌دهی",
    "Weighting",
    "Anteil eines Kriteriums an der Gesamtbewertung.",
    "سهم هر معیار از امتیاز کل.",
    "Contribution of a criterion to the overall score.",
    "Service zählt zu 30 Prozent für die Kaufentscheidung. Was legen die 30 Prozent fest?",
    "خدمات در تصمیم خرید ۳۰ درصد نقش دارد. این درصد چه چیزی را تعیین می‌کند؟",
    "Service accounts for 30 percent of a decision. What does that percentage specify?"
   ],
   [
    "Finanzierung",
    "تأمین مالی",
    "Financing",
    "Bereitstellung der Mittel für eine Anschaffung.",
    "فراهم کردن منابع مالی خرید.",
    "Providing funds for a purchase.",
    "Die Firma entscheidet, ob ein Bankkredit die Anschaffung ermöglichen soll.",
    "شرکت بررسی می‌کند آیا برای خرید وام بانکی بگیرد.",
    "A company considers a bank loan to fund equipment."
   ],
   [
    "Anfechtung",
    "اعتراض به اعتبار معامله",
    "Avoidance",
    "Erklärung, die bei erfüllten Voraussetzungen ein Rechtsgeschäft rückwirkend unwirksam macht.",
    "اعلامی که با تحقق شرایط، معامله را از ابتدا بی‌اعتبار می‌کند.",
    "Declaration that can invalidate a transaction retroactively if requirements are met.",
    "Ein Erklärungsirrtum soll rechtlich geltend gemacht werden.",
    "فرد می‌خواهد اشتباه در بیان اراده را از راه قانونی مطرح کند.",
    "Someone seeks to invalidate a declaration due to a qualifying mistake."
   ]
  ]
 },
 {
  "course": "k10-projekt",
  "key": "steuerung",
  "ids": [
   0,
   1,
   2,
   3,
   4,
   5
  ],
  "intro": [
   [
    "Projektplanung vom Ziel zum Netzplan",
    "Ein Projektplan verbindet Ergebnisse, Reihenfolge, Dauer und verfügbare Personen. Ein Netzplan zeigt, welche Vorgänge voneinander abhängen.",
    "Du bestimmst den frühesten Abschluss und erkennst, wo eine Verzögerung das ganze Projekt verschiebt.",
    "Nach einem Tag Vorbereitung laufen Beschaffung und Konfiguration einer Testumgebung parallel. Sie dauern vier und zwei Tage. Die Abnahme braucht danach einen Tag. Sie beginnt frühestens bei 5 und endet bei 6. Die kürzere Aufgabe kann zwei Tage später enden, ohne die Abnahme zu verschieben.",
    "Parallele Zeiten werden nicht addiert. Prüfe aber, ob dieselbe Person beide Aufgaben erledigen soll.",
    "Am gemeinsamen Nachfolger zählt das späteste Ende aller Vorgänger."
   ],
   [
    "برنامه‌ریزی پروژه و نمودار وابستگی",
    "برنامهٔ پروژه نتیجه، ترتیب، مدت و افراد در دسترس را به هم وصل می‌کند. نمودار وابستگی نشان می‌دهد هر فعالیت منتظر کدام کار است.",
    "اولین زمان پایان و تأثیر تأخیر هر فعالیت را تعیین می‌کنی.",
    "پس از یک روز آماده‌سازی، خرید چهار روز و تنظیم محیط آزمایش دو روز هم‌زمان طول می‌کشد. پذیرش یک روزه منتظر هر دو می‌ماند. در زمان ۵ شروع و در ۶ تمام می‌شود. کار کوتاه‌تر دو روز فرصت تأخیر دارد.",
    "زمان‌های موازی را جمع نکن. بررسی کن که آیا هر دو کار به یک نفر وابسته‌اند یا خیر.",
    "برای آغاز فعالیت مشترک، آخرین پایان پیش‌نیازها را انتخاب کن."
   ],
   [
    "Project scheduling",
    "A plan connects outcomes, dependencies, duration and available people. A network diagram shows which activities must wait.",
    "Find the earliest finish and identify delays that affect completion.",
    "After one day of preparation, purchasing takes four days and test setup takes two in parallel. Acceptance takes one more day after both finish. It starts at 5 and ends at 6. Setup has two days of float.",
    "Do not add parallel durations. Check whether the same person is needed for both tasks.",
    "A shared successor waits for the latest prerequisite to finish."
   ]
  ],
  "tasks": [
   [
    "2",
    "6",
    "5",
    "7"
   ],
   [
    "3",
    "3 / 1",
    "1 / 3",
    "3 / 3"
   ],
   [
    "4",
    "−3 h",
    "0 h",
    "+3 h"
   ]
  ],
  "code": "A = 1\nB = 4   C = 2\nD = 1\nA + max(B, C) + D = 6",
  "glossary": [
   [
    "Iteration",
    "دور تکرار",
    "Iteration",
    "Arbeitszyklus mit anschließendem Feedback.",
    "چرخهٔ کار همراه با بازخورد.",
    "Work cycle followed by feedback.",
    "Nach jedem Test fließt Feedback in den nächsten Entwicklungszyklus ein.",
    "بازخورد هر آزمایش وارد دور بعدی توسعه می‌شود.",
    "Each test informs the next development cycle."
   ],
   [
    "Meilenstein",
    "نقطهٔ عطف",
    "Milestone",
    "Zeitpunkt, an dem ein vereinbartes Ergebnis überprüft wird.",
    "زمان بررسی یک نتیجهٔ مشخص.",
    "Point at which an agreed result is checked.",
    "Die dokumentierte Abnahme markiert den Abschluss der Installation.",
    "تأیید مستند نشان‌دهندهٔ پایان نصب است.",
    "Documented acceptance marks installation completion."
   ],
   [
    "FEZ",
    "زودترین پایان",
    "Earliest finish",
    "Frühester Anfang plus Vorgangsdauer.",
    "زودترین شروع به‌علاوهٔ مدت فعالیت.",
    "Earliest start plus activity duration.",
    "Start bei 4, Dauer 3. Welche Größe erhältst du mit 4 + 3?",
    "شروع ۴ و مدت ۳ است. حاصل جمع کدام کمیت است؟",
    "Earliest start is 4 and duration 3. What does 4 + 3 give?"
   ],
   [
    "Pufferzeit",
    "زمان شناور",
    "Float",
    "Spielraum für Verzögerungen im Terminplan.",
    "زمان قابل‌استفاده برای تأخیر در برنامه.",
    "Scheduling flexibility for delays.",
    "Ein Vorgang kann zwei Tage später enden, ohne den Endtermin zu verschieben.",
    "یک فعالیت می‌تواند دو روز دیرتر تمام شود و پایان پروژه تغییر نکند.",
    "A task may finish two days later without moving the deadline."
   ],
   [
    "Kapazität",
    "ظرفیت",
    "Capacity",
    "Verfügbare Leistung in einem bestimmten Zeitraum.",
    "توان کاری موجود در یک بازهٔ زمانی.",
    "Available work in a given period.",
    "Nächste Woche stehen 24 Personenstunden zur Verfügung. Was wurde ermittelt?",
    "هفتهٔ بعد ۲۴ نفرساعت در دسترس است. چه چیزی تعیین شده؟",
    "Next week 24 person-hours are available. What was measured?"
   ],
   [
    "Storming",
    "مرحلهٔ اختلاف نقش‌ها",
    "Storming",
    "Phase, in der Rollen und Zuständigkeiten umstritten sind.",
    "مرحله‌ای که در آن دربارهٔ مسئولیت‌ها اختلاف وجود دارد.",
    "Phase involving conflicts over responsibilities.",
    "Im neuen Team geraten zwei Mitglieder über Zuständigkeiten aneinander.",
    "دو عضو تیم تازه بر سر مسئولیت اختلاف دارند.",
    "Two new team members clash over responsibilities."
   ]
  ]
 },
 {
  "course": "k10-bgwp",
  "key": "betrieb",
  "ids": [
   0,
   2,
   1,
   3
  ],
  "intro": [
   [
    "Unternehmen im Wettbewerb",
    "Ein Unternehmen verbindet Kapital, Arbeit und Wissen, um Güter oder Dienste anzubieten. Seine Rechtsform regelt die Organisation. Die Marktform beschreibt seine Wettbewerbsumgebung.",
    "Du unterscheidest Eigentum, Unternehmensleitung und Marktposition.",
    "Eine kleine IT-GmbH verkauft weniger Geräte. Die Geschäftsführung prüft zuerst Absatz und Preise der Konkurrenz. Sinkt die Nachfrage bei unverändertem Preis, untersucht sie Kundenwünsche. Das Team lernt zusätzlich, Wartung anzubieten. Ein Kurs allein belegt aber keinen späteren Verkaufserfolg.",
    "GmbH und Monopol beantworten unterschiedliche Fragen. Die Rechtsform verrät nicht die Zahl der Konkurrenten.",
    "Prüfe getrennt, wer entscheidet, welche Alternativen Kunden haben und welche Fähigkeiten fehlen."
   ],
   [
    "شرکت و رقابت در بازار",
    "شرکت سرمایه، کار و دانش را برای عرضهٔ کالا یا خدمت ترکیب می‌کند. شکل حقوقی ساختار شرکت را و ساختار بازار وضعیت رقابت را توضیح می‌دهد.",
    "مالکیت، مدیریت و جایگاه بازار را از هم جدا می‌کنی.",
    "فروش تجهیزات یک شرکت آی‌تی کاهش یافته است. مدیر اول مقدار فروش و قیمت رقبا را می‌سنجد. اگر قیمت ثابت است ولی تقاضا کمتر شده، نیاز مشتری را بررسی می‌کند. تیم برای خدمات نگهداری آموزش می‌بیند. دوره به تنهایی افزایش فروش را ثابت نمی‌کند.",
    "شکل حقوقی GmbH تعداد رقیبان را مشخص نمی‌کند.",
    "جداگانه ببین چه کسی تصمیم می‌گیرد، مشتری چه گزینه‌هایی دارد و تیم چه مهارتی کم دارد."
   ],
   [
    "Companies and competition",
    "A company combines capital, work and knowledge to supply products or services. Legal form describes organization. Market structure describes competition.",
    "Distinguish ownership, management and market position.",
    "An IT company sells fewer devices. Management checks sales and competitors’ prices. With falling demand at unchanged prices it investigates customer needs and trains staff to offer maintenance. Training alone does not prove future sales growth.",
    "Being a GmbH says nothing about the number of competitors.",
    "Check decision makers, customer alternatives and missing capabilities separately."
   ]
  ],
  "tasks": [
   [
    "0",
    "Nein/خیر/No",
    "Ja/بله/Yes",
    "Ab 2 Personen/از دو نفر به بالا/From two people"
   ],
   [
    "1",
    "Nein, die Ursache bleibt offen/خیر، علت معلوم نیست/No, the cause is unknown",
    "Ja, der Preis ist gleich/بله، قیمت ثابت است/Yes, price is unchanged",
    "Ja, der Absatz sinkt/بله، فروش کاهش یافته/Yes, sales fell"
   ],
   [
    "3",
    "Beide/هر دو/Both",
    "Nur Job Rotation/فقط گردش شغلی/Job rotation only",
    "Nur Blended Learning/فقط آموزش ترکیبی/Blended learning only"
   ]
  ],
  "code": "80 → 60 = −20\n−20 ÷ 80 × 100 = −25 %",
  "glossary": [
   [
    "Gesellschafter",
    "شریک",
    "Shareholder",
    "Person oder Organisation mit einem Anteil an der Gesellschaft.",
    "شخص یا سازمان دارای سهم در شرکت.",
    "Person or organization holding a company share.",
    "Eine Person besitzt 20 Prozent einer GmbH, führt sie aber nicht.",
    "فردی ۲۰ درصد شرکت را دارد ولی مدیر نیست.",
    "Someone owns 20 percent of a GmbH without managing it."
   ],
   [
    "Oligopol",
    "انحصار چندجانبه",
    "Oligopoly",
    "Markt mit wenigen maßgeblichen Anbietern auf der Angebotsseite.",
    "بازاری با چند عرضه‌کنندهٔ اصلی.",
    "Market with a small number of major suppliers.",
    "Drei Anbieter teilen sich nahezu den gesamten Markt mit vielen Käufern.",
    "سه عرضه‌کننده تقریباً کل بازار با خریداران زیاد را در اختیار دارند.",
    "Three suppliers serve nearly the entire market of many buyers."
   ],
   [
    "Nachfrage",
    "تقاضا",
    "Demand",
    "Menge, die Kunden zu einem bestimmten Preis kaufen wollen und können.",
    "مقداری که مشتری در قیمت معین می‌خواهد و می‌تواند بخرد.",
    "Quantity buyers are willing and able to purchase at a given price.",
    "Zum Preis von 12 € möchten und können Kunden 60 Stück kaufen.",
    "با قیمت ۱۲ یورو مشتریان توان و قصد خرید ۶۰ واحد دارند.",
    "Customers want and can afford 60 units at €12."
   ],
   [
    "Job Rotation",
    "گردش شغلی",
    "Job rotation",
    "Geplanter Wechsel von Aufgabenbereichen zum Lernen.",
    "تغییر برنامه‌ریزی‌شدهٔ وظایف برای یادگیری.",
    "Planned changes of work assignments for learning.",
    "Ein Azubi wechselt planmäßig zwischen Einkauf, Support und Lager.",
    "کارآموز طبق برنامه بین خرید، پشتیبانی و انبار جابه‌جا می‌شود.",
    "A trainee rotates between purchasing, support and storage."
   ]
  ]
 },
 {
  "course": "k10-pug",
  "key": "arbeit",
  "ids": [
   1,
   2,
   3,
   7,
   4
  ],
  "intro": [
   [
    "Ausbildung, Arbeit und Schutzrechte",
    "Ein Ausbildungsvertrag dient dem Erwerb beruflicher Fähigkeiten. Bei einem Arbeitsvertrag steht die vereinbarte Arbeit gegen Vergütung im Vordergrund. Schutzvorschriften begrenzen die Gestaltung beider Verhältnisse.",
    "Du prüfst, welche Regel zu einer konkreten Situation passt.",
    "Ein erwachsener Azubi ist von 8 bis 16 Uhr im Betrieb. Mit einer halben Stunde Pause bleiben 7,5 Stunden Arbeit. Kontrolliere danach, ob die Aufgaben dem Ausbildungsplan entsprechen. Die Stundenrechnung allein beantwortet diese zweite Frage nicht.",
    "Übertrage Regeln für Erwachsene nicht ungeprüft auf Jugendliche. Bei Fristen können wenige Tage entscheidend sein.",
    "Prüfe Person, Vertrag, tatsächliche Tätigkeit und Zeitpunkt getrennt."
   ],
   [
    "آموزش حرفه‌ای، کار و حقوق حمایتی",
    "هدف قرارداد آموزش کسب مهارت حرفه‌ای است. در قرارداد کار انجام وظیفه در برابر مزد محور اصلی است. قوانین حمایتی برای هر دو محدودیت تعیین می‌کنند.",
    "تشخیص می‌دهی برای یک وضعیت مشخص کدام قاعده را باید بررسی کرد.",
    "کارآموز بزرگ‌سال از ۸ تا ۱۶ در شرکت است. با نیم ساعت وقفه ۷٫۵ ساعت کار می‌کند. بعد بررسی کن وظایف با برنامهٔ آموزشی مرتبط‌اند یا خیر. محاسبهٔ ساعت به پرسش دوم پاسخ نمی‌دهد.",
    "مقررات بزرگ‌سالان را بدون بررسی برای نوجوانان به کار نبر. در مهلت قانونی چند روز هم مهم است.",
    "شخص، نوع قرارداد، وظیفهٔ واقعی و زمان را جداگانه بررسی کن."
   ],
   [
    "Training, employment and protection",
    "Vocational training aims to build occupational skills. An employment contract focuses on agreed work for pay. Protective rules limit both arrangements.",
    "Identify which rule applies to a situation.",
    "An adult apprentice attends from 8 to 16. A half-hour break leaves 7.5 hours of work. Check separately whether duties match the training plan.",
    "Do not apply adult limits to minors without checking. A few days may matter for deadlines.",
    "Check the person, agreement, actual duties and timing separately."
   ]
  ],
  "tasks": [
   [
    "3",
    "8,5 h",
    "9 h",
    "9,5 h"
   ],
   [
    "7",
    "Nein, 30 Minuten zu viel/خیر، نیم ساعت زیاد است/No, 30 minutes too long",
    "Ja, bis 10 Stunden/بله، تا ده ساعت/Yes, up to 10 hours",
    "Ja, nach einer Pause/بله، بعد از استراحت/Yes, after a break"
   ],
   [
    "4",
    "Nein/خیر/No",
    "Ja/بله/Yes",
    "Nur bei Vollzeit/فقط تمام‌وقت/Only for full-time work"
   ]
  ],
  "code": "16:00 − 08:00 = 8 h\n8 h − 0.5 h = 7.5 h",
  "glossary": [
   [
    "Ausbildungsziel",
    "هدف آموزشی",
    "Training objective",
    "Berufliche Fähigkeit, die eine Aufgabe vermitteln soll.",
    "مهارت حرفه‌ای مورد نظر یک فعالیت.",
    "Occupational skill an assignment should develop.",
    "Am Ende soll der Azubi selbstständig einen Arbeitsplatz einrichten können.",
    "کارآموز باید در پایان بتواند مستقل یک محل کار آماده کند.",
    "The apprentice should be able to set up a workstation independently by the end."
   ],
   [
    "Tarifvertrag",
    "قرارداد جمعی",
    "Collective agreement",
    "Vereinbarung zwischen Gewerkschaft und Arbeitgeberseite.",
    "توافق میان اتحادیه و طرف کارفرما.",
    "Agreement between a union and the employer side.",
    "Gewerkschaft und Arbeitgeberverband vereinbaren neue Entgeltgruppen.",
    "اتحادیه و انجمن کارفرمایان گروه‌های تازهٔ معاش را تعیین می‌کنند.",
    "A union and an employers’ association agree new pay groups."
   ],
   [
    "Ruhepause",
    "وقفهٔ استراحت",
    "Rest break",
    "Geplante Unterbrechung der Arbeitszeit zur Erholung.",
    "وقفهٔ برنامه‌ریزی‌شده برای استراحت.",
    "Scheduled interruption of work for rest.",
    "Eine fest eingeplante halbe Stunde unterbricht die Schicht zur Erholung.",
    "نیم ساعت استراحت برنامه‌ریزی‌شده شیفت را قطع می‌کند.",
    "A scheduled half hour interrupts a shift for rest."
   ],
   [
    "Mutterschutz",
    "حمایت از مادران",
    "Maternity protection",
    "Besondere Schutzregeln unter anderem für Schwangerschaft und Stillzeit.",
    "مقررات حمایتی ویژه از جمله در بارداری و شیردهی.",
    "Special protections including during pregnancy and breastfeeding.",
    "Bei der Schichtplanung müssen besondere Grenzen für eine stillende Mitarbeiterin berücksichtigt werden.",
    "برای کارمند شیرده هنگام تنظیم شیفت محدودیت ویژه وجود دارد.",
    "Shift planning must account for specific protections for a breastfeeding employee."
   ],
   [
    "Kündigungsschutzklage",
    "دعوی اعتراض به اخراج",
    "Dismissal challenge",
    "Gerichtliche Überprüfung der Wirksamkeit einer Kündigung.",
    "بررسی اعتبار اخراج توسط دادگاه.",
    "Court review of the validity of a dismissal.",
    "Das Arbeitsgericht soll prüfen, ob eine Kündigung wirksam war.",
    "دادگاه کار باید اعتبار اخراج را بررسی کند.",
    "The labour court is asked to review a dismissal."
   ]
  ]
 },
 {
  "course": "k10-pug",
  "key": "gesellschaft",
  "ids": [
   0,
   6,
   5,
   8
  ],
  "intro": [
   [
    "Beteiligung in Betrieb und Gemeinde",
    "Beteiligung heißt, Interessen in eine Entscheidung einzubringen. Wer zuständig ist, hängt vom konkreten Anliegen ab. Ein Unfallbericht hat einen anderen Zweck als eine Forderung oder eine Wahl.",
    "Du ordnest ein Anliegen dem Betriebsrat, einer Gewerkschaft, der Unfallversicherung oder der Gemeinde zu.",
    "Das Team möchte andere Pausenzeiten. Es sammelt Schichtdaten und wendet sich an den Betriebsrat. Eine Forderung nach einem neuen Branchentarif richtet sich dagegen an die Tarifparteien. Bei einer Kommunalwahl entscheiden Wahlberechtigte über örtliche Vertretungen.",
    "Ein Vorschlag ist noch keine Entscheidung. Die Interessenvertretung im Betrieb ist nicht die kommunale Vertretung.",
    "Bestimme zuerst den Ort und das Ziel der Beteiligung. Wähle dann den passenden Ansprechpartner."
   ],
   [
    "مشارکت در محل کار و شهر",
    "مشارکت یعنی وارد کردن خواسته‌ها در تصمیم‌گیری. مرجع مناسب به موضوع بستگی دارد. گزارش حادثه با مطالبهٔ جمعی و انتخابات هدف متفاوت دارد.",
    "تشخیص می‌دهی چه زمانی باید به شورا، اتحادیه، بیمهٔ حادثه یا مرجع محلی مراجعه کرد.",
    "تیم تغییر زمان وقفه می‌خواهد. اطلاعات شیفت‌ها را جمع می‌کند و به شورای کارکنان می‌دهد. درخواست تغییر قرارداد جمعی به طرف‌های مذاکره مربوط است. در انتخابات محلی افراد واجد شرایط نمایندگان محل را انتخاب می‌کنند.",
    "پیشنهاد هنوز تصمیم نهایی نیست. شورای کارکنان هم شورای شهر نیست.",
    "اول محل و هدف مشارکت را مشخص کن و بعد مرجع درست را انتخاب کن."
   ],
   [
    "Participation at work and in the community",
    "Participation means bringing interests into a decision. Responsibility depends on the issue. An incident report has a different purpose from a demand or an election.",
    "Identify when to contact the works council, union, accident insurer or municipality.",
    "A team collects shift data and asks the works council about different breaks. A new sector agreement involves the bargaining parties. Local elections select municipal representatives.",
    "A proposal is not a decision. A works council does not represent the municipality.",
    "Identify the setting and goal before choosing the contact."
   ]
  ],
  "tasks": [
   [
    "6",
    "Nein, die Arbeit läuft weiter/خیر، کار ادامه دارد/No, work continues",
    "Ja, jede Forderung genügt/بله، هر مطالبه کافی است/Yes, any demand suffices",
    "Ja, wenn es um Lohn geht/بله، اگر دربارهٔ معاش باشد/Yes, for pay demands"
   ],
   [
    "8",
    "Beide/هر دو/Both",
    "Nur Kumulieren/فقط تجمیع/Cumulation only",
    "Nur Panaschieren/فقط پخش رأی/Panachage only"
   ],
   [
    "5",
    "Unfallversicherung/بیمهٔ حوادث/Accident insurance",
    "Rentenversicherung/بیمهٔ بازنشستگی/Pension insurance",
    "Pflegeversicherung/بیمهٔ مراقبت/Care insurance"
   ]
  ],
  "code": "-",
  "glossary": [
   [
    "Initiativrecht",
    "حق ابتکار",
    "Right of initiative",
    "Möglichkeit, selbst eine Maßnahme vorzuschlagen.",
    "امکان پیشنهاد یک اقدام از طرف خود.",
    "Ability to propose a measure proactively.",
    "Der Betriebsrat bringt selbst eine neue Pausenregelung ins Gespräch.",
    "شورای کارکنان خودش طرح تازه‌ای برای وقفه پیشنهاد می‌دهد.",
    "The works council itself proposes a new break policy."
   ],
   [
    "Streik",
    "اعتصاب",
    "Strike",
    "Gemeinsame Arbeitsniederlegung zur Durchsetzung von Forderungen.",
    "توقف جمعی کار برای پیگیری مطالبات.",
    "Concerted work stoppage to pursue demands.",
    "Beschäftigte legen gemeinsam die Arbeit nieder, um Forderungen durchzusetzen.",
    "کارمندان برای پیگیری مطالبات، کار را دسته‌جمعی متوقف می‌کنند.",
    "Workers collectively stop work to press their demands."
   ],
   [
    "Unfallversicherung",
    "بیمهٔ حوادث",
    "Accident insurance",
    "Sozialversicherungszweig für versicherte Unfälle und Berufskrankheiten.",
    "شاخه‌ای برای حوادث تحت پوشش و بیماری‌های شغلی.",
    "Social insurance covering insured accidents and occupational diseases.",
    "Ein versicherter Arbeitsunfall erfordert Rehabilitation. Welcher Zweig ist zuständig?",
    "حادثهٔ شغلی تحت پوشش به توان‌بخشی نیاز دارد. مسئول کدام بیمه است؟",
    "An insured workplace accident requires rehabilitation. Which branch is responsible?"
   ],
   [
    "Panaschieren",
    "پخش رأی میان فهرست‌ها",
    "Panachage",
    "Verteilung von Stimmen auf Kandidaten verschiedener Listen.",
    "تقسیم رأی میان نامزدهای فهرست‌های مختلف.",
    "Distributing votes across different candidate lists.",
    "Auf dem Stimmzettel werden Personen aus zwei Listen ausgewählt.",
    "در برگهٔ رأی افراد دو فهرست مختلف انتخاب می‌شوند.",
    "The ballot includes candidates from two different lists."
   ]
  ]
 }
];
function installSchool10(){
 const languages=['de','fa','en'];
 const fields=(row,i)=>row[i].split('|').map(s=>s.trim());
 for(const unit of schoolUnits10){
  const c=CATALOG.find(x=>x.id===unit.course);
  const id=c.id+'/'+unit.key;
  const rows=reviewTopics10[c.id];
  const content={answer:0,additionalSources:[],source:['10-Schule · '+c.id.slice(4).toUpperCase(),'']};
  const data={cases:{},tasks:[]}, locale={terms:{},tasks:[]};
  const task=(index,i)=>{
   const [key,...opts]=unit.tasks[index];
   const [,,q,hint,why]=fields(rows[key],i);
   const options=opts.map(s=>s.includes('/')&&s.split('/').length===3?s.split('/')[i]:s);
   return [q,options,hint,why];
  };
  languages.forEach((lang,i)=>{
   const [title,definition,goal,example,mistake,summary]=unit.intro[i];
   const sections=unit.ids.map(k=>{
    const [title,body,q,tip,solution]=fields(rows[k],i);
    return {title,body,caseText:q+' '+solution};
   });
   const [q,options,hint,feedback]=task(0,i);
   const terms=unit.glossary.map(t=>[t[0],t[3+i]]);
   const steps=sections.map(s=>({title:s.title,body:s.caseText}));
   if(unit.code!=='-')steps.unshift({title:['Ablauf','مراحل اجرا','Walkthrough'][i],body:goal,code:unit.code});
   content[lang]={title,definition,goal,example,mistake,summary,sections,terms,readerTerms:unit.glossary.map(t=>[t[i],t[3+i]]),
    explanation:sections.map(s=>s.body).join('\n\n'),q,options,answer:0,feedback,hints:[hint,goal],
    worked:{title:['Rechenwege und Praxisfälle','حل گام‌به‌گام مثال‌ها','Worked examples'][i],source:'10-Schule',steps}};
   if(i===2)locale.start=[q,options,feedback];
  });
  for(const [n,key] of unit.ids.entries()){
   const term=unit.glossary[n];
   const [de]=fields(rows[key],0);
   data.cases[term[0]]=term[6];
   locale.terms[term[0]]=[term[2],term[1],term[5],term[8],term[7]];
   content.additionalSources.push(...(reviewSources10[de]||[]));
  }
  function addTask([prompt,choices,hint,explain],fa,en){
   data.tasks.push({prompt,choices,hint,explain});
   locale.tasks.push([en,fa]);
  }
  for(const n of [1,2])addTask(...languages.map((_,i)=>task(n,i)));
  if(unit.ids.length===4)addTask(...languages.map((lang,i)=>{
   const l=content[lang];
   return [['Welche Aussage beschreibt einen typischen Fehler?','کدام عبارت یک اشتباه رایج را بیان می‌کند؟','Which statement describes a common error?'][i],[l.mistake,l.goal,l.definition],l.summary,l.example];
  }));
  c.order.push(unit.key);
  (c.en??={})[unit.key]=content.en;
  REVISED[id]=content;
  LESSON_PRACTICE[id]=data;
  LESSON_LOCALES[id]=locale;
 }
 ['pt','ip-praxis'].forEach((key,n)=>{
  const lesson=REVISED['k10-fuit/'+key];
  languages.forEach((lang,i)=>{
   
   const [title,body,q,tip,solution]=fields(reviewTopics10['k10-fuit'][n],i);
   (lesson.schoolWork??={})[lang]={title,source:'10-Schule · Packet Tracer',steps:[{title:['Aufbau','تنظیمات','Setup'][i],body},{title:q,body:tip+' '+solution}]};
  });
 });
}
