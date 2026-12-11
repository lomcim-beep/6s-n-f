import {
  AnlamCarkiItem,
  EkKokItem,
  SozcukTuruItem,
  YazimDedektifiItem,
} from '../types/curriculum';

export const EK_KOK_ITEMS: EkKokItem[] = [
  {
    id: 'ek-1',
    word: 'kitaplıklar',
    root: 'kitap',
    suffixes: ['-lık', '-lar'],
    rootType: 'İsim Kökü',
    structure: 'Türemiş',
    suffixQuestion: '"kitaplıklar" sözcüğünde hangi ekler sırasıyla bulunmaktadır?',
    suffixOptions: [
      'Yapım eki (-lık) + Çekim eki (-lar)',
      'Çekim eki (-lık) + Yapım eki (-lar)',
      'İki tane çekim eki',
      'İki tane yapım eki'
    ],
    correctOptionIndex: 0,
    explanation: '"kitap" isim köküne "-lık" yapım eki gelerek yeni bir eşya adı türetmiş, ardından "-lar" çoğul (çekim) eki gelmiştir.'
  },
  {
    id: 'ek-2',
    word: 'bilgimiz',
    root: 'bil-',
    suffixes: ['-gi', '-miz'],
    rootType: 'Fiil Kökü',
    structure: 'Türemiş',
    suffixQuestion: '"bilgimiz" sözcüğünün kökü ve yapısı hakkında hangisi doğrudur?',
    suffixOptions: [
      'İsim kökü · Basit sözcük',
      'Fiil kökü · Türemiş sözcük',
      'Fiil kökü · Basit sözcük',
      'İsim kökü · Birleşik sözcük'
    ],
    correctOptionIndex: 1,
    explanation: 'Kökü "bil-" (bilmek) fiil köküdür. "-gi" yapım eki fiilden isim türettiği için sözcük türemiştir.'
  },
  {
    id: 'ek-3',
    word: 'evlerimizde',
    root: 'ev',
    suffixes: ['-ler', '-imiz', '-de'],
    rootType: 'İsim Kökü',
    structure: 'Basit',
    suffixQuestion: '"evlerimizde" sözcüğü yapısına göre neden BASİTTİR?',
    suffixOptions: [
      'Üç ek aldığı için türemiştir, basit değildir.',
      'Aldığı eklerin tamamı çekim eki olduğu ve yapım eki bulunmadığı için basittir.',
      'Kökü fiil olduğu için basittir.',
      'İki sözcükten oluştuğu için basittir.'
    ],
    correctOptionIndex: 1,
    explanation: '"-ler" (çoğul), "-imiz" (iyelik) ve "-de" (bulunma hâli) eklerinin hepsi çekim ekidir; sözcüğün anlamı değişmemiştir.'
  },
  {
    id: 'ek-4',
    word: 'gözlükçü',
    root: 'göz',
    suffixes: ['-lük', '-çü'],
    rootType: 'İsim Kökü',
    structure: 'Türemiş',
    suffixQuestion: '"gözlükçü" sözcüğünde kaç tane yapım eki vardır?',
    suffixOptions: ['Hiç yoktur', '1 tane (-lük)', '2 tane (-lük ve -çü)', '3 tane'],
    correctOptionIndex: 2,
    explanation: 'Göz -> gözlük (nesne) -> gözlükçü (meslek). Her iki ek de yeni anlam ürettiği için 2 yapım eki vardır.'
  },
  {
    id: 'ek-5',
    word: 'yazıcı',
    root: 'yaz-',
    suffixes: ['-ıcı'],
    rootType: 'Fiil Kökü',
    structure: 'Türemiş',
    suffixQuestion: '"yazıcı" sözcüğündeki "-ıcı" ekinin görevi nedir?',
    suffixOptions: [
      'İsimden isim yapım eki',
      'Fiilden isim yapım eki',
      'İsim çekim eki',
      'Fiilden fiil yapım eki'
    ],
    correctOptionIndex: 1,
    explanation: '"yaz-" fiil köküne gelen "-ıcı" eki sözcüğü isme (yazıcı makine/kişi) dönüştürmüştür: Fiilden isim yapım ekidir.'
  },
  {
    id: 'ek-6',
    word: 'hanımeli',
    root: 'hanım + el',
    suffixes: ['-i'],
    rootType: 'İsim Kökü',
    structure: 'Birleşik',
    suffixQuestion: '"hanımeli" sözcüğünün yapısı aşağıdakilerden hangisidir?',
    suffixOptions: ['Basit', 'Türemiş', 'Birleşik', 'Kök hâlinde'],
    correctOptionIndex: 2,
    explanation: '"hanım" ve "el" sözcüklerinin birleşip bir çiçek adını karşılamasıyla oluşmuş birleşik sözcüktür.'
  },
  {
    id: 'ek-7',
    word: 'sevgisiz',
    root: 'sev-',
    suffixes: ['-gi', '-siz'],
    rootType: 'Fiil Kökü',
    structure: 'Türemiş',
    suffixQuestion: '"sevgisiz" sözcüğünün kökü aşağıdakilerden hangisidir?',
    suffixOptions: ['sevgi', 'sev-', 'sevgis', 'ezgi'],
    correctOptionIndex: 1,
    explanation: 'Sözcüğün anlamlı en küçük parçası "sev-" (sevmek) fiil köküdür.'
  },
  {
    id: 'ek-8',
    word: 'defterleri',
    root: 'defter',
    suffixes: ['-ler', '-i'],
    rootType: 'İsim Kökü',
    structure: 'Basit',
    suffixQuestion: '"defterleri" sözcüğünün yapısı nedir?',
    suffixOptions: ['Basit', 'Türemiş', 'Birleşik', 'Ek almamış'],
    correctOptionIndex: 0,
    explanation: '"-ler" çoğul eki ve "-i" belirtme/iyelik eki çekim ekidir. Yapım eki almadığı için basittir.'
  },
  {
    id: 'ek-9',
    word: 'tuzluk',
    root: 'tuz',
    suffixes: ['-luk'],
    rootType: 'İsim Kökü',
    structure: 'Türemiş',
    suffixQuestion: '"tuzluk" sözcüğündeki "-luk" ekinin türü nedir?',
    suffixOptions: [
      'İsimden isim yapım eki',
      'Fiilden isim yapım eki',
      'Çoğul çekim eki',
      'Durum eki'
    ],
    correctOptionIndex: 0,
    explanation: '"tuz" isim köküne gelerek yeni bir isim ("tuz konulan kap") türetmiştir.'
  },
  {
    id: 'ek-10',
    word: 'bilgisayar',
    root: 'bilgi + sayar',
    suffixes: [],
    rootType: 'İsim Kökü',
    structure: 'Birleşik',
    suffixQuestion: '"bilgisayar" sözcüğünün yapısı nedir?',
    suffixOptions: ['Basit', 'Türemiş', 'Birleşik', 'Sadece çekim ekli'],
    correctOptionIndex: 2,
    explanation: '"bilgi" ve "sayar" sözcüklerinin kaynaşmasıyla oluşmuş birleşik bir sözcüktür.'
  }
];

