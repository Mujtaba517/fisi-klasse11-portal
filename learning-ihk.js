/* Original bilingual learning material; reviewed sources, not official examination questions. */
const IHK_REVIEW={date:'2026-12-17',sources:[
 ['IHK-AkA · Prüfungskatalog ab 2025','https://www.ihk-aka.de/aktuelles/pruefungsnews/detail/202409'],
 ['FIAusbV · Prüfungsbereiche Systemintegration','https://www.gesetze-im-internet.de/fiausbv/BJNR025000020.html'],
 ['IHK Würzburg-Schweinfurt · Prüfung und Projektantrag','https://www.wuerzburg.ihk.de/ausbildungspruefungen/'],
 ['BIBB · Umsetzungshilfe Fachinformatik','https://www.bibb.de/dienst/publikationen/de/16661']
]};
(function(){
 const lessons={
  uml:{source:['OMG · UML 2.5.1','https://www.omg.org/spec/UML/2.5.1'],de:{
   title:'UML: einen Ablauf verständlich modellieren',goal:'Du liest eine einfache Aktivität mit Entscheidung und unterscheidest sie von einem Klassendiagramm.',
   definition:'UML ist eine standardisierte Sprache für Modelle. Verschiedene Diagrammarten beantworten unterschiedliche Fragen. Ein Aktivitätsdiagramm zeigt Abläufe; ein Klassendiagramm zeigt Klassen und Beziehungen.',
   explanation:'Beginne mit einer konkreten Frage: Was geschieht nach einer Supportanfrage? Benenne Aktionen mit Tätigkeiten, etwa „Ticket prüfen“. Eine Entscheidung teilt den Ablauf nach Bedingungen auf. Beschrifte die ausgehenden Wege eindeutig, zum Beispiel [vollständig] und [unvollständig]. Nach einer Korrektur kann der Ablauf erneut zur Prüfung führen. Ein gemeinsames Ende macht sichtbar, wann der betrachtete Vorgang abgeschlossen ist.',
   example:'Ein Ticket wird geprüft. Fehlen Angaben, fragt der Support nach. Ist es vollständig, wird es zugewiesen. Das Modell zeigt die Entscheidung; es beschreibt noch keinen fertigen Programmcode.',
   mistake:'UML besteht nicht nur aus einem Diagramm. Wähle die Diagrammart passend zur Frage und verwechsle Entscheidung und parallele Bearbeitung nicht.',
   terms:[['Modell','Eine vereinfachte Darstellung eines bestimmten Sachverhalts.'],['Aktion','Ein einzelner Arbeitsschritt in einer Aktivität.'],['Bedingung','Eine Regel, die entscheidet, welcher Weg weiterführt.']],
   remember:['Erst die Frage, dann die Diagrammart.','Aktionen benennen Tätigkeiten.','Entscheidungswege brauchen eindeutige Bedingungen.'],summary:'Ein gutes Modell macht den Ablauf prüfbar, bevor er umgesetzt wird.',q:'Du möchtest zeigen, was nach einem unvollständigen Ticket passiert. Welche Darstellung passt?',options:['Aktivitätsdiagramm mit Entscheidung','Klassendiagramm ohne Ablauf','Liste mit IP-Adressen'],answer:0,feedback:'Das Aktivitätsdiagramm zeigt Aktionen und alternative Wege. Die Bedingung bestimmt die nächste Aktion.'
  },fa:{
   title:'UML؛ مدل‌کردن یک روند به زبان روشن',goal:'یک فعالیت ساده با تصمیم را بخوانی و آن را از نمودار کلاس تشخیص بدهی.',
   definition:'UML زبانی استاندارد برای مدل‌سازی است. هر نوع نمودار به سؤال متفاوتی پاسخ می‌دهد. نمودار فعالیت، روند کار را نشان می‌دهد؛ نمودار کلاس، کلاس‌ها و رابطه‌هایشان را.',
   explanation:'از یک سؤال واقعی شروع کن: پس از دریافت درخواست پشتیبانی چه اتفاقی می‌افتد؟ هر فعالیت را با یک کار مشخص نام بگذار؛ مثلاً «بررسی تیکت». تصمیم، روند را بر اساس شرط به مسیرهای متفاوت می‌برد. شرط هر مسیر را روشن بنویس؛ مثلاً [کامل] و [ناقص]. پس از اصلاح اطلاعات می‌توان دوباره به مرحلهٔ بررسی برگشت. پایان مشترک نشان می‌دهد این روند کجا تمام می‌شود.',
   example:'تیکت بررسی می‌شود. اگر اطلاعات کم باشد، پشتیبانی سؤال می‌کند؛ اگر کامل باشد، مسئول تعیین می‌شود. مدل تصمیم را نشان می‌دهد، ولی هنوز کد برنامه نیست.',
   mistake:'UML فقط یک نوع نمودار ندارد. نوع نمودار باید با سؤال تو هماهنگ باشد؛ تصمیم و اجرای موازی یک مفهوم نیستند.',
   terms:[['Modell','نمایش ساده‌شدهٔ یک موضوع مشخص.'],['Aktion','یک گام کاری در فعالیت.'],['Bedingung','قاعده‌ای که مسیر بعدی را تعیین می‌کند.']],
   remember:['اول سؤال، بعد انتخاب نمودار.','نام فعالیت باید یک کار را توصیف کند.','مسیرهای تصمیم شرط روشن می‌خواهند.'],summary:'مدل خوب، روند را پیش از اجرا قابل‌بررسی می‌کند.',q:'می‌خواهی نشان بدهی بعد از تیکت ناقص چه رخ می‌دهد. کدام مناسب است؟',options:['نمودار فعالیت با تصمیم','نمودار کلاس بدون روند','فهرست آدرس‌های IP'],answer:0,feedback:'نمودار فعالیت، کارها و مسیرهای جایگزین را نشان می‌دهد. شرط مشخص می‌کند کدام کار انجام شود.'
  }},
  bpmn:{source:['OMG · BPMN 2.0.2','https://www.omg.org/spec/BPMN/2.0.2'],de:{
   title:'BPMN: Geschäftsprozesse und Zuständigkeiten',goal:'Du unterscheidest Ereignis, Aufgabe, Gateway und die Kommunikation zwischen Beteiligten.',
   definition:'BPMN ist eine standardisierte Notation für Geschäftsprozesse. Sie zeigt, was einen Prozess auslöst, welche Aufgaben ausgeführt werden und wie Entscheidungen oder Nachrichten den Ablauf beeinflussen.',
   explanation:'Ein Startereignis beschreibt den Auslöser. Aufgaben sind konkrete Arbeiten. Ein exklusives Gateway wählt anhand von Bedingungen einen Weg. Ein Endereignis beendet den dargestellten Prozesspfad. Ein Pool steht für einen Beteiligten; Lanes ordnen Verantwortlichkeiten innerhalb eines Pools. Sequenzflüsse beschreiben den Ablauf innerhalb eines Pools. Nachrichtenflüsse zeigen den Austausch zwischen getrennten Beteiligten. Diese beiden Verbindungen haben verschiedene Aufgaben.',
   example:'Ein Kunde sendet eine Anfrage. Im Support-Pool wird sie geprüft. Beim exklusiven Gateway „Angaben vollständig?“ folgt entweder „Rückfrage senden“ oder „Ticket zuweisen“. Die Nachricht zum Kunden verbindet die Beteiligten.',
   mistake:'Zeichne keinen Sequenzfluss zwischen zwei getrennten Pools. Der Nachrichtenaustausch wird mit einem Nachrichtenfluss modelliert.',
   terms:[['Ereignis','Ein Auslöser oder Ergebnis im Prozess.'],['Gateway','Ein Element zur Steuerung des Prozessflusses.'],['Nachrichtenfluss','Kommunikation zwischen getrennten Beteiligten.']],
   remember:['Aufgabe: Was wird getan?','Gateway: Welcher Weg folgt?','Pools und Nachrichten trennen Verantwortlichkeiten.'],summary:'BPMN hilft, Abläufe und Übergaben gemeinsam zu verstehen.',q:'Welche Verbindung zeigt eine Nachricht vom Kunden-Pool zum Support-Pool?',options:['Nachrichtenfluss','Sequenzfluss über beide Pools','Eine neue Subnetzmaske'],answer:0,feedback:'Nachrichtenflüsse verbinden getrennte Beteiligte. Sequenzflüsse bleiben innerhalb eines Pools.'
  },fa:{
   title:'BPMN؛ روند کسب‌وکار و مسئولیت‌ها',goal:'رویداد، وظیفه، دروازهٔ تصمیم و ارتباط بین طرف‌های مختلف را تشخیص بدهی.',
   definition:'BPMN نشانه‌گذاری استاندارد برای فرایندهای کسب‌وکار است. نشان می‌دهد چه چیزی روند را شروع می‌کند، چه کارهایی انجام می‌شوند و تصمیم‌ها یا پیام‌ها چگونه روی روند اثر دارند.',
   explanation:'رویداد شروع، محرک کار را نشان می‌دهد. وظیفه یعنی کاری مشخص. دروازهٔ انحصاری بر اساس شرط فقط یک مسیر را انتخاب می‌کند. رویداد پایان، مسیر نمایش‌داده‌شده را تمام می‌کند. Pool نمایندهٔ یک طرف فرایند است؛ Lane مسئولیت‌ها را داخل یک Pool دسته‌بندی می‌کند. جریان ترتیبی، روند کار را داخل یک Pool نشان می‌دهد. جریان پیام، تبادل اطلاعات بین طرف‌های جدا را نمایش می‌دهد. این دو اتصال وظیفهٔ یکسان ندارند.',
   example:'مشتری درخواست می‌فرستد. در Pool پشتیبانی، درخواست بررسی می‌شود. تصمیم «اطلاعات کامل است؟» به «ارسال سؤال» یا «تعیین مسئول تیکت» می‌رسد. پیام به مشتری، ارتباط بین دو طرف را نشان می‌دهد.',
   mistake:'جریان ترتیبی را از مرز دو Pool جدا عبور نده؛ ارتباط آن‌ها جریان پیام است.',
   terms:[['Ereignis','محرک یا نتیجه‌ای در روند.'],['Gateway','عنصری برای کنترل مسیر فرایند.'],['Nachrichtenfluss','ارتباط بین طرف‌های جداگانه.']],
   remember:['وظیفه: چه کاری انجام می‌شود؟','دروازه: کدام مسیر ادامه می‌یابد؟','Pool و پیام، مسئولیت و ارتباط را روشن می‌کنند.'],summary:'BPMN کمک می‌کند روند و تحویل کار بین افراد قابل‌فهم باشد.',q:'پیام از Pool مشتری به Pool پشتیبانی با چه چیزی نمایش داده می‌شود؟',options:['جریان پیام','جریان ترتیبی بین هر دو Pool','یک ماسک شبکهٔ جدید'],answer:0,feedback:'جریان پیام، طرف‌های جدا را به هم مرتبط می‌کند؛ جریان ترتیبی داخل یک Pool می‌ماند.'
  }},
  ki:{source:['BSI · Generative KI-Modelle','https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/KI/Generative_KI-Modelle.pdf?__blob=publicationFile'],de:{
   title:'Generative KI: Ergebnisse prüfen und Daten schützen',goal:'Du nutzt KI als Unterstützung und begründest, welche Ausgaben und Eingaben kontrolliert werden müssen.',
   definition:'Generative KI erzeugt zum Beispiel Text, Bilder oder Code. Eine flüssig formulierte Ausgabe ist kein Beweis für Richtigkeit. Eine Halluzination ist eine plausibel wirkende, aber falsche oder unbelegte Ausgabe.',
   explanation:'Lege zuerst die Aufgabe und das erwartete Ergebnis fest. Verwende nur Informationen, die für den Dienst und den Zweck freigegeben sind. Prüfe danach Fakten an Originalquellen. Teste vorgeschlagenen Code in einer geeigneten Testumgebung und untersuche Nebenwirkungen. Ein Modell kann eine Quelle erfinden oder veraltete Befehle vorschlagen. Dokumentiere wichtige Prüfungen und lasse folgenreiche Änderungen durch verantwortliche Personen freigeben.',
   example:'Die KI schlägt einen Switch-Befehl vor. Du prüfst Hersteller, Modell und Softwareversion in der Dokumentation und testest die Wirkung im Labor. Zugangsdaten und personenbezogene Ticketdaten gehören nicht ungeprüft in den Prompt.',
   mistake:'Eine Quellenangabe oder ein sicherer Ton macht die Antwort nicht automatisch korrekt. Öffne die Quelle und prüfe, ob sie die Aussage wirklich belegt.',
   terms:[['Prompt','Die Eingabe mit Aufgabe und Kontext.'],['Halluzination','Eine überzeugend wirkende, falsche oder unbelegte Ausgabe.'],['Validierung','Die Prüfung anhand von Quellen, Anforderungen und Tests.']],
   remember:['Vertrauliche Daten nur nach freigegebenen Regeln verwenden.','Fakten an Originalquellen kontrollieren.','Code vor dem produktiven Einsatz prüfen und testen.'],summary:'KI spart Arbeit erst dann zuverlässig, wenn du das Ergebnis fachlich kontrollierst.',q:'Die KI nennt eine Quelle zu einem Netzwerkbefehl. Was ist der nächste sinnvolle Schritt?',options:['Quelle öffnen, Versionsbezug und Aussage prüfen','Befehl sofort produktiv ausführen','Die Antwort nur länger formulieren lassen'],answer:0,feedback:'Eine Quelle kann falsch zugeordnet oder erfunden sein. Prüfe Dokumentation und Version und teste die Änderung.'
  },fa:{
   title:'هوش مصنوعی مولد؛ بررسی پاسخ و حفاظت از داده',goal:'از هوش مصنوعی کمک بگیری و بدانی چرا ورودی‌ها و خروجی‌های آن باید بررسی شوند.',
   definition:'هوش مصنوعی مولد می‌تواند متن، تصویر یا کد تولید کند. روان‌بودن پاسخ، درست‌بودن آن را ثابت نمی‌کند. توهم یعنی خروجی‌ای که باورپذیر است، ولی غلط یا بدون مدرک است.',
   explanation:'ابتدا وظیفه و نتیجهٔ مورد انتظار را مشخص کن. فقط اطلاعاتی را وارد کن که استفاده از آن‌ها برای آن سرویس و هدف مجاز شده است. سپس واقعیت‌ها را با منابع اصلی بررسی کن. کد پیشنهادی را در محیط آزمایشی مناسب اجرا و اثرهای جانبی را کنترل کن. مدل ممکن است منبع بسازد یا فرمانی قدیمی پیشنهاد کند. بررسی‌های مهم را ثبت کن و تغییرهای حساس را به تأیید مسئول برسان.',
   example:'هوش مصنوعی فرمانی برای سوئیچ پیشنهاد می‌کند. سازنده، مدل و نسخهٔ نرم‌افزار را در مستندات بررسی می‌کنی و اثر فرمان را در آزمایشگاه می‌آزمایی. رمزها و داده‌های شخصیِ تیکت را بدون بررسی مجوز وارد پرسش نکن.',
   mistake:'داشتن منبع یا لحن مطمئن، تضمین درستی نیست. منبع را باز کن و ببین واقعاً آن ادعا را تأیید می‌کند یا نه.',
   terms:[['Prompt','ورودی شامل وظیفه و اطلاعات زمینه.'],['Halluzination','خروجی باورپذیر ولی غلط یا بدون مدرک.'],['Validierung','بررسی با منابع، نیازمندی‌ها و آزمایش.']],
   remember:['اطلاعات محرمانه فقط طبق قواعد مجاز.','واقعیت‌ها را با منبع اصلی بررسی کن.','کد را پیش از استفادهٔ واقعی کنترل و آزمایش کن.'],summary:'کمک هوش مصنوعی زمانی قابل‌اتکاست که نتیجه را تخصصی بررسی کنی.',q:'هوش مصنوعی برای یک فرمان شبکه منبع داده است؛ قدم مناسب چیست؟',options:['بازکردن منبع و بررسی نسخه و ادعا','اجرای فوری روی سیستم واقعی','درخواست پاسخ طولانی‌تر'],answer:0,feedback:'منبع می‌تواند ساختگی یا نامرتبط باشد. مستندات و نسخه را بررسی کن و تغییر را آزمایش کن.'
  }}
 };
 const c={id:'ihk-methoden',grade:'11',subject:{de:'Methoden & KI · Zusatzmodul',fa:'روش‌ها و هوش مصنوعی؛ بخش تکمیلی'},order:Object.keys(lessons),de:{},fa:{},visual:{icon:'◈',color:'#e4f0f8',ink:'#32678a',desc:['UML, BPMN und KI mit Beispielen verstehen. Ergänzung über die Schuljahre hinweg.','UML، BPMN و هوش مصنوعی را با مثال بفهم؛ بخش تکمیلی برای سال‌های مختلف.']}};
 for(const [k,l] of Object.entries(lessons)){c.de[k]=l.de;c.fa[k]=l.fa;REVISED[c.id+'/'+k]={de:l.de,fa:l.fa,source:l.source,additionalSources:[IHK_REVIEW.sources[0]],minutes:8,reviewedAt:IHK_REVIEW.date}}
 CATALOG.push(c);
})();
