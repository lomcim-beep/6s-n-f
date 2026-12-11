import { ThemeUnit } from '../types/curriculum';

export const CURRICULUM_THEMES: ThemeUnit[] = [
  {
    id: 'tema-1',
    orderNumber: '01',
    title: 'Okuma Kültürü ve Sözcükte Anlam',
    subtitle: 'Sözcüklerin Anlam Dünyası, Deyimler ve Atasözleri',
    grammarFocus: 'Gerçek / Mecaz / Terim Anlam · Eş / Zıt / Eş Sesli Sözcükler · Deyimler',
    outcomes: [
      'Bağlamdan yararlanarak bilmediği kelime ve kelime gruplarının anlamını tahmin eder.',
      'Kelimelerin gerçek, mecaz ve terim anlamlarını ayırt eder.',
      'Eş anlamlı, zıt anlamlı ve eş sesli sözcükleri metin içinde işlevine uygun kullanır.',
      'Deyim ve atasözlerinin metne katkısını değerlendirir.'
    ],
    topics: [
      {
        id: 't1-k1',
        title: 'Gerçek, Mecaz ve Terim Anlam',
        summary:
          'Bir sözcük cümledeki kullanımına göre ilk akla gelen (gerçek), tamamen uzaklaşmış (mecaz) ya da bir bilim/sanat/spor dalına özgü (terim) anlam kazanabilir.',
        keyPoints: [
          'Gerçek Anlam: Sözcüğün akla gelen ilk, sözlükteki temel anlamıdır.',
          'Mecaz Anlam: Sözcüğün gerçek anlamından tamamen uzaklaşarak kazandığı yeni anlamdır.',
          'Terim Anlam: Bilim, sanat, spor veya meslek dalıyla ilgili özel kavramları karşılar.'
        ],
        examples: [
          {
            sentence: 'Kış gelince pencereden soğuk bir rüzgâr girdi.',
            highlight: 'soğuk',
            explanation: 'Gerçek anlam: Isısı düşük olan, üşüten hava.'
          },
          {
            sentence: 'Misafirlere karşı oldukça soğuk davrandı.',
            highlight: 'soğuk',
            explanation: 'Mecaz anlam: İlgisiz, samimiyetsiz, mesafeli davranmak.'
          },
          {
            sentence: 'Hakem, ceza sahası dışından serbest vuruş verdi.',
            highlight: 'serbest vuruş',
            explanation: 'Terim anlam: Futbol sporuna özgü teknik kavram.'
          }
        ],
        teacherNote:
          'Tahtada aynı sözcüğü ("perde", "kök", "sıcak", "ağır") üç farklı cümlede yazdırıp öğrencilerden anlam türünü tahmin etmelerini isteyin.'
      },
      {
        id: 't1-k2',
        title: 'Eş Anlamlı, Zıt Anlamlı ve Eş Sesli Sözcükler',
        summary:
          'Sözcükler arası anlam ilişkileri anlatımı zenginleştirir. Eş sesli sözcüklerde yazılış ve okunuş aynıyken anlamlar tamamen farklıdır.',
        keyPoints: [
          'Eş Anlamlı (Anlamdaş): Yazılışları farklı, anlamları aynı sözcüklerdir (vatan–yurt, hikâye–öykü, yanıt–cevap).',
          'Zıt (Karşıt) Anlamlı: Anlamca birbirinin tersi olan sözcüklerdir (siyah–beyaz, ileri–geri). Not: Bir sözcüğün olumsuzu zıttı değildir (gel–gelme zıt değildir!).',
          'Eş Sesli (Sesteş): Yazılışları ve okunuşları aynı, anlamları farklı sözcüklerdir (yüz, gül, kaz, çay, bin).'
        ],
        examples: [
          {
            sentence: 'Yaşlı adamın anlattığı öykü hepimizi duygulandırdı.',
            highlight: 'yaşlı / öykü',
            explanation: 'Yaşlı (ihtiyar) ve öykü (hikâye) eş anlamlı sözcüklerdir.'
          },
          {
            sentence: 'Yazın köydeki dere kenarında yüzmeye giderdik.',
            highlight: 'yaz / yüz',
            explanation: 'Yaz (mevsim / yazmak) ve yüz (sayı / çehre / yüzmek) sesteş köklerdir.'
          }
        ],
        teacherNote:
          'Özellikle "Düzeltme işareti (^) olan sözcükler sesteş değildir" uyarısını hatırlatın: "kar" ile "kâr", "hala" ile "hâlâ" sesteş sayılmaz.'
      },
      {
        id: 't1-k3',
        title: 'Deyimler ve Atasözleri',
        summary:
          'Deyimler bir durumu etkileyici anlatmak için kullanılan kalıplaşmış söz gruplarıdır; atasözleri ise atalarımızın deneyimlerinden süzülen öğüt ve yargı cümleleridir.',
        keyPoints: [
          'Deyimler genellikle mastar hâlinde bulunur ve öğüt vermez, durumu betimler (etekleri zil çalmak, kulak kesilmek).',
          'Atasözleri cümle niteliğindedir, yol gösterir ve genel geçer bir yargı bildirir (Damlaya damlaya göl olur).',
          'Her ikisi de kalıplaşmıştır; sözcükleri eş anlamlılarıyla bile değiştirilemez.'
        ],
        examples: [
          {
            sentence: 'Sınavdan yüksek puan alınca etekleri zil çaldı.',
            highlight: 'etekleri zil çaldı',
            explanation: 'Deyim: Çok sevinmek anlamında kullanılmıştır.'
          },
          {
            sentence: 'Bugünün işini yarına bırakma demişler.',
            highlight: 'Bugünün işini yarına bırakma',
            explanation: 'Atasözü: Planlı ve zamanında çalışmayı öğütleyen kalıplaşmış cümle.'
          }
        ],
        teacherNote:
          'Öğrencilerden bir deyimin sözcüklerini değiştirerek (ör. "göze girmek" yerine "göze dalmak") anlatımın nasıl bozulduğunu tahtada göstermelerini isteyin.'
      }
    ],
    reading: {
      title: 'Kütüphanedeki Sessiz Yolculuk',
      author: 'Sınıf Okuma Metni',
      genre: 'Hikâye Edici Metin',
      paragraphs: [
        'Eylül rüzgârının okul bahçesindeki çınar yapraklarını savurduğu bir öğleden sonra, Kerem ilk kez ilçe kütüphanesinin ağır meşe kapısını araladı. İçeri girdiğinde zamanın adeta yavaşladığını hissetti. Raflar boyunca uzanan yüzlerce kitabın sırtı, keşfedilmeyi bekleyen sessiz bir şehir gibiydi.',
        'Görevli öğretmen, Kerem’e elindeki okuma listesini uzatarak "Her kitap yeni bir pencere açar ama önce sabırla dinlemeyi bilmelisin." dedi. Kerem pencere kenarındaki masaya oturdu, çantasından defterini çıkardı ve bilmediği sözcüklerin altını çizmek için kalemini hazırladı.',
        'İlk sayfalarda gözüne çarpan "mütevazı" ve "ufuk" gibi sözcüklerin anlamını metnin gidişatından tahmin etmeye çalıştı. Aradan bir saat geçtiğinde artık kendi sınıfından değil, bambaşka coğrafyalardan sesler duyuyor gibiydi.'
      ],
      vocabulary: [
        {
          word: 'mütevazı',
          meaning: 'Alçak gönüllü, gösterişten uzak olan.',
          example: 'Ünlü yazar oldukça mütevazı bir yaşam sürüyordu.'
        },
        {
          word: 'ufuk',
          meaning: 'Düz arazide veya açık denizde gökle yerin birleşir gibi göründüğü yer; anlayış, kavrayış sınırı.',
          example: 'Okuduğu kitaplar çocuğun düşünce ufkunu genişletti.'
        },
        {
          word: 'keşfetmek',
          meaning: 'Var olduğu bilinmeyen bir şeyi ortaya çıkarmak, bulmak.',
          example: 'Kütüphanede yeni yazarlar keşfetmek çok heyecan vericiydi.'
        }
      ],
      questions: [
        {
          id: 'q1',
          question: 'Metindeki "Her kitap yeni bir pencere açar" sözüyle anlatılmak istenen nedir?',
          answer: 'Kitapların insana yeni dünyalar, farklı bakış açıları ve yeni bilgiler kazandırdığı mecazlı bir anlatımla vurgulanmıştır.',
          explanation: '"Pencere açmak" burada gerçek anlamında değil, yeni düşüncelere kapı aralamak anlamında mecaz olarak kullanılmıştır.'
        },
        {
          id: 'q2',
          question: 'Kerem, kütüphanedeki kitap raflarını neye benzetmektedir?',
          answer: 'Keşfedilmeyi bekleyen sessiz bir şehre benzetmektedir.',
          explanation: 'İlk paragrafın son cümlesinde "sessiz bir şehir gibiydi" ifadesiyle benzetme yapılmıştır.'
        },
        {
          id: 'q3',
          question: 'Metinde geçen "ağır meşe kapı" tamlamasındaki "ağır" sözcüğü hangi anlamda kullanılmıştır?',
          answer: 'Gerçek anlamda kullanılmıştır.',
          explanation: 'Kapının fiziksel kütlesini, ağırlığını ifade ettiği için temel/gerçek anlamdır.'
        }
      ]
    },
    quickCheck: [
      {
        id: 'qc1-1',
        prompt: 'Aşağıdaki cümlelerin hangisinde "kırmak" sözcüğü mecaz anlamıyla kullanılmıştır?',
        options: [
          'Rüzgâr bahçedeki kuru dalları kırdı.',
          'Söylediği sert sözlerle arkadaşının kalbini kırdı.',
          'Elindeki bardağı düşürüp kırdı.',
          'Odunları sobaya atmak için ikiye kırdı.'
        ],
        correctIndex: 1,
        explanation: '"Kalbini kırmak" fiziksel bir kırılma değil, üzmek anlamında mecazdır.'
      },
      {
        id: 'qc1-2',
        prompt: '"Üçgenin iç açıları toplamı 180 derecedir." cümlesindeki terim anlamlı sözcükler hangileridir?',
        options: [
          'toplamı / derecedir',
          'üçgenin / açıları',
          'üçgenin / toplamı',
          'iç / 180'
        ],
        correctIndex: 1,
        explanation: '"Üçgen" ve "açı" geometri (matematik) bilimine ait terimlerdir.'
      },
      {
        id: 'qc1-3',
        prompt: 'Hangi sözcük çifti birbirinin ZIT anlamlısı DEĞİLDİR?',
        options: [
          'Cömert – Cimri',
          'Çalışkan – Tembel',
          'Sevinmek – Sevinmemek',
          'Üretmek – Tüketmek'
        ],
        correctIndex: 2,
        explanation: 'Bir sözcüğün olumsuzu (-me/-ma eki almış hâli) o sözcüğün zıttı değildir. "Sevinmek" sözcüğünün zıttı "üzülmek"tir.'
      }
    ]
  },
  {
    id: 'tema-2',
    orderNumber: '02',
    title: 'Millî Kültürümüz ve Sözcükte Yapı',
    subtitle: 'Kökler, Yapım Ekleri, Çekim Ekleri ve Sözcüğün Yapısı',
    grammarFocus: 'İsim ve Fiil Kökü · Yapım ve Çekim Ekleri · Basit, Türemiş, Birleşik Sözcük',
    outcomes: [
      'Sözcüklerin isim kökü mü fiil kökü mü olduğunu ayırt eder.',
      'Yapım eklerinin sözcüğün anlamını değiştirdiğini, çekim eklerinin değiştirmediğini kavrar.',
      'Yapısına göre basit, türemiş ve birleşik sözcükleri sınıflandırır.'
    ],
    topics: [
      {
        id: 't2-k1',
        title: 'Kök ve Kök Türleri (İsim Kökü – Fiil Kökü)',
        summary:
          'Kök, bir sözcüğün anlamlı en küçük parçasıdır. Kök ile oluşan yeni sözcük arasında mutlaka anlam ilgisi bulunmalıdır.',
        keyPoints: [
          'İsim Kökü: Varlık, kavram veya durum adlarıdır; "-mek / -mak" mastar ekini alamaz (kitap, taş, göz, yol).',
          'Fiil Kökü: İş, oluş veya hareket bildirir; "-mek / -mak" ekini alabilir (yaz-, gel-, gör-, oku-).',
          'Ortak Kök (Kökteş): Anlam ilgisi korunarak hem isim hem fiil olabilen köklerdir (boya / boya-, barış / barış-, güreş / güreş-).',
          'Sesteş Kök: Anlam ilgisi olmayan, yazılışları aynı farklı köklerdir (gül çiçek / gül- gülmek).'
        ],
        examples: [
          {
            sentence: 'Simitçi sabah erkenden fırından çıktı.',
            highlight: 'simit + çi',
            explanation: 'Kök "simit"tir (-mek alamaz, isim köküdür). "-çi" ekiyle meslek adı türemiştir.'
          },
          {
            sentence: 'Öğrenciler yeni bilgiyi defterlerine yazdı.',
            highlight: 'bil + gi',
            explanation: 'Kök "bil-" fiil köküdür ("bilmek"). "-gi" yapım ekiyle isme dönüşmüştür.'
          }
        ],
        teacherNote:
          '"Balık" sözcüğünün kökü "bal" değildir! Kök ile sözcük arasında anlam bağı şarttır kuralını tahtada mutlaka vurgulayın.'
      },
      {
        id: 't2-k2',
        title: 'Yapım Ekleri ve Çekim Ekleri',
        summary:
          'Ekler görevlerine göre ikiye ayrılır: Anlamı veya türü değiştiren yapım ekleri ve sözcüğü cümleye bağlayan çekim ekleri.',
        keyPoints: [
          'Yapım Ekleri: Eklendiği sözcükten yeni bir sözcük türetir (-lik, -ci, -li, -siz, -gi, -ım, -laş). Ör: göz -> gözlük -> gözlükçü.',
          'İsim Çekim Ekleri: Çoğul eki (-lar/-ler), Durum/Hâl ekleri (-i, -e, -de, -den), İyelik ekleri (ev-im, ev-in), Tamlama ekleri (-in, -i).',
          'Fiil Çekim Ekleri: Kip/Zaman ekleri (-yor, -di, -ecek, -meli) ve Kişi ekleri (gel-di-m, gel-di-k).'
        ],
        examples: [
          {
            sentence: 'Kalemlikteki mavi kalemleri sıraya dizdik.',
            highlight: 'kalem-lik-te-ki / kalem-ler-i',
            explanation: '"-lik" yapım ekidir (yeni nesne adı yaptı). "-ler" ve "-i" ise anlamı değiştirmeyen çekim ekleridir.'
          }
        ],
        teacherNote:
          'Türkçede kural olarak önce yapım eki, sonra çekim eki gelir (kitap-çı-lar-da). İstisna durumları sınıfa soru olarak yöneltebilirsiniz.'
      },
      {
        id: 't2-k3',
        title: 'Yapısına Göre Sözcükler: Basit, Türemiş, Birleşik',
        summary:
          'Bir sözcüğün yapısı, aldığı yapım ekine veya birden fazla sözcüğün birleşip birleşmemesine göre belirlenir.',
        keyPoints: [
          'Basit Sözcük: Hiç yapım eki almamış sözcüktür. Çekim eki alabilir! (ev, evler, evimizden -> hepsi basittir).',
          'Türemiş Sözcük: En az bir yapım eki almış sözcüktür (ev-li, sev-gi, tuz-suz, yaz-ar).',
          'Birleşik Sözcük: İki veya daha fazla sözcüğün kaynaşarak yeni bir kavramı karşılamasıyla oluşur (hanımeli, bilgisayar, affetmek, Eskişehir).'
        ],
        examples: [
          {
            sentence: 'Bilgisayardaki kitapları dikkatle inceledi.',
            highlight: 'Bilgisayar (Birleşik) · kitapları (Basit)',
            explanation: 'Bilgi+sayar iki sözcükten oluştuğu için birleşik; kitap-lar-ı yalnızca çekim eki aldığı için basittir.'
          }
        ],
        teacherNote:
          'En sık yapılan hata: Öğrenciler çok ek alan sözcüğü "türemiş" sanır. "Kitaplarımızdakilerden" sözcüğünde yapım eki yoksa yapısının BASİT olduğunu gösterin.'
      }
    ],
    reading: {
      title: 'Çini Ustası ve Sabır Taşı',
      author: 'Sınıf Okuma Metni',
      genre: 'Kültür Yazısı',
      paragraphs: [
        'İznik sokaklarında yürürken küçük bir atölyenin penceresinden içeri süzülen turkuaz ışıltı dikkatinizi çeker. İçerideki çini ustası, fırçasını eline almadan önce toprağın hikâyesini dinler. Çünkü Anadolu’da çinicilik yalnızca bir süsleme sanatı değil, kuşaktan kuşağa aktarılan köklü bir mirastır.',
        'Usta, kâsenin üzerine lale ve karanfil motiflerini işlerken her çizginin bir anlam taşıdığını söyler. Lale sabrı, karanfil ise neşeyi simgeler. Fırından çıkan her parça, ustanın emeğini ve yüzyıllardır yaşayan el sanatlarımızın zarafetini günümüze taşır.'
      ],
      vocabulary: [
        {
          word: 'atölye',
          meaning: 'Zanaatçıların veya sanatçıların çalıştığı işlik, iş yeri.',
          example: 'Çini atölyesinde rengârenk tabaklar sergileniyordu.'
        },
        {
          word: 'miras',
          meaning: 'Bir neslin kendinden sonraki nesle bıraktığı kültürel veya maddi değerler.',
          example: 'Nasreddin Hoca fıkraları ortak kültür mirasımızdır.'
        }
      ],
      questions: [
        {
          id: 'q2-1',
          question: 'Metindeki "çini-ci-lik" sözcüğünün kökü ve aldığı ekler nelerdir?',
          answer: 'Kök: çini (isim kökü). "-ci" ve "-lik" ekleri yapım ekidir; sözcük yapıca türemiştir.',
          explanation: 'Her iki ek de yeni bir anlam (meslek ve sanat alanı adı) oluşturmuştur.'
        },
        {
          id: 'q2-2',
          question: 'Metinde geçen "kuşaktan kuşağa" sözündeki "-tan" ve "-a" ekleri hangi tür eklerdir?',
          answer: 'İsim çekim ekleridir (ayrılma ve yönelme hâl ekleri).',
          explanation: 'Sözcüğün anlamını değiştirmemiş, cümle içinde bağ kurmasını sağlamıştır.'
        }
      ]
    },
    quickCheck: [
      {
        id: 'qc2-1',
        prompt: 'Aşağıdaki sözcüklerden hangisi yapısına göre BASİTTİR?',
        options: ['Gözlükçü', 'Defterlerimizden', 'Bilgili', 'Vatandaş'],
        correctIndex: 1,
        explanation: '"Defter-ler-imiz-den" sözcüğünde sadece çoğul, iyelik ve ayrılma hâl ekleri (çekim ekleri) vardır; yapım eki yoktur.'
      },
      {
        id: 'qc2-2',
        prompt: 'Hangi sözcüğün kökü FİİL KÖKÜdür?',
        options: ['Taşlık', 'Sözlük', 'Görgü', 'Tuzluk'],
        correctIndex: 2,
        explanation: '"Görgü" sözcüğünün kökü "gör-" (görmek) fiil köküdür. Diğerlerinin kökleri taş, söz ve tuz (isim) kökleridir.'
      },
      {
        id: 'qc2-3',
        prompt: '"Yeryüzü" sözcüğü yapısına göre nasıl bir sözcüktür?',
        options: ['Basit', 'Türemiş', 'Birleşik', 'Kök hâlinde'],
        correctIndex: 2,
        explanation: '"Yer" ve "yüz" sözcüklerinin birleşmesiyle oluşmuş birleşik bir sözcüktür.'
      }
    ]
  },
  {
    id: 'tema-3',
    orderNumber: '03',
    title: 'Doğa ve Evren · İsimler ve İsim Tamlamaları',
    subtitle: 'İsim Türleri, Hâl Ekleri ve İsim Tamlamaları',
    grammarFocus: 'Özel / Cins · Tekil / Çoğul / Topluluk · Somut / Soyut · İsim Tamlamaları',
    outcomes: [
      'İsimleri varlıklara verilişlerine, sayılarına ve oluşlarına göre sınıflandırır.',
      'Belirtili, belirtisiz ve zincirleme isim tamlamalarını ayırt eder.',
      'Tamlayan ve tamlanan eklerinin görevlerini metin üzerinde gösterir.'
    ],
    topics: [
      {
        id: 't3-k1',
        title: 'İsimlerin (Adların) Sınıflandırılması',
        summary:
          'Varlıkları, kavramları ve duyguları karşılayan sözcüklere isim (ad) denir. İsimler üç farklı açıdan incelenir.',
        keyPoints: [
          'Verilişine Göre: Özel İsim (Ankara, Karabaş, Türkçe, Van Gölü) ve Cins/Tür İsim (şehir, köpek, dil, göl).',
          'Sayılarına Göre: Tekil (ağaç), Çoğul (ağaçlar), Topluluk İsmi (orman, ordu, sürü, deste, millet — çoğul eki almadan çokluk bildirir).',
          'Oluşlarına Göre: Somut İsim (beş duyuyla algılanan: rüzgâr, ses, ışık, toprak) ve Soyut İsim (duyularla algılanamayan: sevgi, umut, korku, cesaret).'
        ],
        examples: [
          {
            sentence: 'Toros Dağları’ndan esen serin rüzgâr bize huzur verdi.',
            highlight: 'Toros Dağları (Özel) · rüzgâr (Somut) · huzur (Soyut)',
            explanation: 'Rüzgâr dokunma duyusuyla hissedildiği için somuttur; huzur ise soyut isimdir.'
          },
          {
            sentence: 'Sınıfımız gezi için ormanlık alana doğru yola çıktı.',
            highlight: 'Sınıfımız (Topluluk)',
            explanation: '"Sınıf" burada içindeki öğrencileri kastettiği için topluluk adıdır.'
          }
        ],
        teacherNote:
          '"Rüzgâr" ve "ses" sözcükleri görünmez ama dokunma/işitme duyusuyla algılandığı için SOMUTTUR. Öğrencilerin sık yanıldığı bir noktadır.'
      },
      {
        id: 't3-k2',
        title: 'İsim Tamlamaları (Belirtili, Belirtisiz, Zincirleme)',
        summary:
          'En az iki ismin anlamca birbirini tamamlayarak oluşturduğu söz grubuna isim tamlaması denir. İlk sözcük tamlayan, ikinci sözcük tamlanandır.',
        keyPoints: [
          'Belirtili İsim Tamlaması: Hem tamlayan (-ın/-in/-un/-ün) hem tamlanan (-ı/-i/-u/-ü) ek alır. (ağacın yaprağı, denizin mavisi).',
          'Belirtisiz İsim Tamlaması: Tamlayan ek almaz, sadece tamlanan ek alır. (okul bahçesi, Türkçe kitabı, çam ağacı).',
          'Zincirleme İsim Tamlaması: En az üç ismin iç içe geçerek oluşturduğu tamlamadır. (okul bahçesinin kapısı, sınıf başkanının defteri).'
        ],
        examples: [
          {
            sentence: 'Güneşin ışıkları orman yolunun kenarını aydınlattı.',
            highlight: 'Güneşin ışıkları (Belirtili) · orman yolunun kenarı (Zincirleme)',
            explanation: '"Orman + yolu + nun + kenarı" üç isimden oluşan zincirleme isim tamlamasıdır.'
          },
          {
            sentence: 'Baharda kiraz ağacı bembeyaz çiçek açar.',
            highlight: 'kiraz ağacı',
            explanation: 'Tamlayan "kiraz" ek almamış, tamlanan "ağacı" ek almıştır -> Belirtisiz isim tamlaması.'
          }
        ],
        teacherNote:
          'Sıfat tamlamasıyla karıştırmamak için şu testi uygulatın: "Kırmızı araba" (Nasıl araba? -> Sıfat tamlaması), "Okul arabası" (Ne arabası? -> Belirtisiz isim tamlaması).'
      }
    ],
    reading: {
      title: 'Gökyüzünün Sessiz Misafirleri',
      author: 'Sınıf Okuma Metni',
      genre: 'Bilgilendirici Metin',
      paragraphs: [
        'Her sonbaharda kuzey rüzgârlarının habercisi gibi gökyüzünde V biçiminde süzülen leylek sürülerini görürüz. Binlerce kilometrelik göç yolculuğu, doğanın en etkileyici olaylarından biridir. Kuşlar bu uzun yolculukta yalnızca kanat güçlerine değil, yeryüzünün manyetik alanına ve yıldızların konumuna da güvenir.',
        'V düzeninde uçmak, öndeki kuşun oluşturduğu hava akımından yararlanarak arkadaki kuşların daha az yorulmasını sağlar. Yorulan öncü kuş sırasını arkadaşına bırakır ve sürünün arkasına geçer. Doğa bize iş birliğinin ve dayanışmanın en yalın örneğini gökyüzünde sergiler.'
      ],
      vocabulary: [
        {
          word: 'manyetik alan',
          meaning: 'Mıknatıs veya Dünya gibi gök cisimlerinin çevresinde oluşturduğu çekim etki alanı.',
          example: 'Pusula iğnesi Dünya’nın manyetik alanına göre yön gösterir.'
        },
        {
          word: 'öncü',
          meaning: 'Bir topluluğun önünde giderek yol gösteren, ilk adımı atan.',
          example: 'Öncü kuş rüzgârı yararak sürünün işini kolaylaştırır.'
        }
      ],
      questions: [
        {
          id: 'q3-1',
          question: 'Metinde geçen "leylek sürüleri" ve "yıldızların konumu" tamlamalarının türleri nelerdir?',
          answer: '"Leylek sürüleri" belirtisiz isim tamlaması, "yıldızların konumu" belirtili isim tamlamasıdır.',
          explanation: 'İlkinde "leylek" ek almamıştır; ikincisinde "yıldızlar-ın" ve "konum-u" ekleri tamdır.'
        },
        {
          id: 'q3-2',
          question: 'Metindeki "sürü" ve "iş birliği" ifadelerinden hangisi topluluk adıdır?',
          answer: '"Sürü" sözcüğü çoğul eki almadan birden çok kuşu ifade ettiği için topluluk adıdır.',
          explanation: 'Sayı bakımından tekil görünümlü olup çokluk anlamı taşır.'
        }
      ]
    },
    quickCheck: [
      {
        id: 'qc3-1',
        prompt: 'Hangi cümlede ZİNCİRLEME isim tamlaması vardır?',
        options: [
          'Mavi denizin sesi bizi dinlendirdi.',
          'Okul çantasının fermuarı bozulmuş.',
          'Güneş ışığı odayı ısıttı.',
          'Yüksek dağların tepesinde kar var.'
        ],
        correctIndex: 1,
        explanation: '"Okul çantasının fermuarı" üç isimden (okul + çanta + fermuar) oluştuğu için zincirleme isim tamlamasıdır.'
      },
      {
        id: 'qc3-2',
        prompt: '"Kardeşimin cesareti herkesi şaşırttı." cümlesindeki soyut isim hangisidir?',
        options: ['Kardeşim', 'Cesaret', 'Herkes', 'Şaşırttı'],
        correctIndex: 1,
        explanation: '"Cesaret" beş duyu organıyla algılanamayan bir kavram olduğu için soyut isimdir.'
      },
      {
        id: 'qc3-3',
        prompt: 'Aşağıdakilerden hangisi topluluk ismi DEĞİLDİR?',
        options: ['Ordu', 'Demet', 'Ağaçlar', 'Meclis'],
        correctIndex: 2,
        explanation: '"Ağaçlar" -lar çoğul eki almış bir çoğul isimdir; topluluk ismi değildir.'
      }
    ]
  },
  {
    id: 'tema-4',
    orderNumber: '04',
    title: 'Duygular ve İletişim · Sıfatlar (Ön Adlar)',
    subtitle: 'Niteleme ve Belirtme Sıfatları, Sıfat Tamlamaları',
    grammarFocus: 'Niteleme Sıfatı · İşaret, Sayı, Belgisiz, Soru Sıfatları · Adlaşmış Sıfat',
    outcomes: [
      'Sıfatların isimlerin önüne gelerek onları nitelediğini veya belirttiğini fark eder.',
      'Niteleme ve belirtme sıfatlarını örnek cümleler üzerinde ayırt eder.',
      'Sıfat tamlaması ile isim tamlaması arasındaki farkı kavrar.'
    ],
    topics: [
      {
        id: 't4-k1',
        title: 'Niteleme Sıfatları ("Nasıl?")',
        summary:
          'İsimlerin renk, şekil, durum ve biçim özelliklerini bildiren sözcüklerdir. İsme sorulan "Nasıl?" sorusuna yanıt verir.',
        keyPoints: [
          'Her zaman bir ismin önüne gelir ve onunla sıfat tamlaması kurar.',
          'Örnekler: "güler yüzlü insan", "kırmızı şemsiye", "sessiz sokak", "yumuşak kalem".',
          'Dikkat: Aynı sözcük fiilin önüne gelirse zarf olur (ör. "Güzel konuştu" zarf, "Güzel konuşma" sıfat).'
        ],
        examples: [
          {
            sentence: 'İçten bir gülümseme en zor anlarda bile umut verir.',
            highlight: 'İçten (gülümseme) · zor (anlarda)',
            explanation: '"Nasıl gülümseme?" -> içten; "Nasıl anlar?" -> zor. İkisi de niteleme sıfatıdır.'
          }
        ],
        teacherNote:
          'Tahtada "Büyük ağaç" ile "Ağaç büyüktür" arasındaki farkı gösterin: Sıfat mutlaka ismin ÖNÜNDE yer alır.'
      },
      {
        id: 't4-k2',
        title: 'Belirtme Sıfatları (İşaret, Sayı, Belgisiz, Soru)',
        summary:
          'İsimleri nitelik bakımından değil; işaret, sayı, belgisizlik ve soru yönüyle belirten sıfatlardır.',
        keyPoints: [
          'İşaret Sıfatları: bu, şu, o, öteki, beriki, diğer (bu kitap, şu masa, o ev).',
          'Sayı Sıfatları: Asıl sayı (üç elma), Sıra sayı (ikinci kat), Üleştirme (ikişer kalem), Kesir sayı (yarım ekmek, yüzde elli pay).',
          'Belgisiz Sıfatlar: birkaç, bazı, birçok, her, hiçbir, tüm, kimi (bazı günler, birkaç öğrenci, her sabah).',
          'Soru Sıfatları: hangi, kaç, kaçıncı, nasıl, ne kadar (Hangi kitap? Kaç soru?).'
        ],
        examples: [
          {
            sentence: 'Bu sabah birkaç öğrenci ikinci sıraya oturdu.',
            highlight: 'Bu (İşaret) · birkaç (Belgisiz) · ikinci (Sıra sayı)',
            explanation: 'Üç farklı belirtme sıfatı farklı isimlerin önüne gelmiştir.'
          }
        ],
        teacherNote:
          '"O" ve "bu" sözcükleri tek başına ismin yerini tutarsa zamir, ismin önüne gelirse işaret sıfatı olur. ("Bu güzelmiş" -> Zamir, "Bu tablo güzelmiş" -> Sıfat).'
      }
    ],
    reading: {
      title: 'Kırık Kalemdeki Sıcak Not',
      author: 'Sınıf Okuma Metni',
      genre: 'Hikâye Edici Metin',
      paragraphs: [
        'Sınıfta kimsenin konuşmadığı o yağmurlu pazartesi sabahında Deniz, sırasının üzerinde küçük, mavi bir kâğıt buldu. Üzerinde düzgün bir el yazısıyla "Bugün harika bir gün olacak, gülümsemeyi unutma!" yazıyordu. Bir anda yüzündeki yorgun ifade yerini meraklı bir sevince bıraktı.',
        'Deniz birkaç dakika etrafına bakındı ama kâğıdı kimin bıraktığını anlayamadı. Teneffüste o da kendi defterinden üç temiz sayfa koparıp arkadaşlarının sıralarına güzel dilekler bıraktı. İki küçük cümle bütün sınıfın havasını değiştirmişti.'
      ],
      vocabulary: [
        {
          word: 'ifade',
          meaning: 'Duygu ve düşüncelerin yüzdeki veya sözdeki yansıması, anlatım.',
          example: 'Yüzündeki şaşkın ifade arkadaşlarını güldürdü.'
        },
        {
          word: 'dilek',
          meaning: 'Bir kimsenin olmasını istediği iyi şey, temenni.',
          example: 'Yeni yıl için güzel dileklerde bulunduk.'
        }
      ],
      questions: [
        {
          id: 'q4-1',
          question: 'İlk paragraftaki "küçük, mavi bir kâğıt" ifadesinde hangi sıfat türleri vardır?',
          answer: '"Küçük" ve "mavi" niteleme sıfatı; "bir" ise belgisiz sıfattır (herhangi bir kâğıt anlamında).',
          explanation: 'Bir isim birden fazla sıfatla nitelenip belirtilebilir.'
        },
        {
          id: 'q4-2',
          question: 'İkinci paragraftaki "birkaç dakika" ve "üç temiz sayfa" ifadelerindeki sıfatları bulunuz.',
          answer: '"Birkaç" belgisiz sıfat, "üç" asıl sayı sıfatı, "temiz" ise niteleme sıfatıdır.',
          explanation: 'Hepsi önündeki isimleri belirtmekte veya nitelemektedir.'
        }
      ]
    },
    quickCheck: [
      {
        id: 'qc4-1',
        prompt: '"Bazı çocuklar akşamları parkta oyun oynar." cümlesindeki "bazı" sözcüğünün türü nedir?',
        options: ['İşaret Sıfatı', 'Belgisiz Sıfat', 'Niteleme Sıfatı', 'Soru Sıfatı'],
        correctIndex: 1,
        explanation: '"Çocuklar" ismini kesinlik bildirmeden belirttiği için belgisiz sıfattır.'
      },
      {
        id: 'qc4-2',
        prompt: 'Aşağıdakilerden hangisinde üleştirme sayı sıfatı vardır?',
        options: [
          'Yarışmada üçüncü oldu.',
          'Öğrencilere ikişer kitap dağıtıldı.',
          'Yarım saat sonra buluşalım.',
          'Beş kalem aldım.'
        ],
        correctIndex: 1,
        explanation: '"İkişer kitap" paylaştırma anlamı taşıdığı için üleştirme sayı sıfatıdır.'
      },
      {
        id: 'qc4-3',
        prompt: 'Hangi cümlede altı çizili sözcük sıfat DEĞİLDİR? ("Güzel" sözcüğüne dikkat edin)',
        options: [
          'Güzel resimler duvarı süslüyordu.',
          'Güzel günler yakında gelecek.',
          'Bugün hava çok güzel görünüyor.',
          'Güzel bir şiir okudu.'
        ],
        correctIndex: 2,
        explanation: '"Güzel görünüyor" ifadesinde sözcük fiilin önüne gelmiştir, isim nitelemediği için sıfat değildir.'
      }
    ]
  },
  {
    id: 'tema-5',
    orderNumber: '05',
    title: 'Bilim ve Teknoloji · Zamirler (Adıllar)',
    subtitle: 'Sözcük ve Ek Hâlindeki Zamirler, Zamir–Sıfat Ayrımı',
    grammarFocus: 'Kişi, İşaret, Belgisiz, Soru Zamirleri · İyelik ve İlgi Zamiri (-ki)',
    outcomes: [
      'Zamirlerin isimlerin yerini tutan sözcükler olduğunu kavrar.',
      'Sözcük hâlindeki zamirleri (kişi, işaret, belgisiz, soru) ve ek hâlindeki zamirleri ayırt eder.',
      'Aynı sözcüğün cümledeki görevine göre sıfat veya zamir olabileceğini örnekler.'
    ],
    topics: [
      {
        id: 't5-k1',
        title: 'Sözcük Hâlindeki Zamirler',
        summary:
          'İsim olmadığı hâlde cümlede isimlerin yerini geçici olarak tutan sözcüklere zamir (adıl) denir. İsimlerin aldığı çekim eklerini alabilirler.',
        keyPoints: [
          'Kişi (Şahıs) Zamirleri: ben, sen, o, biz, siz, onlar (+ dönüşlülük zamiri "kendi").',
          'İşaret Zamirleri: bu, şu, o, bunlar, şunlar, onlar, burası, şurası, orası, öteki.',
          'Belgisiz Zamirler: biri, birkaçı, bazıları, herkes, kimse, hepsi, çoğu, şey.',
          'Soru Zamirleri: kim, ne, hangisi, kaçı, nereye, nerede.'
        ],
        examples: [
          {
            sentence: 'Herkes yeni robot projesini görmek için buraya toplandı.',
            highlight: 'Herkes (Belgisiz) · buraya (İşaret)',
            explanation: 'İkisi de doğrudan isimlerin yerini tutmuş, önlerinde başka bir isim yoktur.'
          },
          {
            sentence: 'O, laboratuvardaki tüm deneyleri kendi yaptı.',
            highlight: 'O (Kişi) · kendi (Dönüşlülük)',
            explanation: '"O" bir insanın yerini tuttuğu için kişi zamiridir (insan dışı varlık olsaydı işaret zamiri olurdu).'
          }
        ],
        teacherNote:
          'Altın kural: Sıfat ismin ÖNÜNDE durur, Zamir ismin YERİNE geçer! Ör: "Hangi dosya?" (Sıfat) vs "Hangisi senin?" (Zamir).'
      },
      {
        id: 't5-k2',
        title: 'Ek Hâlindeki Zamirler (İyelik ve İlgi Zamiri)',
        summary:
          'Türkçede sadece sözcük değil, bazı ekler de ismin yerini tutarak zamir görevi üstlenir.',
        keyPoints: [
          'İyelik (Aitlik) Zamiri: İsmin kime ait olduğunu belirten eklerdir (defter-im, defter-in, defter-i, defter-imiz, defter-iniz, defter-leri).',
          'İlgi Zamiri (-ki): Daha önce geçen bir ismin yerini tutar, tamlanan yerine gelir (Benim tabletim bozuk, seninki çalışıyor -> "seninki" = senin tabletin).'
        ],
        examples: [
          {
            sentence: 'Benim projem bitti, sizinki ne aşamada?',
            highlight: 'proje-m (İyelik) · sizin-ki (İlgi zamiri)',
            explanation: '"-ki" eki "sizin projeniz" ifadesindeki "proje" isminin yerini tutmuştur.'
          }
        ],
        teacherNote:
          'Üç "-ki"yi ayırın: 1) İlgi zamiri olan -ki (seninki), 2) Sıfat yapan -ki (masadaki kitap), 3) Bağlaç olan ki (ayrı yazılır: Duydum ki...).'
      }
    ],
    reading: {
      title: 'Güneş Enerjili Küçük Araç',
      author: 'Sınıf Okuma Metni',
      genre: 'Bilgilendirici / Hikâye Edici Metin',
      paragraphs: [
        'Bilim şenliği yaklaşınca altıncı sınıf öğrencileri gruplara ayrıldı. Herkes masanın üzerine çizim kâğıtlarını açtı. Emir elindeki küçük güneş panelini göstererek "Bunu aracın üstüne yerleştirirsek pilsiz de çalışabilir." dedi.',
        'Kimse ilk denemede aracın hemen hızlanacağını beklemiyordu ama bahçeye çıktıklarında güneş ışığıyla tekerlekler dönmeye başladı. Öğretmenleri "Sizinki gerçekten çevreci bir fikirmiş, diğer gruplar da bundan ilham alacaktır." diyerek öğrencileri kutladı.'
      ],
      vocabulary: [
        {
          word: 'ilham',
          meaning: 'Esin, yaratıcı düşünceyi harekete geçiren iç etki.',
          example: 'Doğadaki kuş kanatları uçak tasarımcılarına ilham vermiştir.'
        },
        {
          word: 'çevreci',
          meaning: 'Doğayı koruyan, çevreye zarar vermeyen.',
          example: 'Güneş ve rüzgâr enerjisi çevreci enerji kaynaklarıdır.'
        }
      ],
      questions: [
        {
          id: 'q5-1',
          question: 'Metindeki "Herkes", "Bunu", "Kimse" ve "Sizinki" sözcüklerinin zamir türlerini söyleyiniz.',
          answer: 'Herkes (belgisiz zamir), Bunu (işaret zamiri), Kimse (belgisiz zamir), Sizinki (ilgi zamiri -ki almış kişi zamiri).',
          explanation: 'Hepsi bir ismin yerini tutmaktadır.'
        }
      ]
    },
    quickCheck: [
      {
        id: 'qc5-1',
        prompt: '"Onu masanın üzerinden alıp dolaba koydum." cümlesindeki "onu" sözcüğünün türü nedir?',
        options: ['Kişi Zamiri', 'İşaret Zamiri', 'İşaret Sıfatı', 'Belgisiz Zamir'],
        correctIndex: 1,
        explanation: 'Masanın üzerinden alınıp dolaba konulan şey insan dışı bir nesne olduğu için "onu" işaret zamiridir.'
      },
      {
        id: 'qc5-2',
        prompt: 'Hangi cümlede "-ki" ilgi zamiri olarak kullanılmıştır?',
        options: [
          'Bahçedeki çiçekler açtı.',
          'Akşamki maç çok heyecanlıydı.',
          'Benim çantam mavi, Ahmet’inki siyah.',
          'Öyle hızlı koştu ki yetişemedik.'
        ],
        correctIndex: 2,
        explanation: '"Ahmet’inki" sözcüğündeki -ki eki "Ahmet’in çantası" anlamında "çanta" isminin yerini tutmuştur.'
      },
      {
        id: 'qc5-3',
        prompt: 'Aşağıdakilerin hangisinde SORU ZAMİRİ vardır?',
        options: [
          'Hangi kitabı seçtin?',
          'Bu kutuda ne var?',
          'Kaç gün tatil yapacaksınız?',
          'Nasıl bir elbise arıyorsun?'
        ],
        correctIndex: 1,
        explanation: '"Ne" sorusunun cevabı bir isim veya zamir olacağı için ("kalem", "kitap", "bu") soru zamiridir. Diğerleri soru sıfatıdır.'
      }
    ]
  },
  {
    id: 'tema-6',
    orderNumber: '06',
    title: 'Erdemler ve Değerler · Edat, Bağlaç, Ünlem ve Cümlede Anlam',
    subtitle: 'Edat (İlgeç), Bağlaç, Ünlem ve Cümle Anlam İlişkileri',
    grammarFocus: 'Edat ve Bağlaç Ayrımı · Ünlemler · Neden–Sonuç, Amaç–Sonuç, Koşul, Öznel–Nesnel',
    outcomes: [
      'Tek başına anlamı olmayan edat, bağlaç ve ünlemlerin cümleye kattığı anlamı açıklar.',
      'Cümlede neden-sonuç, amaç-sonuç ve koşul-sonuç ilişkilerini ayırt eder.',
      'Öznel ve nesnel yargıları, karşılaştırma ve örtülü anlam cümlelerini belirler.'
    ],
    topics: [
      {
        id: 't6-k1',
        title: 'Edat (İlgeç), Bağlaç ve Ünlem',
        summary:
          'Edatlar sözcükler arasında anlam ilgisi kurar, bağlaçlar sözcük ve cümleleri birbirine bağlar, ünlemler ise duyguları veya seslenmeleri ifade eder.',
        keyPoints: [
          'Edatlar (İlgeçler): gibi (benzerlik), kadar (ölçü/benzerlik), için (amaç/neden), göre (görecelik), doğru/karşı (yönelme), yalnız/sadece (sınırlama). Cümleden çıkarılırsa anlam bozulur!',
          'Bağlaçlar: ve, veya, ya da, ama, fakat, lakin, ancak, çünkü, de/da, ki, ile (yerine "ve" konabiliyorsa bağlaç, konamıyorsa edattır!). Cümleden çıkarılırsa anlam daralabilir ama yapı bozulmaz.',
          'Ünlemler: Eyvah, ah, oh, aman, hey, bravo, sakın! Duygu ve seslenme bildirir.'
        ],
        examples: [
          {
            sentence: 'Kalem ile defteri çantasına koydu ama silgiyi unuttu.',
            highlight: 'ile (Bağlaç) · ama (Bağlaç)',
            explanation: '"ile" yerine "ve" yazabildiğimiz için ("Kalem ve defteri") bağlaçtır.'
          },
          {
            sentence: 'Okula bisiklet ile gitti.',
            highlight: 'ile (Edat)',
            explanation: 'Burada "ve" koyamayız ("bisiklet ve gitti" olmaz); araç ilgisi kuran EDATTIR.'
          }
        ],
        teacherNote:
          '"İle", "yalnız", "ancak" sözcüklerinin cümleye göre bazen edat bazen bağlaç olabildiğini tahtada "ve / ama / sadece" yerine koyma yöntemiyle gösterin.'
      },
      {
        id: 't6-k2',
        title: 'Cümlede Anlam İlişkileri',
        summary:
          'Cümlelerin taşıdığı mantıksal bağları ve bakış açısını doğru okumak okuduğunu anlamanın temelidir.',
        keyPoints: [
          'Neden–Sonuç: İki yargı da gerçekleşmiştir ("Yağmur yağdığı için ısladı" — yağmur da yağdı, ıslandı da).',
          'Amaç–Sonuç: Amaç henüz gerçekleşmemiştir, "hangi amaçla?" sorusuna yanıt verir ("Başarılı olmak için çok çalıştı").',
          'Koşul (Şart)–Sonuç: Bir olayın gerçekleşmesi başka bir olaya bağlıdır ("Düzenli okursan kelime dağarcığın gelişir").',
          'Öznel vs Nesnel: Öznel kişisel görüş içerir ("En güzel mevsim ilkbahardır"), Nesnel herkesçe kanıtlanabilir ("Türkiye’nin başkenti Ankara’dır").'
        ],
        examples: [
          {
            sentence: 'Arkadaşını üzmemek için gerçeği yumuşatarak söyledi.',
            highlight: 'üzmemek için',
            explanation: 'Amaç–sonuç cümlesidir ("hangi amaçla söyledi?").'
          },
          {
            sentence: 'Kitapları zamanında iade edersen yenilerini alabilirsin.',
            highlight: 'iade edersen',
            explanation: 'Koşul–sonuç cümlesidir (-se/-sa şart eki).'
          }
        ],
        teacherNote:
          'Amaç-sonuç ile Neden-sonuç ayrımında sihirli soru: "Eylemin yapıldığı anda ikisi de gerçekleşmiş mi?" Evetse Neden, hedef ise Amaçtır.'
      }
    ],
    reading: {
      title: 'Paylaşılan Ekmek',
      author: 'Sınıf Okuma Metni',
      genre: 'Değerler Hikâyesi',
      paragraphs: [
        'Kışın en sert günlerinden birinde yaşlı fırıncı dükkânını erkenden açtı. Soğuktan titreyen küçük bir çocuk vitrinin önünden geçerken durdu ve içerideki sıcak kokuyu içine çekti. Fırıncı durumu fark edince tezgâhtan taze bir somun uzattı.',
        'Çocuk "Param yok amca, alamam." diye fısıldadı. Fırıncı gülümsedi: "İyilik karşılık beklemek için yapılmaz, kalpleri ısıtmak için yapılır." dedi. O günden sonra küçük çocuk her sabah fırının önünü süpürmeye geldi; çünkü iyilik ancak paylaşıldıkça çoğalırdı.'
      ],
      vocabulary: [
        {
          word: 'somun',
          meaning: 'Yuvarlak veya uzunca biçimde pişirilmiş bütün ekmek.',
          example: 'Fırından iki taze somun alıp eve döndü.'
        },
        {
          word: 'karşılık',
          meaning: 'Bir davranış veya emeğe karşı verilen değer, bedel.',
          example: 'Gönüllüler hiçbir karşılık beklemeden çalıştı.'
        }
      ],
      questions: [
        {
          id: 'q6-1',
          question: '"Çünkü iyilik ancak paylaşıldıkça çoğalırdı." cümlesindeki bağlaç ve edat/diğer sözcükleri bulunuz.',
          answer: '"Çünkü" neden bildiren bağlaçtır; "ancak" burada "sadece" anlamında kullanıldığı için edattır.',
          explanation: 'Bağlaç iki cümleyi neden ilişkisiyle bağlar.'
        },
        {
          id: 'q6-2',
          question: '"İyilik kalpleri ısıtmak için yapılır." cümlesi hangi anlam ilişkisine örnektir?',
          answer: 'Amaç–sonuç cümlesidir.',
          explanation: 'Hangi amaçla yapılır? Kalpleri ısıtmak amacıyla.'
        }
      ]
    },
    quickCheck: [
      {
        id: 'qc6-1',
        prompt: 'Aşağıdaki cümlelerin hangisinde AMAÇ–SONUÇ ilişkisi vardır?',
        options: [
          'Geç kaldığı için derse yetişemedi.',
          'Sağlıklı kalmak için her gün yürüyüş yapıyor.',
          'Hava soğuduğundan kalın giyindik.',
          'Çok çalıştığından gözleri yoruldu.'
        ],
        correctIndex: 1,
        explanation: 'Yürüyüş yapmasının hedefi/amacı "sağlıklı kalmaktır". Diğer seçeneklerde neden-sonuç vardır.'
      },
      {
        id: 'qc6-2',
        prompt: '"Babam ile annem pazara gitti." cümlesindeki "ile" sözcüğünün türü nedir?',
        options: ['Edat', 'Bağlaç', 'Ünlem', 'Zamir'],
        correctIndex: 1,
        explanation: 'Yerine "ve" konabildiği için ("Babam ve annem") bağlaçtır.'
      },
      {
        id: 'qc6-3',
        prompt: 'Hangi cümle NESNEL bir yargı bildirir?',
        options: [
          'Yazarın son romanı sürükleyiciydi.',
          'Şiir dinlemek insanı rahatlatır.',
          'Bu romanda olaylar İzmir’de geçmektedir.',
          'En güzel renk mavidir.'
        ],
        correctIndex: 2,
        explanation: 'Olayların İzmir’de geçtiği kitaba bakılarak kanıtlanabilir; kişisel görüş değildir.'
      }
    ]
  },
  {
    id: 'tema-7',
    orderNumber: '07',
    title: 'Hayal Gücü ve Sanat · Söz Sanatları, Metin Türleri ve Paragraf',
    subtitle: 'Söz Sanatları, Edebî Türler ve Paragrafta Anlam',
    grammarFocus: 'Benzetme, Kişileştirme, Konuşturma, Abartma, Tezat · Metin Türleri · Ana Düşünce',
    outcomes: [
      'Metindeki söz sanatlarını (benzetme, kişileştirme, konuşturma, abartma, tezat) tespit eder.',
      'Hikâye, fabl, masal, anı, günlük, gezi yazısı, mektup ve şiir türlerinin ayırt edici özelliklerini bilir.',
      'Paragrafın konusunu, ana düşüncesini, yardımcı düşüncelerini ve anlatıcı bakış açısını belirler.'
    ],
    topics: [
      {
        id: 't7-k1',
        title: 'Söz Sanatları (Edebî Sanatlar)',
        summary:
          'Anlatıma güç, canlılık ve estetik katmak amacıyla başvurulan söz oyunlarına söz sanatı denir.',
        keyPoints: [
          'Benzetme (Teşbih): Zayıf olanı güçlü olana benzetmektir ("Kömür gibi kara gözler").',
          'Kişileştirme (Teşhis): İnsana özgü özellikleri insan dışı varlıklara vermektir ("Bulutlar ağlıyordu, ağaçlar selam verdi").',
          'Konuşturma (İntak): İnsan dışı varlıkları doğrudan konuşturmaktır ("Karınca ağustos böceğine: Yazın ne yaptın? dedi").',
          'Abartma (Mübalağa): Bir durumu olduğundan çok büyük veya çok küçük göstermektir ("Bir ah çeksem dağı taşı eritir").',
          'Karşıtlık (Tezat): Zıt anlamlı kavramları bir arada kullanmaktır ("Ağlarım hatıra geldikçe gülüştüklerimiz").'
        ],
        examples: [
          {
            sentence: 'Güneş dağların ardından utangaç bir çocuk gibi gülümsedi.',
            highlight: 'utangaç bir çocuk gibi gülümsedi',
            explanation: 'Hem Benzetme ("çocuk gibi") hem Kişileştirme ("utangaç olması ve gülümsemesi") bir arada kullanılmıştır.'
          }
        ],
        teacherNote:
          'Her konuşturma (intak) sanatında mutlaka kişileştirme de vardır; ancak her kişileştirmede konuşturma olmayabilir!'
      },
      {
        id: 't7-k2',
        title: 'Metin Türleri ve Paragrafta Anlam',
        summary:
          'Yazılar amaçlarına ve anlatım özelliklerine göre olay yazıları (hikâye, fabl, masal), düşünce/bildirme yazıları (anı, günlük, gezi yazısı, mektup) ve şiir olarak gruplanır.',
        keyPoints: [
          'Fabl: Kahramanları çoğunlukla hayvanlar olan, sonunda ders/ibret veren kısa öyküdür.',
          'Masal: Olağanüstü olay ve kahramanlar ("Bir varmış bir yokmuş" tekerlemesiyle başlar, yer-zaman belirsizdir).',
          'Anı (Hatıra) vs Günlük: Anı geçmişte yaşananları sonradan anlatır; günlük ise günü gününe tarih atılarak yazılır.',
          'Gezi Yazısı: Gezilip görülen yerlerin ilgi çekici özelliklerini anlatır.',
          'Anlatıcı Bakış Açısı: 1. Kişi ("gittim, gördüm" — olayın içindedir) ve 3. Kişi ("gitti, gördü" — dışarıdan gözlemler).'
        ],
        examples: [
          {
            sentence: '14 Mayıs Salı: Bugün ilk kez piyano dersine katıldım, parmaklarım heyecandan titriyordu.',
            highlight: '14 Mayıs Salı · katıldım',
            explanation: 'Tarih atıldığı ve günü gününe anlatıldığı için GÜNLÜK türüne örnektir; 1. kişi anlatımı vardır.'
          }
        ],
        teacherNote:
          'Paragrafta Ana Düşünce = "Yazar bu metni niçin yazdı, bize hangi mesajı vermek istiyor?" Konu = "Metinde neyden söz ediliyor?"'
      }
    ],
    reading: {
      title: 'Kibirsiz Meşe ile İnce Kamış',
      author: 'Fabl Uyarlaması',
      genre: 'Fabl',
      paragraphs: [
        'Irmak kıyısındaki ulu meşe ağacı, rüzgârda hafifçe eğilen ince kamışa tepeden bakarak güldü: "Zavallı kamış! En hafif esintide bile başını eğiyorsun. Oysa benim gövdem bir kale duvarı gibi dimdik durur."',
        'Kamış sakin bir sesle yanıt verdi: "Ben rüzgârla kavga etmem, onunla dans ederim. Sen ise sertliğinle fırtınaya meydan okuyorsun." Çok geçmeden şiddetli bir fırtına koptu. İnce kamış eğilip doğruldu ama kırılmadı; gururlu meşe ise rüzgâra direnmeye çalışırken kökünden söküldü.'
      ],
      vocabulary: [
        {
          word: 'kibir',
          meaning: 'Kendini başkalarından üstün görme, büyüklenme.',
          example: 'Kibirli davranmak insanı arkadaşlarından uzaklaştırır.'
        },
        {
          word: 'meydan okumak',
          meaning: 'Korkmadığını göstermek, yarışmaya veya mücadeleye çağırmak.',
          example: 'Dağcılar zorlu kış şartlarına meydan okudu.'
        }
      ],
      questions: [
        {
          id: 'q7-1',
          question: 'Bu fablda hangi söz sanatları kullanılmıştır?',
          answer: 'Kişileştirme, konuşturma ve benzetme ("kale duvarı gibi") sanatları kullanılmıştır.',
          explanation: 'Meşe ve kamış insan gibi konuşup düşünmektedir.'
        },
        {
          id: 'q7-2',
          question: 'Metnin ana düşüncesi (vermek istediği ders) nedir?',
          answer: 'Zorluklar karşısında katı ve kibirli olmak yerine esnek, uyumlu ve alçak gönüllü olmak insanı korur.',
          explanation: 'Meşe kırılırken esnek olan kamış ayakta kalmıştır.'
        }
      ]
    },
    quickCheck: [
      {
        id: 'qc7-1',
        prompt: '"Rüzgâr gece boyunca camlara fısıldadı." dizesinde hangi söz sanatı vardır?',
        options: ['Benzetme', 'Abartma', 'Kişileştirme', 'Tezat'],
        correctIndex: 2,
        explanation: 'Fısıldamak insana özgü bir davranış olduğu için rüzgâra insan özelliği verilmiştir (kişileştirme).'
      },
      {
        id: 'qc7-2',
        prompt: 'Kahramanları genellikle hayvanlar veya bitkiler olan, sonunda ders veren yazı türü hangisidir?',
        options: ['Anı', 'Fabl', 'Gezi Yazısı', 'Günlük'],
        correctIndex: 1,
        explanation: 'Hayvan/bitkilerin konuşturulup öğüt verildiği tür fabldır.'
      },
      {
        id: 'qc7-3',
        prompt: '"Sabah erkenden trene bindim, pencereden geçen köyleri izledim." cümlesinde anlatıcı kaçıncı kişidir?',
        options: ['1. Kişi (Kahraman)', '2. Kişi', '3. Kişi (Gözlemci)', 'Belirsiz'],
        correctIndex: 0,
        explanation: '"Bindim, izledim" (ben) ekleriyle anlatıcı olayın içindedir: 1. kişi ağzıyla anlatım.'
      }
    ]
  },
  {
    id: 'tema-8',
    orderNumber: '08',
    title: 'Hak ve Özgürlükler · Yazım Kuralları ve Noktalama İşaretleri',
    subtitle: 'Büyük Harfler, de/ki/mi Yazımı ve Noktalama İşaretleri',
    grammarFocus: 'Büyük Harfler · Bağlaç/Ek "de" ve "ki" · Soru Eki "mi" · Noktalama İşaretleri',
    outcomes: [
      'Büyük harflerin kullanıldığı yerleri (özel adlar, unvanlar, kurumlar, tarihler) doğru uygular.',
      'Bağlaç olan "de/da" ve "ki" ile ek olan "-de/-da" ve "-ki"yi, soru eki "mi"yi doğru yazar.',
      'Nokta, virgül, iki nokta, üç nokta, tırnak ve kesme işaretini işlevine uygun kullanır.'
    ],
    topics: [
      {
        id: 't8-k1',
        title: '"de / da", "ki" ve "mi"nin Yazımı',
        summary:
          'Türkçede en sık yazım yanlışı yapılan üç kuralı cümleden çıkarma ve ünsüz benzeşmesi testiyle kesin olarak çözebiliriz.',
        keyPoints: [
          'Bağlaç "de / da": Her zaman ayrı yazılır, asla "te/ta" olmaz! Cümleden çıkarılınca anlam bozulmaz ("Sen de gel" -> "Sen gel").',
          'Bulunma Hâl Eki "-de/-da/-te/-ta": Bitişik yazılır, sert ünsüzle "te/ta" olabilir ("Okulda kaldım", "Sınıfta bekliyor").',
          'Soru Eki "mi / mı / mu / mü": Kendisinden önceki sözcükten HER ZAMAN ayrı, sonraki eklerle bitişik yazılır ("Okuyor musun?", "Güzel mi güzel").',
          'Bağlaç "ki" ayrı (Anladım ki...), sıfat/zamir "-ki" bitişik (masadaki, seninki). İstisna (kalıplaşmış bitişik): Sanki, Oysaki, Mademki, Belki, Hâlbuki, Çünkü, Meğerki, İllaki (SOMBAHÇEMİ).'
        ],
        examples: [
          {
            sentence: 'Bu konuyu sınıfta öğretmenimiz de anlattı.',
            highlight: 'sınıfta (-ta ek) · öğretmenimiz de (de bağlaç)',
            explanation: '"sınıfta" bulunma bildirdiği ve sertleştiği için bitişik; "de" ise dahillik bildirdiği için ayrıdır.'
          },
          {
            sentence: 'Yarınki törene sen de katılacak mısın?',
            highlight: 'Yarınki · sen de · katılacak mısın',
            explanation: 'Yarınki (sıfat -ki bitişik), sen de (bağlaç ayrı), katılacak mısın (soru eki ayrı, kişi eki bitişik).'
          }
        ],
        teacherNote:
          'Bağlaç "ki" için pratik kural: "-ki"den sonra "-ler" eki getirmeyi deneyin! Anlamlıysa bitişik (evdekiler -> bitişik), anlamsızsa ayrı (duydum kiler X -> ayrı) yazılır!'
      },
      {
        id: 't8-k2',
        title: 'Büyük Harflerin Yazımı ve Noktalama İşaretleri',
        summary:
          'Özel adlar, gezegen adları (terimse), kurum adları, belirli gün ve ay adları büyük başlar; noktalama işaretleri ise yazının nefesidir.',
        keyPoints: [
          'Belirli Tarihler: Yanında rakam varsa ay ve gün adları büyük yazılır ("23 Nisan 1920 Salı", ama "Nisan ayında" küçük).',
          'Tür adları özel ada dâhil değilse küçük yazılır ("Van kedisi", "Antep fıstığı", "İngiliz anahtarı", ama "Van Gölü", "Ağrı Dağı" büyük!).',
          'İki Nokta (:): Kendisinden sonra örnek verilecek veya açıklama yapılacak cümlenin sonuna konur (açıklama cümleyse büyük, örneklerse küçük başlar).',
          'Üç Nokta (...): Anlatım olarak tamamlanmamış cümlelerin veya benzer örneklerin devamı olduğunu göstermek için konur.'
        ],
        examples: [
          {
            sentence: 'Türkiye Büyük Millet Meclisi 23 Nisan 1920’de açıldı.',
            highlight: '23 Nisan 1920’de',
            explanation: 'Kurum adı büyük başlar, kesme işaretiyle ayrılmaz; belirli tarih büyük başlar ve gelen ek kesmeyle ayrılır.'
          }
        ],
        teacherNote:
          'Kesme işareti uyarısı: Kurum, kuruluş ve kurul adlarına gelen ekler KESME İŞARETİYLE AYRILMAZ ("Atatürk Ortaokulunda", "TDK’ye" kısaltma hariç).'
      }
    ],
    reading: {
      title: 'Çocuk Hakları Bildirgesi’nden Notlar',
      author: 'Sınıf Okuma Metni',
      genre: 'Bilgilendirici Metin',
      paragraphs: [
        'Birleşmiş Milletler Genel Kurulu, 20 Kasım 1989 tarihinde Çocuk Haklarına Dair Sözleşme’yi kabul etti. Bu sözleşme dünyadaki her çocuğun eğitim, sağlık, oyun oynama ve düşüncesini özgürce ifade etme hakkına sahip olduğunu güvence altına alır.',
        'Her çocuğun güvenli bir ortamda büyümesi, yalnızca ailesinin değil toplumun da ortak sorumluluğudur. Sen de haklarını bildiğin kadar sorumluluklarını da yerine getiriyor musun? Unutma ki özgürlük, başkalarının haklarına saygı duyduğumuz yerde başlar.'
      ],
      vocabulary: [
        {
          word: 'güvence',
          meaning: 'Bir hakkın veya sözün yerine getirileceğine dair verilen sağlam dayanak, garanti.',
          example: 'Yasalar vatandaşların temel haklarını güvence altına alır.'
        },
        {
          word: 'sorumluluk',
          meaning: 'Kişinin kendi davranışlarının veya görevlerinin sonuçlarını üstlenmesi.',
          example: 'Sınıf kurallarına uymak ortak sorumluluğumuzdur.'
        }
      ],
      questions: [
        {
          id: 'q8-1',
          question: 'Metindeki "20 Kasım 1989" ve "Sözleşme’yi" ifadelerinde neden büyük harf ve kesme işareti kullanılmıştır?',
          answer: 'Belirli bir tarih olduğu için "Kasım" büyük yazılmıştır; "Sözleşme" ise belirli bir belge/anlaşma adı olduğu için büyük yazılıp eki kesmeyle ayrılmıştır.',
          explanation: 'Özel belge ve tarih yazım kurallarına uygundur.'
        },
        {
          id: 'q8-2',
          question: 'Son paragraftaki "toplumun da", "Sen de" ve "Unutma ki" ifadelerinin ayrı yazılma nedeni nedir?',
          answer: 'Üçü de bağlaç oldukları için kendilerinden önceki sözcükten ayrı yazılmıştır.',
          explanation: 'Cümleden çıkarıldıklarında temel anlam bozulmaz.'
        }
      ]
    },
    quickCheck: [
      {
        id: 'qc8-1',
        prompt: 'Aşağıdaki cümlelerin hangisinde "de/da"nın yazımı YANLIŞTIR?',
        options: [
          'Bu konuyu evde tekrar ettim.',
          'Geziye Ayşe de katılmak istiyor.',
          'Sınıfta ki öğrenciler çok heyecanlıydı.',
          'Kitabını masada unutmuşsun.'
        ],
        correctIndex: 2,
        explanation: '"Sınıftaki" sözcüğündeki -ki sıfat yapan ek olduğu için bitişik yazılmalıydı ("Sınıftaki").'
      },
      {
        id: 'qc8-2',
        prompt: 'Hangi cümlede yazım yanlışı YOKTUR?',
        options: [
          '15 mayıs günü okul bahçesinde toplandık.',
          'Yarın akşam bize gelecek misin?',
          'Türk Dil Kurumu’na mektup yazdık.',
          'Antep Fıstığı çok lezzetliydi.'
        ],
        correctIndex: 1,
        explanation: '"Gelecek misin?" soru eki ayrı, kişi eki bitişik doğru yazılmıştır. Diğerlerinde "Mayıs", "Kurumuna" (kurum adına kesme konmaz), "Antep fıstığı" (fıstık küçük) hatalıdır.'
      },
      {
        id: 'qc8-3',
        prompt: '"Pazardan şunları aldık( ) elma( ) armut( ) üzüm( )" cümlesinde ayraçlara sırasıyla hangi işaretler konmalıdır?',
        options: [
          '(:) (,) (,) (.)',
          '(;) (,) (,) (...)',
          '(:) (,) (,) (...)',
          '(:) (;) (,) (.)'
        ],
        correctIndex: 0,
        explanation: 'Örnek verileceği için iki nokta (:), eş görevli sözcükler arasına virgül (,), cümle tamamlandığı ve örnek sayısı belirtilmediyse de "şunları" dendiği için nokta (.) konur.'
      }
    ]
  }
];