export const SOZCUK_TURU_ITEMS: SozcukTuruItem[] = [
  {
    id: 'st-1',
    before: 'Bahçedeki ',
    target: 'kırmızı',
    after: ' güller sabah rüzgârıyla sallanıyordu.',
    category: 'Sıfat (Ön Ad)',
    explanation: '"Kırmızı" sözcüğü "güller" isminin önüne gelerek onun rengini nitelemiştir (Niteleme sıfatı).'
  },
  {
    id: 'st-2',
    before: 'Yarışma için ',
    target: 'herkes',
    after: ' büyük bir heyecanla hazırlık yaptı.',
    category: 'Zamir (Adıl)',
    explanation: '"Herkes" sözcüğü insanların yerini belgisiz olarak tuttuğu için belgisiz zamirdir.'
  },
  {
    id: 'st-3',
    before: 'Öğretmenimizin anlattığı ',
    target: 'masal',
    after: ' tüm sınıfın ilgisini çekti.',
    category: 'İsim (Ad)',
    explanation: '"Masal" bir yazı türünün adıdır; varlık ve kavram adı olduğu için isimdir.'
  },
  {
    id: 'st-4',
    before: 'Bu kitabı arkadaşım ',
    target: 'için',
    after: ' kütüphaneden ödünç aldım.',
    category: 'Edat / Bağlaç',
    explanation: '"İçin" tek başına anlamı olmayan, cümleye amaç/özgüleme ilgisi katan bir edattır (ilgeç).'
  },
  {
    id: 'st-5',
    before: '',
    target: 'Birkaç',
    after: ' öğrenci teneffüste kütüphanede kaldı.',
    category: 'Sıfat (Ön Ad)',
    explanation: '"Birkaç" sözcüğü "öğrenci" isminin önüne gelip onu sayıca belirsiz belirttiği için belgisiz sıfattır.'
  },
  {
    id: 'st-6',
    before: 'Masadaki kalemlerden ',
    target: 'hangisi',
    after: ' senin defterine ait?',
    category: 'Zamir (Adıl)',
    explanation: '"Hangisi" ismin yerini soru yoluyla tuttuğu ve çekim eki aldığı için soru zamiridir.'
  },
  {
    id: 'st-7',
    before: 'Çalışmayı seviyor ',
    target: 'ama',
    after: ' zamanını bazen iyi planlayamıyor.',
    category: 'Edat / Bağlaç',
    explanation: '"Ama" iki cümleyi karşıtlık anlamıyla birbirine bağlayan bir bağlaçtır.'
  },
  {
    id: 'st-8',
    before: 'Büyüklerimiz bize her zaman ',
    target: 'dürüstlük',
    after: ' öğütlerdi.',
    category: 'İsim (Ad)',
    explanation: '"Dürüstlük" bir erdem/kavram adıdır (soyut isim).'
  },
  {
    id: 'st-9',
    before: 'Karşıdan gelen ',
    target: 'şu',
    after: ' otobüs bizim durağımızda duracak.',
    category: 'Sıfat (Ön Ad)',
    explanation: '"Şu" sözcüğü "otobüs" isminin önüne gelip onu işaret ettiği için işaret sıfatıdır.'
  },
  {
    id: 'st-10',
    before: 'Okuduğum kitap bitince ',
    target: 'bunu',
    after: ' sana da vereceğim.',
    category: 'Zamir (Adıl)',
    explanation: '"Bunu" sözcüğü "kitap" isminin yerine kullanıldığı için işaret zamiridir.'
  },
  {
    id: 'st-11',
    before: 'Pamuk ',
    target: 'gibi',
    after: ' yumuşacık bulutlar gökyüzünü kaplamıştı.',
    category: 'Edat / Bağlaç',
    explanation: '"Gibi" cümleye benzetme ilgisi katan bir edattır (ilgeç).'
  },
  {
    id: 'st-12',
    before: 'Gökyüzünde süzülen ',
    target: 'sürü',
    after: ' güneye doğru uçuyordu.',
    category: 'İsim (Ad)',
    explanation: '"Sürü" çoğul eki almadan birden çok varlığı ifade eden bir topluluk ismidir.'
  }
];

