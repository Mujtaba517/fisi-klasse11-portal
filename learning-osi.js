/* One worked example for both school years. Keep the existing lesson and card IDs. */
const LernovaOSI = (() => {
  const keys = ['k10-fuit/osi', 'it-systeme/osi'];
  const source = ['ISO/IEC 7498-1 · OSI', 'https://www.iso.org/standard/20269.html'];
  const more = [
    ['ITU-T X.200 · Kapitel 7', 'https://www.itu.int/rec/T-REC-X.200-199407-I/en'],
    ['RFC 9110 · HTTPS', 'https://www.rfc-editor.org/rfc/rfc9110.html#section-4.2.2']
  ];
  const layers = [
    {
      n:7, en:'Application', name:'Anwendungsschicht',
      de:['Was möchte der Browser vom Server?',
        'Auf dieser Schicht legen Regeln fest, wie ein Programm etwas anfordert und wie der Server antwortet. Eine solche Regelsammlung heißt Protokoll.',
        'Du klickst auf „Stundenplan“. Dein Browser sendet mit dem Webprotokoll HTTP die Anfrage „GET /stundenplan“. GET bedeutet hier „Schick mir diese Seite“.'],
      fa:['کاربرد','مرورگر از سرور چه می‌خواهد؟',
        'برای این‌که دو برنامه حرف هم را بفهمند، باید بدانند چطور درخواست بدهند و چطور جواب بدهند. به این مجموعهٔ قواعد «پروتکل» می‌گویند.',
        'روی «برنامهٔ درسی» می‌زنی. مرورگر با پروتکل وب HTTP می‌نویسد «GET /stundenplan». یعنی «لطفاً صفحهٔ برنامهٔ درسی را برایم بفرست».']
    },
    {
      n:6, en:'Presentation', name:'Darstellungsschicht',
      de:['Wie werden die Daten dargestellt?',
        'Beide Seiten müssen dieselben Zeichen aus einer Folge von Bytes lesen können. Dafür vereinbaren sie eine Zeichencodierung. Ein Byte besteht aus acht Bits. Jedes Bit ist eine Null oder eine Eins.',
        'Im Stundenplan steht „Übung“. Speichert der Server das Ü mit der Codierung UTF-8 und liest dein Browser es genauso, siehst du das richtige Zeichen. Bei einer falschen Codierung siehst du anstelle des Ü vielleicht zwei seltsame Zeichen.'],
      fa:['نمایش داده‌ها','دو طرف چطور نوشته را یکسان می‌خوانند؟',
        'کامپیوتر برای انتقال حروف از عدد استفاده می‌کند. کُدگذاری مشخص می‌کند کدام دنباله از بایت‌ها به کدام حرف تبدیل شود. هر بایت هشت بیت دارد و هر بیت یک صفر یا یک است.',
        'در برنامهٔ درسی واژهٔ آلمانی «Übung» آمده است. اگر سرور آن را با UTF-8 بنویسد و مرورگر هم با همین روش بخواند، حرف Ü درست دیده می‌شود. با کُدگذاری اشتباه ممکن است به جای Ü دو علامت نامفهوم ببینی.']
    },
    {
      n:5, en:'Session', name:'Sitzungsschicht',
      de:['Wie bleibt das Gespräch geordnet?',
        'Im OSI-Modell beginnt, steuert und beendet diese Schicht den Austausch zwischen zwei Programmen. Sie kann auch festhalten, bis wohin beide Seiten gekommen sind.',
        'Stell dir vor, du lädst den Plan für zehn Wochen. Beide Seiten bestätigen nach Woche vier einen Zwischenstand. Bricht der Dialog ab, könnten sie bei Woche fünf weitermachen. Dazu müssen beide diese Funktion unterstützen.'],
      fa:['نشست یا جلسه','اگر گفت‌وگو قطع شد، از کجا ادامه بدهیم؟',
        'در مدل OSI این لایه گفت‌وگوی دو برنامه را آغاز، مدیریت و تمام می‌کند. دو طرف می‌توانند حین کار مشخص کنند تا کدام مرحله با موفقیت پیش رفته‌اند.',
        'فرض کن برنامهٔ ده هفته را می‌گیری. هر دو طرف تأیید کرده‌اند که چهار هفته رسیده و بعد ارتباط قطع می‌شود. اگر هر دو از ادامه دادن پشتیبانی کنند، می‌توانند از هفتهٔ پنجم شروع کنند.']
    },
    {
      n:4, en:'Transport', name:'Transportschicht',
      de:['Welcher Dienst soll die Daten bekommen?',
        'Auf einem Server laufen oft mehrere Dienste. Die Portnummer hilft, sie zu unterscheiden. TCP ist ein Transportprotokoll. Es liefert die Bytes in der richtigen Reihenfolge oder meldet einen Fehler, wenn die Übertragung scheitert.',
        'Für die verschlüsselte Webseite nutzt dein Browser TCP-Port 443 am Server. Geht ein Teil der Daten verloren, kann TCP die fehlenden Bytes erneut senden.'],
      fa:['انتقال','داده باید به کدام سرویس برسد؟',
        'یک سرور می‌تواند چند سرویس داشته باشد. شمارهٔ پورت کمک می‌کند داده به سرویس درست برسد. در این مثال از پروتکل انتقال TCP استفاده می‌کنیم. این پروتکل بایت‌ها را به ترتیب تحویل می‌دهد و اگر انتقال ممکن نباشد، خطا می‌دهد.',
        'مرورگر برای باز کردن سایت امن به پورت ۴۴۳ سرور وصل می‌شود. اگر بخشی از داده در راه گم شود، TCP می‌تواند همان بایت‌ها را دوباره بفرستد.']
    },
    {
      n:3, en:'Network', name:'Vermittlungsschicht',
      de:['In welches Netz muss das Paket?',
        'Die Daten reisen in kleinen Einheiten, den Paketen. Die Ziel-IP gibt an, zu welchem Gerät das Paket soll. Ein Router verbindet verschiedene Netze. Er liest diese Adresse und wählt mit seiner Routingtabelle den nächsten Schritt.',
        'Dein PC hat die Adresse 192.168.10.20. Der Schulserver hat in unserem Beispiel die Adresse 203.0.113.8. Er liegt außerhalb deines lokalen Netzes. Der PC schickt das Paket deshalb über seinen Router weiter.'],
      fa:['شبکه یا مسیریابی','بسته در نهایت باید به کجا برسد؟',
        'داده‌ها به شکل بسته‌های کوچک فرستاده می‌شوند. آدرس IP مقصد مشخص می‌کند بسته قرار است به کدام دستگاه برسد. روتر شبکه‌ها را به هم وصل می‌کند. آدرس مقصد را می‌خواند و با کمک جدول مسیرهایش تصمیم می‌گیرد بسته را از کدام راه بفرستد.',
        'فرض کن IP کامپیوترت 192.168.10.20 و IP سرور مکتب 203.0.113.8 است. سرور در شبکهٔ محلی تو نیست. پس کامپیوتر بسته را از راه روتر می‌فرستد.']
    },
    {
      n:2, en:'Data Link', name:'Sicherungsschicht',
      de:['Wer bekommt die Daten im lokalen Netz?',
        'Ethernet verpackt das IP-Paket in einen Rahmen, auch Frame genannt. Die Zieladresse auf dem Rahmen ist die MAC-Adresse der Netzwerkschnittstelle, die ihn vor Ort bekommen soll.',
        'Der Server liegt in einem anderen Netz. Deshalb verwendet dein PC die MAC-Adresse des Routers in deinem Netz. Der Switch verbindet die Geräte im lokalen Netz und leitet den Rahmen zum Router weiter. Für den nächsten Netzabschnitt entsteht ein neuer Rahmen.'],
      fa:['پیوند داده','در همین شبکه، داده را به چه کسی تحویل بدهیم؟',
        'در شبکهٔ اترنت، بستهٔ IP داخل یک قاب به نام Frame قرار می‌گیرد. روی قاب، آدرس محلی گیرندهٔ بعدی، یعنی MAC آن، در شبکهٔ محلی نوشته می‌شود.',
        'چون سرور مکتب در شبکهٔ دیگری است، کامپیوتر روی قاب، MAC رابط محلی روتر را می‌نویسد. سوئیچ، دستگاهی که وسایل شبکهٔ محلی را به هم وصل می‌کند، قاب را به روتر می‌رساند. روتر برای بخش بعدی مسیر یک قاب تازه می‌سازد.']
    },
    {
      n:1, en:'Physical', name:'Bitübertragungsschicht',
      de:['Wie kommen die Bits durch das Kabel?',
        'Auf dieser Schicht werden Nullen und Einsen als messbare Signale übertragen. Das Medium bestimmt die Art des Signals.',
        'Deine Netzwerkkarte sendet elektrische Signale durch das Kupferkabel zum Switch. Der Switch liest daraus wieder Bits. Bei Glasfaser würde das mit Licht funktionieren.'],
      fa:['فیزیکی','صفر و یک‌ها چطور از کابل عبور می‌کنند؟',
        'در این لایه بیت‌ها، یعنی صفر و یک‌ها، به سیگنال قابل انتقال تبدیل می‌شوند. نوع سیگنال به وسیلهٔ انتقال بستگی دارد.',
        'کارت شبکهٔ کامپیوتر سیگنال الکتریکی را از کابل مسی به سوئیچ می‌فرستد. سوئیچ از روی سیگنال دوباره بیت‌ها را می‌خواند. در فیبر نوری همین کار با نور انجام می‌شود.']
    }
  ];
  const de = {
    title:'Das OSI-Modell',
    goal:'Du kannst den Weg einer Webanfrage erklären und Port, IP-Adresse und MAC-Adresse unterscheiden.',
    definition:'Das OSI-Modell erklärt, wie zwei Computer Daten austauschen. Es teilt die Arbeit in sieben Aufgabenbereiche ein. Jeder Bereich heißt Schicht. So kannst du bei einem Fehler gezielt fragen, welcher Teil der Übertragung betroffen ist.',
    explanation:'Du öffnest auf dem Schul-PC deinen Stundenplan. Der Browser fragt den Schulserver nach der Seite. Das ist der Computer, der den Stundenplan bereitstellt. Der Server steht in einem anderen Netz. Der PC ist per Netzwerkkabel angeschlossen. Wir nehmen an, dass der Browser die Adresse des Servers schon kennt. Die Seite wird über eine verschlüsselte Verbindung (HTTPS) mit TCP geladen.',
    receive:'Am Server geht es von Schicht 1 bis 7. Aus Signalen werden Bits. Der Server liest den Rahmen und das IP-Paket. TCP liefert die Daten an den Webdienst. Nach der Entschlüsselung kann der Webserver die Anfrage lesen. Jetzt sendet er den Stundenplan zurück und dein PC wird zum Empfänger.',
    example:'Der Port 443 bezeichnet hier den Webdienst. Die IP-Adresse 203.0.113.8 ist das Ziel des Pakets. Die Ziel-MAC-Adresse auf dem ersten Rahmen gehört zur lokalen Schnittstelle des Routers.',
    summary:'Beim Senden gehst du von 7 nach 1, beim Empfangen von 1 nach 7. Port bedeutet Dienst, Ziel-IP bedeutet Ziel im Netz und Ziel-MAC bedeutet Empfänger auf diesem Abschnitt.',
    remember:['Schicht 4 ordnet Daten einem Dienst zu.','Schicht 3 führt zum Zielnetz.','Schicht 2 liefert lokal an den nächsten Empfänger.'],
    mistake:'Am PC leuchtet die Link-LED. Das zeigt, dass die physische Verbindung zum nächsten Gerät steht. Ob der Schulserver erreichbar ist und die richtige Seite liefert, weißt du damit noch nicht.',
    q:'Welche Schicht beschreibt die elektrischen Signale im Kupferkabel zwischen PC und Switch?',
    options:['Schicht 2 · Sicherung','Schicht 1 · Bitübertragung','Schicht 4 · Transport'],answer:1,
    hints:['Geht es um die Bedeutung der Nachricht oder um ihren Weg durch das Kabel?','Suche die Schicht, die Bits als Signale überträgt.'],
    feedback:'Schicht 1 überträgt die Bits als elektrische Signale. Schicht 2 ordnet die Bits zu Rahmen. Schicht 4 arbeitet mit Ports.'
  };
  const fa = {
    title:'مدل OSI',
    goal:'می‌توانی مسیر درخواست یک صفحهٔ وب را توضیح بدهی و فرق پورت، IP و MAC را بگویی.',
    definition:'مدل OSI توضیح می‌دهد که دو کامپیوتر چطور با هم اطلاعات ردوبدل می‌کنند. برای فهم آسان‌تر، این کار را به هفت بخش تقسیم می‌کنیم. به هر بخش یک «لایه» می‌گوییم. وقتی مشکلی پیش بیاید، می‌توانیم بررسی کنیم کدام بخش درست کار نمی‌کند.',
    explanation:'فرض کن پشت کامپیوتر مکتب نشسته‌ای و می‌خواهی برنامهٔ درسی‌ات را ببینی. مرورگر از سرور مکتب صفحه را می‌خواهد. سرور همان کامپیوتری است که برنامهٔ درسی را در اختیار تو می‌گذارد. سرور در شبکهٔ دیگری است و کامپیوترت با کابل به شبکه وصل است. فرض می‌کنیم مرورگر آدرس سرور را از قبل می‌داند. در این مثال، صفحه با اتصال رمزگذاری‌شدهٔ HTTPS و با کمک TCP باز می‌شود.',
    receive:'در سرور مسیر از لایهٔ ۱ تا ۷ است. سیگنال‌ها دوباره به بیت تبدیل می‌شوند. سرور قاب و بستهٔ IP را می‌خواند. TCP داده را به سرویس وب تحویل می‌دهد. بعد از باز شدن رمز، سرور درخواست را می‌خواند. حالا سرور برنامهٔ درسی را می‌فرستد و کامپیوتر تو گیرنده می‌شود.',
    example:'در این مثال پورت ۴۴۳ مربوط به سرویس وب است. مقصد بسته، IP سرور یعنی 203.0.113.8 است. اما MAC روی اولین قاب به رابط محلی روتر تعلق دارد.',
    summary:'در فرستنده از ۷ به ۱ می‌رویم و در گیرنده از ۱ به ۷. پورت می‌گوید کدام سرویس، IP می‌گوید کدام مقصد و MAC می‌گوید گیرنده در همین بخش شبکه کیست.',
    remember:['لایهٔ ۴ داده را به سرویس مناسب تحویل می‌دهد.','لایهٔ ۳ مسیر رسیدن به شبکهٔ مقصد را مشخص می‌کند.','لایهٔ ۲ داده را به گیرندهٔ بعدی در شبکهٔ محلی می‌رساند.'],
    mistake:'روشن بودن چراغ شبکهٔ کامپیوتر فقط نشان می‌دهد اتصال فیزیکی تا دستگاه بعدی برقرار است. هنوز معلوم نیست سرور مکتب در دسترس است یا صفحهٔ درست را می‌فرستد.',
    q:'سیگنال‌های الکتریکی در کابل مسی بین کامپیوتر و سوئیچ مربوط به کدام لایه‌اند؟',
    options:['لایهٔ ۲ · پیوند داده','لایهٔ ۱ · فیزیکی','لایهٔ ۴ · انتقال'],answer:1,
    hints:['سؤال دربارهٔ معنی پیام است یا عبور آن از کابل؟','کدام لایه بیت‌ها را به سیگنال تبدیل می‌کند؟'],
    feedback:'لایهٔ ۱ بیت‌ها را به شکل سیگنال الکتریکی انتقال می‌دهد. لایهٔ ۲ با قاب‌ها کار می‌کند و لایهٔ ۴ با پورت‌ها.'
  };
  const advanced = {
    de:{
      title:'Das OSI-Modell in der Praxis',
      mistake:'Ein Ping zum Router klappt, der Stundenplan lädt trotzdem nicht. Der Ping zeigt nur, dass der Router auf diese Anfrage antwortet. Prüfe als Nächstes, ob der Servername zur richtigen IP aufgelöst wird und der Webdienst auf TCP-Port 443 erreichbar ist.',
      q:'Der Webserver steht in einem anderen Netz. An welche Ziel-MAC-Adresse sendet der PC den ersten Ethernet-Frame mit der Webanfrage?',
      options:['An die MAC-Adresse des Webservers','An die eigene MAC-Adresse des PCs','An die MAC-Adresse der lokalen Schnittstelle des Standardgateways'],answer:2,
      hints:['Kann dein PC den Server direkt im lokalen Netz erreichen?','Das Standardgateway ist der Router, der dein Netz mit anderen Netzen verbindet.'],
      feedback:'Das IP-Paket ist für den Webserver bestimmt, aber der erste Frame geht zum Router. Der Switch leitet ihn im lokalen Netz weiter. Der Router entfernt den Rahmen und verpackt das Paket für den nächsten Abschnitt neu.'
    },
    fa:{
      title:'مدل OSI در عمل',
      mistake:'فرض کن روتر به پینگ جواب می‌دهد، ولی برنامهٔ درسی باز نمی‌شود. پینگ فقط پاسخ روتر را نشان می‌دهد. بررسی کن که نام سرور به IP درست تبدیل می‌شود و سرویس وب روی پورت ۴۴۳ در دسترس است.',
      q:'سرور وب در شبکهٔ دیگری قرار دارد. کامپیوتر روی اولین قاب اترنت حاوی درخواست وب، کدام MAC را به عنوان مقصد می‌نویسد؟',
      options:['آدرس MAC سرور وب','آدرس MAC خود کامپیوتر','آدرس MAC رابط محلی روتر پیش‌فرض'],answer:2,
      hints:['آیا کامپیوتر می‌تواند سرور را مستقیماً در شبکهٔ محلی پیدا کند؟','دروازهٔ پیش‌فرض همان روتری است که شبکهٔ تو را به شبکه‌های دیگر وصل می‌کند.'],
      feedback:'مقصد بستهٔ IP سرور وب است، اما اولین قاب را باید به روتر رساند. سوئیچ قاب را به روتر می‌رساند. روتر قاب را باز می‌کند و برای بخش بعدی مسیر، بسته را داخل قاب تازه‌ای می‌گذارد.'
    }
  };

  function install(records, cards = []) {
    for (const [i,key] of keys.entries()) {
      const item = records[key];
      if (!item) continue;
      item.source = source;
      item.additionalSources = more;
      item.minutes = i ? 9 : 8;
      for (const language of ['de','fa']) {
        const persian = language === 'fa';
        const l = { ...(persian ? fa : de), ...(i ? advanced[language] : {}) };
        l.sections = layers.map(row => {
          const [name,question,body,example] = persian ? row.fa : [row.name,...row.de];
          return { n:row.n, name, english:row.en, german:row.name, question, body, example,
            title:row.n+' · '+name+' – '+row.en };
        });
        // Preserve the original term order so that saved study cards keep their meaning.
        l.terms = item[language].terms.map(([name],index) => {
          const originalName = item.de.terms[index][0];
          const row = l.sections.find(r => r.english === originalName);
          return row ? [name, row.title+' · '+row.body] : item[language].terms[index];
        });
        item[language] = l;
        for (const card of cards.filter(c => c.lesson === key)) {
          if (card.type === 'term') {
            const row = l.sections.find(r => r.english === card.front.de);
            if (row) card.back[language] = row.title+' · '+row.body;
          } else if (card.type === 'practice') {
            card.front[language] = l.q;
            card.back[language] = l.options[l.answer]+' — '+l.feedback;
          } else if (card.type === 'concept') {
            card.front[language] = persian ? 'مدل OSI چیست؟' : 'Was ist das OSI-Modell?';
            card.back[language] = l.definition;
          }
        }
      }
    }
  }

  const symbols = [
    '<rect x="3" y="4" width="26" height="17" rx="2"/><path d="M12 27h8M16 21v6M8 9h16M8 13h8"/>',
    '<rect x="2" y="9" width="28" height="14" rx="3"/><path d="M7 14h2v4H7zM15 14h2v4h-2zM23 14h2v4h-2z"/>',
    '<circle cx="16" cy="16" r="13"/><path d="M8 13h16l-4-4M24 19H8l4 4"/>',
    '<rect x="5" y="4" width="22" height="10" rx="2"/><rect x="5" y="18" width="22" height="10" rx="2"/><path d="M10 9h1m4 0h6M10 23h1m4 0h6"/>'
  ];
  // All text is authored here. Isolate technical tokens in a right-to-left paragraph.
  const prose = s => s.replace(/GET \/stundenplan|(?:\d+\.){3}\d+(?:\/\d+)?|UTF-8|\b(?:TCP|HTTPS?|MAC|IP|OSI|Frame|Segment|GET|Port|Übung)\b/g,
    x => '<bdi dir="ltr">'+x+'</bdi>');

  function blocks(l, language, key) {
    const rtl = language === 'fa';
    const t = (a,b) => rtl ? b : a;
    const num = n => new Intl.NumberFormat(language).format(n);
    const list = t(['Schul-PC','Switch','Router','Schulserver'],['کامپیوتر','سوئیچ','روتر','سرور مکتب']);
    const path = '<ol class="osi-path">'+list.map((label,i) =>
      '<li><svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+symbols[i]+'</svg>'+label+'</li>').join('')+'</ol>';
    const result = [];
    function part(title,body,tag=title) {
      result.push([2,'<div class="osi-unit"><h2>'+title+'</h2>'+body+'</div>',tag]);
    }
    const p = value => '<p>'+prose(value)+'</p>';
    part(t('Was ist das OSI-Modell?','مدل OSI چیست؟'),p(l.definition)+
      '<p class="osi-aside">'+t('OSI steht für <bdi>Open Systems Interconnection</bdi>. Die sieben Schichten sind Aufgabenbereiche. Ein einziges Gerät kann mehrere davon übernehmen.','نام کامل OSI عبارت <bdi dir="ltr">Open Systems Interconnection</bdi> است، یعنی «ارتباط میان سیستم‌های باز». هفت لایه، هفت دسته وظیفه‌اند. یک دستگاه می‌تواند چند وظیفه را با هم انجام دهد.')+'</p>');
    part(t('Ein Klick auf deinen Stundenplan','یک کلیک روی برنامهٔ درسی'),p(l.explanation)+path+
      p(t('Die Pfeile zeigen einen vereinfachten Weg durch das Netz. Jetzt schauen wir in den PC. Beim Senden gehen wir von Schicht 7 bis 1.','فلش‌ها مسیر ساده‌شدهٔ درخواست در شبکه را نشان می‌دهند. حالا داخل کامپیوتر را ببینیم. هنگام فرستادن، از لایهٔ ۷ شروع می‌کنیم و به لایهٔ ۱ می‌رسیم.')));
    for (const row of l.sections) {
      const label = '<span class="osi-no">'+num(row.n)+'</span><span>'+row.name+'<small lang="en" dir="ltr">'+
        (rtl ? row.german+' · ' : '')+row.english+'</small></span>';
      const aside = row.n === 6 ?
        '<p class="osi-aside">'+t('Codieren und Verschlüsseln haben verschiedene Ziele. UTF-8 legt fest, wie Zeichen gespeichert werden. Bei HTTPS schützt TLS die Daten auf dem Weg vor Mitlesen.','کُدگذاری و رمزگذاری دو کار متفاوت‌اند. UTF-8 مشخص می‌کند حروف چطور ذخیره شوند. در HTTPS پروتکل TLS از خوانده شدن پیام در مسیر جلوگیری می‌کند.')+'</p>' : row.n === 5 ?
        '<p class="osi-aside">'+t('In der Praxis übernimmt die Websoftware oft mehrere Aufgaben der Schichten 5 bis 7 gemeinsam. Ob ein Download fortgesetzt werden kann, hängt von der Software ab.','در وب، نرم‌افزار معمولاً کارهای لایه‌های ۵ تا ۷ را با هم انجام می‌دهد. ادامه دادن دانلود از نقطهٔ قبلی به امکانات همان نرم‌افزار بستگی دارد.')+'</p>' : '';
      part(label,'<p class="osi-key">'+row.question+'</p>'+p(row.body)+
        '<div class="osi-case"><strong>'+t('Am Beispiel','در مثال ما')+'</strong>'+p(row.example)+'</div>'+aside,
        num(row.n)+' · '+row.name);
    }
    part(t('Wie kommt die Antwort zurück?','جواب چگونه برمی‌گردد؟'),p(l.receive));
    const fields = t([
      ['Port 443','Welcher Dienst?','Der HTTPS-Dienst des Schulservers.'],
      ['IP 203.0.113.8','Wohin geht das Paket?','Zum Schulserver im anderen Netz.'],
      ['Ziel-MAC','Wer nimmt den ersten Rahmen an?','Die lokale Schnittstelle des Routers.']
    ],[
      ['Port 443','کدام سرویس؟','سرویس وب امن روی سرور مکتب.'],
      ['IP 203.0.113.8','مقصد بسته کجاست؟','سرور مکتب در شبکهٔ دیگر.'],
      ['MAC','گیرندهٔ اولین قاب کیست؟','رابط روتر در شبکهٔ محلی تو.']
    ]);
    const recap = '<dl class="osi-address">'+fields.map(([id,q,a])=>'<div><dt><bdi dir="ltr">'+id+'</bdi></dt><dd><strong>'+q+'</strong> '+a+'</dd></div>').join('')+'</dl>';
    part(t('Port, IP und MAC unterscheiden','فرق پورت، IP و MAC'),recap);
    if (key === keys[1]) part(t('Wie wird daraus ein Frame?','چگونه یک قاب ساخته می‌شود؟'),
      p(t('Das schrittweise Verpacken heißt Kapselung. TCP fügt unter anderem die Ports hinzu. So entsteht ein Segment. IP ergänzt die IP-Adressen. Jetzt haben wir ein Paket. Ethernet setzt den Rahmen mit den MAC-Adressen darum.','به این بسته‌بندی مرحله‌به‌مرحله «کپسوله‌سازی» می‌گویند. TCP شمارهٔ پورت‌ها را اضافه می‌کند و یک قطعه یا Segment می‌سازد. با اضافه شدن آدرس‌های IP یک بسته داریم. اترنت دور این بسته یک قاب با آدرس‌های MAC می‌گذارد.'))+
      '<div class="osi-packet" dir="ltr"><b>Ethernet · MAC</b><div><b>IP</b><div><b>TCP · Port</b><div>'+t('Nutzdaten','دادهٔ اصلی')+'</div></div></div></div>');
    part(t('Fehlersuche im Schulnetz','عیب‌یابی در شبکهٔ مکتب'),p(l.mistake));
    return result;
  }
  return {keys,install,blocks};
})();