export const YAZIM_DEDEKTIFI_ITEMS: YazimDedektifiItem[] = [
  {
    id: 'yd-1',
    ruleTag: '"de / da" Bağlacı',
    hasError: true,
    tokens: [
      { text: 'Yarınki' },
      { text: 'etkinliğe' },
      { text: 'kardeşimde', isError: true, correction: 'kardeşim de' },
      { text: 'katılmak' },
      { text: 'istiyor.' }
    ],
    explanation: '"kardeşim de" ifadesindeki "de" dahi/bile anlamı taşıyan bağlaçtır, ayrı yazılmalıdır.'
  },
  {
    id: 'yd-2',
    ruleTag: 'Soru Eki "mi"',
    hasError: true,
    tokens: [
      { text: 'Ödevini' },
      { text: 'zamanında' },
      { text: 'bitirdinmi?', isError: true, correction: 'bitirdin mi?' },
    ],
    explanation: 'Soru eki "mi" kendisinden önceki sözcükten her zaman ayrı yazılır: "bitirdin mi?"'
  },
  {
    id: 'yd-3',
    ruleTag: 'Kurum Adları ve Kesme İşareti',
    hasError: true,
    tokens: [
      { text: 'Atatürk' },
      { text: 'Ortaokulu’nda', isError: true, correction: 'Ortaokulunda' },
      { text: 'şiir' },
      { text: 'dinletisi' },
      { text: 'yapıldı.' }
    ],
    explanation: 'Kurum, kuruluş ve okul adlarına gelen ekler kesme işaretiyle ayrılmaz: "Atatürk Ortaokulunda".'
  },
  {
    id: 'yd-4',
    ruleTag: 'Belirli Tarih Yazımı',
    hasError: false,
    tokens: [
      { text: '29' },
      { text: 'Ekim' },
      { text: '1923’te' },
      { text: 'Cumhuriyet' },
      { text: 'ilan' },
      { text: 'edildi.' }
    ],
    explanation: 'Cümle tamamen doğru! Belirli tarih olduğu için "Ekim" büyük yazılmış ve tarih eki kesme işaretiyle ayrılmıştır.'
  },
  {
    id: 'yd-5',
    ruleTag: 'Sıfat Yapan "-ki"',
    hasError: true,
    tokens: [
      { text: 'Masada' },
      { text: 'ki', isError: true, correction: 'Masadaki' },
      { text: 'defteri' },
      { text: 'çantana' },
      { text: 'koy.' }
    ],
    explanation: '"Masadaki defter" ismini belirttiği için "-ki" sıfat yapan ektir ve bitişik yazılır: "Masadaki".'
  },
  {
    id: 'yd-6',
    ruleTag: 'Ünsüz Benzeşmesi',
    hasError: true,
    tokens: [
      { text: 'Çocuklar' },
      { text: 'sınıfda', isError: true, correction: 'sınıfta' },
      { text: 'sessizce' },
      { text: 'kitap' },
      { text: 'okudu.' }
    ],
    explanation: '"sınıf" sert ünsüzle (f) bittiği için "-da" eki benzeşerek "-ta" olur: "sınıfta".'
  },
  {
    id: 'yd-7',
    ruleTag: 'Bağlaç "ki"nin Yazımı',
    hasError: false,
    tokens: [
      { text: 'Öyle' },
      { text: 'dikkatli' },
      { text: 'dinledi' },
      { text: 'ki' },
      { text: 'bütün' },
      { text: 'soruları' },
      { text: 'bildi.' }
    ],
    explanation: 'Yazım tamamen doğru! Fiilden sonra gelen bağlaç "ki" ayrı yazılmıştır.'
  },
  {
    id: 'yd-8',
    ruleTag: 'Özel Ad + Tür Adı',
    hasError: true,
    tokens: [
      { text: 'Kahvaltıda' },
      { text: 'Van' },
      { text: 'Peyniri', isError: true, correction: 'peyniri' },
      { text: 've' },
      { text: 'zeytin' },
      { text: 'yedik.' }
    ],
    explanation: 'Özel ada dâhil olmayan tür adları küçük harfle başlar: "Van peyniri", "Antep fıstığı" gibi.'
  },
  {
    id: 'yd-9',
    ruleTag: 'Birleşik Sözcükler',
    hasError: true,
    tokens: [
      { text: 'Bana' },
      { text: 'yardım' },
      { text: 'ettiği' },
      { text: 'için' },
      { text: 'teşekkür' },
      { text: 'ederim,' },
      { text: 'hiç bir', isError: true, correction: 'hiçbir' },
      { text: 'sorun' },
      { text: 'kalmadı.' }
    ],
    explanation: '"hiçbir", "birkaç", "biraz", "birçok" gibi belgisiz sözcükler bitişik yazılır.'
  }
];

export const ANLAM_CARKI_ITEMS: AnlamCarkiItem[] = [
  {
    id: 'ac-1',
    category: 'Söz Sanatları',
    quote: 'Ay, gecenin siyah kadifesine gümüş bir tepsi gibi asılmıştı.',
    question: 'Bu cümlede başvurulan temel söz sanatı hangisidir?',
    options: ['Benzetme (Teşbih)', 'Abartma (Mübalağa)', 'Konuşturma (İntak)', 'Tezat'],
    correctIndex: 0,
    explanation: 'Ay, gümüş bir tepsiye; gece ise siyah kadifeye benzetilmiştir.'
  },
  {
    id: 'ac-2',
    category: 'Söz Sanatları',
    quote: 'Koca bir gölü tek dikişte içse yine de susuzluğu geçmezdi.',
    question: 'Bu ifadede hangi söz sanatı vardır?',
    options: ['Kişileştirme', 'Abartma (Mübalağa)', 'Konuşturma', 'Benzetme'],
    correctIndex: 1,
    explanation: 'Bir gölü tek dikişte içmek gerçeğin sınırlarını aşan bir abartmadır.'
  },
  {
    id: 'ac-3',
    category: 'Söz Sanatları',
    quote: 'Kelebek çiçeğe dönüp "Ne güzel kokuyorsun!" dedi.',
    question: 'Bu cümlede hangi iki söz sanatı bir aradadır?',
    options: [
      'Abartma ve Tezat',
      'Kişileştirme ve Konuşturma',
      'Benzetme ve Abartma',
      'Yalnızca Benzetme'
    ],
    correctIndex: 1,
    explanation: 'Kelebek insan gibi konuşturulduğu için hem konuşturma (intak) hem kişileştirme (teşhis) vardır.'
  },
  {
    id: 'ac-4',
    category: 'Sözcükte Anlam',
    quote: 'Yeni eve taşınınca eski arkadaşlarına sıcak bir mektup yazdı.',
    question: 'Cümledeki "sıcak" sözcüğü hangi anlamda kullanılmıştır?',
    options: ['Gerçek Anlam', 'Terim Anlam', 'Mecaz Anlam', 'Eş Sesli Anlam'],
    correctIndex: 2,
    explanation: 'Mektubun fiziksel sıcaklığı değil, samimi ve içten olması kastedildiği için mecaz anlamdır.'
  },
  {
    id: 'ac-5',
    category: 'Sözcükte Anlam',
    quote: 'Şair, dördüncü dizede zengin kafiye kullanmayı tercih etmiş.',
    question: 'Bu cümlede geçen "dize" ve "kafiye" sözcüklerinin anlam özelliği nedir?',
    options: ['Mecaz anlamlıdır', 'Edebiyat terimidir', 'Somutlaştırma yapılmıştır', 'Eş seslidir'],
    correctIndex: 1,
    explanation: '"Dize" ve "kafiye" edebiyat/şiir alanına özgü terim anlamlı sözcüklerdir.'
  },
  {
    id: 'ac-6',
    category: 'Deyim ve Atasözü',
    quote: 'Haberi alır almaz etekleri tutuştu, hemen yola çıktı.',
    question: '"Etekleri tutuşmak" deyiminin anlamı aşağıdakilerden hangisidir?',
    options: [
      'Çok mutlu olmak',
      'Çok telaşlanmak, acele etmek',
      'Çok öfkelenmek',
      'Şaşkınlıktan konuşamamak'
    ],
    correctIndex: 1,
    explanation: '"Etekleri tutuşmak" büyük bir telaş ve heyecan içine düşmek anlamındadır (Sevinmek anlamındaki "etekleri zil çalmak" ile karıştırılmamalıdır).'
  },
  {
    id: 'ac-7',
    category: 'Deyim ve Atasözü',
    quote: 'Bir elin nesi var, iki elin sesi var.',
    question: 'Bu atasözünün vurguladığı temel değer nedir?',
    options: [
      'Tutumlu olmak',
      'Sabırlı beklemek',
      'İş birliği ve dayanışma',
      'Dürüstlük'
    ],
    correctIndex: 2,
    explanation: 'Birlikte çalışmanın ve yardımlaşmanın gücü vurgulanmaktadır.'
  },
  {
    id: 'ac-8',
    category: 'Cümlede Anlam',
    quote: 'Kardeşimi mutlu etmek için ona kendi yaptığım resmi hediye ettim.',
    question: 'Bu cümledeki anlam ilişkisi nedir?',
    options: ['Neden–Sonuç', 'Amaç–Sonuç', 'Koşul–Sonuç', 'Karşılaştırma'],
    correctIndex: 1,
    explanation: 'Resmi hediye etmesindeki hedef (amaç) kardeşini mutlu etmektir.'
  },
  {
    id: 'ac-9',
    category: 'Cümlede Anlam',
    quote: 'Düzenli uyursan derslerde dikkatini daha kolay toplarsın.',
    question: 'Bu cümlede hangi anlam ilişkisi bulunmaktadır?',
    options: ['Koşul–Sonuç', 'Neden–Sonuç', 'Öznel Yargı', 'Benzetme'],
    correctIndex: 0,
    explanation: 'Dikkati toplamanın şartı (koşulu) düzenli uyumaktır ("-san" şart eki).'
  },
  {
    id: 'ac-10',
    category: 'Söz Sanatları',
    quote: 'Ağlarım hatıra geldikçe gülüştüklerimiz.',
    question: 'Dizede "ağlamak" ve "gülüşmek" sözcüklerinin bir arada kullanılması hangi sanattır?',
    options: ['Tezat (Karşıtlık)', 'Benzetme', 'Konuşturma', 'Abartma'],
    correctIndex: 0,
    explanation: 'Birbirine zıt iki durum (ağlamak ve gülmek) bir dizede bir arada kullanılarak tezat sanatı yapılmıştır.'
  }
];
