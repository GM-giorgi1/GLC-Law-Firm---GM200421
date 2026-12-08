import sisImg from '@/src/assets/images/SIS.webp';
import glcImg from '@/src/assets/images/GLC.webp';
import anderImg from '@/src/assets/images/ANDER.webp';

export interface BlogFaqItem {
  question: string;
  answer: string[];
}

export interface BlogSection {
  heading: string;
  statuteRef?: string;
  body: string[];
  listItems?: string[];
  bodyAfterList?: string[];
}

export interface LocalizedBlogContent {
  intro: string;
  sections: BlogSection[];
  faq?: {
    title: string;
    items: BlogFaqItem[];
  };
  closingTitle?: string;
  closingNote?: string;
  keyTakeaways?: string[];
  statutorySummary?: string;
}

export interface BlogPostDetail {
  id: number;
  slug: string;
  category: string;
  readTime: string;
  date: {
    GEO: string;
    ENG: string;
    RUS: string;
    TUR: string;
  };
  title: {
    GEO: string;
    ENG: string;
    RUS: string;
    TUR: string;
  };
  seoTitle?: {
    GEO: string;
    ENG: string;
    RUS: string;
    TUR: string;
  };
  excerpt: {
    GEO: string;
    ENG: string;
    RUS: string;
    TUR: string;
  };
  image: string;
  ogImage?: string;
  fallbackImage?: string;
  publishedDate?: string;
  schemaType?: 'BlogPosting' | 'NewsArticle';
  alt: string;
  localizedAlt?: {
    GEO: string;
    ENG: string;
    RUS: string;
    TUR: string;
  };
  author: {
    name: string;
    role: {
      GEO: string;
      ENG: string;
      RUS: string;
      TUR: string;
    };
    avatar: string;
  };
  content: {
    GEO: LocalizedBlogContent;
    ENG: LocalizedBlogContent;
    RUS: LocalizedBlogContent;
    TUR: LocalizedBlogContent;
  };
}

export const BLOG_POSTS_DETAIL: BlogPostDetail[] = [
  {
    id: 1,
    slug: 'inheritance-and-wills-in-georgia',
    category: 'მემკვიდრეობითი სამართალი',
    readTime: '5 წთ საკითხავი',
    date: {
      GEO: '2026 წლის სექტემბერი',
      ENG: 'September 2026',
      RUS: 'Сентябрь 2026 г.',
      TUR: 'Eylül 2026',
    },
    title: {
      GEO: 'მემკვიდრეობის მიღება და ანდერძი: როგორ მივიღოთ კუთვნილი წილი?',
      ENG: 'Inheritance and Wills in Georgia: How to Claim Your Rightful Share',
      RUS: 'Наследство и завещание в Грузии: как получить причитающуюся долю',
      TUR: "Gürcistan'da Miras ve Vasiyetname: Hakkınız Olan Payı Nasıl Alırsınız?",
    },
    seoTitle: {
      GEO: 'მემკვიდრეობის მიღება და ანდერძი: როგორ მივიღოთ კუთვნილი წილი? | GLC Law Company',
      ENG: 'Inheritance and Wills in Georgia: How to Claim Your Rightful Share | GLC Law Company',
      RUS: 'Наследство и завещание в Грузии: как получить причитающуюся долю | GLC Law Company',
      TUR: "Gürcistan'da Miras ve Vasiyetname: Hakkınız Olan Payı Nasıl Alırsınız? | GLC Law Company",
    },
    excerpt: {
      GEO: 'ექვსთვიანი ვადა მემკვიდრეობის მისაღებად, ანდერძი და მემკვიდრეების რიგითობა საქართველოს სამოქალაქო კოდექსის მიხედვით.',
      ENG: 'The six-month deadline for accepting an inheritance, wills, compulsory shares, and notary registration rules under the Civil Code of Georgia.',
      RUS: 'Шестимесячный срок принятия наследства, завещание, очередность наследников и регистрация прав в Грузии.',
      TUR: "Gürcistan Medeni Kanunu'na göre mirasın kabulü için altı aylık süre, vasiyetname, mirasçı sıralaması ve tapu tescili.",
    },
    image: anderImg,
    ogImage: '/family.png',
    alt: 'Inheritance and wills legal representation in Georgia - GLC Law Company',
    author: {
      name: 'გიორგი გუბელაძე',
      role: {
        GEO: 'უფროსი პარტნიორი, ადვოკატი',
        ENG: 'Senior Partner, Attorney at Law',
        RUS: 'Старший партнер, Адвокат',
        TUR: 'Kıdemli Ortak, Avukat',
      },
      avatar: '/GUBE1.jpeg',
    },
    content: {
      GEO: {
        intro:
          'ნათესავის გარდაცვალების შემდეგ ოჯახებს ქონებაზე ფიქრის თავიც არ აქვთ, თუმცა კანონი მემკვიდრეობის მისაღებად კონკრეტულ ვადას ადგენს და მისი გაშვება **წლობით გაჭიანურებულ სასამართლო დავაში შეიძლება გადაიზარდოს.** ამ საკითხებს [სამოქალაქო კოდექსი](https://matsne.gov.ge/ka/document/view/16426) მემკვიდრეობითი სამართლით აწესრიგებს, ქვემოთ კი იმას მიმოვიხილავთ, რაც პრაქტიკაში ყველაზე ხშირად გვჭირდება.',
        sections: [
          {
            heading: 'ვის რა წილი ერგება',
            statuteRef: 'საქართველოს სამოქალაქო კოდექსი - მემკვიდრეობითი სამართალი',
            body: [
              'თუ გარდაცვლილმა **ანდერძი** დატოვა, ქონება მის ნებას უნდა მიჰყვეს, ხოლო ანდერძის არარსებობისას მემკვიდრეები კანონით განისაზღვრებიან **რიგების მიხედვით**, სადაც **პირველ რიგში შვილები, მეუღლე და მშობლები დგანან**, მათ მოჰყვებიან **და-ძმები, ბებია-ბაბუა** და **უფრო შორეული ნათესავები.**',
              'ანდერძის არსებობის შემთხვევაშიც კი კანონი ზოგიერთ ახლო ნათესავს სავალდებულო წილს უტოვებს, ამიტომ ქონების მთლიანად სასურველ პირზე გადაცემა ყოველთვის ვერ ხერხდება.',
              '**უმჯობესია ანდერძი ნოტარიუსთან დამოწმდეს,** რადგან მესამე პირის ხელში მოხვედრილი ან დაკარგული ეგზემპლარის შემთხვევაში [**ნოტარიუსთან**](https://www.notary.ge/geo-1-mtavari) **დაცული ასლი ადვილად აღდგება.**',
            ],
          },
          {
            heading: 'როგორ და როდის მივიღოთ მემკვიდრეობა',
            statuteRef: 'მემკვიდრეობის მიღების 6-თვიანი ვადა და საჯარო რეესტრში რეგისტრაცია',
            body: [
              'გარდაცვალებიდან **ექვსი თვის** განმავლობაში [ნოტარიუსთან](https://notary.ge/eng-2859-succession-proceedings-and-compliance-of-practice-with-law) უნდა შეიტანოთ განცხადება მემკვიდრეობის მიღების შესახებ, რის საფუძველზეც **ნოტარიუსი მემკვიდრეობის მოწმობას გასცემს**, უძრავი ქონების შემთხვევაში კი ამ მოწმობით თქვენი საკუთრება [საჯარო რეესტრში](https://www.napr.gov.ge) უნდა დარეგისტრირდეს.',
            ],
          },
        ],
        faq: {
          title: 'ხშირად დასმული კითხვები',
          items: [
            {
              question: 'რა ხდება, თუ ექვსი თვე გავუშვი?',
              answer: [
                'როგორც წესი, მემკვიდრეობა მიღებულად ითვლება მაშინაც, თუ მემკვიდრემ ქონება **ფაქტობრივად დაიკავა ან მართავს** მას, თუმცა დავის დროს ამის დამტკიცება შესაძლოა არ იყოს მარტივი, ხოლო **საპატიო მიზეზის** არსებობისას სასამართლოს ვადის გაგრძელება შეუძლია.',
              ],
            },
            {
              question: 'შეიძლება მემკვიდრეობაზე უარის თქმა?',
              answer: [
                'კანონი ამის შესაძლებლობას იძლევა, რაც განსაკუთრებით მნიშვნელოვანია მაშინ, როცა **გარდაცვლილს ვალები დარჩა,** ამიტომ გადაწყვეტილებამდე ქონებისა და ვალების სრული ანალიზი უნდა ჩაატაროთ.',
              ],
            },
            {
              question: 'აუცილებელია თუ არა ანდერძის ნოტარიუსთან დამოწმება?',
              answer: [
                'ანდერძი წერილობით უნდა შედგეს და ხელმოწერილი უნდა იყოს, ჩვეულებრივ კი მას ნოტარიუსი ამოწმებს, რადგან დაუმოწმებელი ანდერძის გასაჩივრება გაცილებით ადვილია.',
              ],
            },
            {
              question: 'რა დოკუმენტებია საჭირო?',
              answer: [
                'ჩვეულებრივ საჭიროა გარდაცვალების მოწმობა, ნათესაობის დამადასტურებელი დოკუმენტები, ქონებაზე საკუთრების დოკუმენტები და პირადობის მოწმობა.',
              ],
            },
            {
              question: 'რა ხდება, როცა მემკვიდრეები წილზე ვერ თანხმდებიან?',
              answer: [
                'გაყოფის შესახებ წერილობითი შეთანხმება საუკეთესო გზაა, ხოლო თუ ის ვერ შედგა, საკითხს **სასამართლო გადაწყვეტს,** ამიტომ ადვოკატის ადრეული ჩართვა ხშირად დროსა და ნერვებს გიზოგავთ.',
              ],
            },
          ],
        },
        closingTitle: 'სამემკვიდრეო დავები - GLC Law Company',
        closingNote:
          '**GLC Law Company**-ის ადვოკატები დაგეხმარებიან [საოჯახო და მემკვიდრეობითი სამართლის](/practice-areas/family-law) დავების წარმატებით დასრულებაში, ანდერძის შემოწმებიდან სასამართლოში წარმომადგენლობამდე, ასევე სამემკვიდრეო [უძრავი ქონების](/practice-areas/real-estate-law) რეგისტრაციასა და გარიგებების სამართლებრივ თანხლებაში.\n\nკონსულტაციისთვის დაჯავშნეთ თქვენი ადგილი, იხილეთ [როგორ შევარჩიოთ იურიდიული კომპანია](/blogs/rogor-shevarchioth-iuridiuli-kompania) ან გადაუდებელი აუცილებლობის შემთხვევაში მოგვმართეთ ცხელ ხაზზე: +995 599 27 77 74.',
      },
      ENG: {
        intro:
          'After the death of a loved one, families rarely have the energy to think about property, yet the law sets a deadline for accepting an inheritance, and missing it can grow into a **court dispute that drags on for years.** These matters are governed by the [Civil Code](https://matsne.gov.ge/en/document/view/16426), and below we go through what comes up most often in practice.',
        sections: [
          {
            heading: 'Who gets what',
            statuteRef: 'Civil Code of Georgia - Inheritance Law',
            body: [
              'If the deceased left a **will**, the estate follows it, and without one the heirs are determined by **order of priority** under the law, with **children, the spouse and parents in the first order**, followed by **siblings, grandparents** and **more distant relatives.**',
              'Even with a will, the law reserves a compulsory share for certain close relatives, so the estate cannot always be passed entirely to the person the testator prefers.',
              '**A will certified by a notary is the safer route,** because if the testator\'s own copy is lost or ends up with a third party, the copy deposited with the [**notary**](https://www.notary.ge/geo-1-mtavari) **can easily be restored.**',
            ],
          },
          {
            heading: 'How and when to accept',
            statuteRef: 'Six-Month Acceptance Deadline and Public Registry',
            body: [
              'Within **six months** of the death you need to submit a statement of acceptance to a [notary](https://notary.ge/eng-2859-succession-proceedings-and-compliance-of-practice-with-law), who then issues a **succession certificate confirming your ownership**, and for real estate that certificate is what you take to the [Public Registry](https://www.napr.gov.ge) to have your name entered.',
            ],
          },
        ],
        faq: {
          title: 'Questions and answers',
          items: [
            {
              question: 'What if I miss the six months?',
              answer: [
                'As a rule an heir is also treated as having accepted by **actually taking over or managing** the estate, though this can be hard to prove in a dispute, and a court may extend the deadline where the delay has a **valid reason.**',
              ],
            },
            {
              question: 'Can I refuse an inheritance?',
              answer: [
                'The law allows it, which matters when the **deceased left debts**, so it is worth getting a full picture of assets and liabilities before deciding.',
              ],
            },
            {
              question: 'Does a will have to be notarized?',
              answer: [
                'A will must be in writing and signed, and it is normally certified by a notary, because an uncertified will is far easier to challenge.',
              ],
            },
            {
              question: 'Which documents do I need?',
              answer: [
                'Typically the death certificate, proof of your family relationship, ownership documents for the property and your ID, although the notary will confirm the exact list.',
              ],
            },
            {
              question: 'What if the heirs cannot agree on shares?',
              answer: [
                'A written agreement on division is the best route, and if it fails **the court decides**, so involving a lawyer early often saves time and stress.',
              ],
            },
          ],
        },
        closingTitle: 'Inheritance Cases - GLC Law Company',
        closingNote:
          'The lawyers of **GLC Law Company** handle [family and inheritance law](/practice-areas/family-law) cases from Batumi and assist with both notary procedures and court proceedings, from will verification to courtroom representation and inherited [real estate registration](/practice-areas/real-estate-law).\n\nFor a consultation call +995 599 27 77 74 or read our guide on [how to choose a law firm in Georgia](/blogs/rogor-shevarchioth-iuridiuli-kompania). If you cannot afford a lawyer, contact the [Legal Aid Service](https://www.legalaid.ge). This article is general information, not legal advice.',
      },
      RUS: {
        intro:
          'После смерти близкого человека семьям редко хватает сил думать об имуществе, однако закон устанавливает срок для принятия наследства, и его пропуск может обернуться **судебным спором на долгие годы.** Эти вопросы регулирует [Гражданский кодекс](https://matsne.gov.ge/en/document/view/16426), и ниже мы разберем то, с чем на практике сталкиваются чаще всего.',
        sections: [
          {
            heading: 'Кому что достается',
            statuteRef: 'Гражданский кодекс Грузии - Наследственное право',
            body: [
              'Если умерший оставил **завещание**, имущество переходит согласно его воле, а при отсутствии завещания наследники определяются **по очередям**, установленным законом: **в первую очередь это дети, супруг и родители**, затем **братья и сестры, бабушки и дедушки** и **более дальние родственники.**',
              'Даже при наличии завещания закон закрепляет обязательную долю за некоторыми близкими родственниками, поэтому передать все имущество желаемому лицу удается не всегда.',
              '**Завещание лучше удостоверить у нотариуса,** ведь при утрате собственного экземпляра завещателя экземпляр, хранящийся у [**нотариуса**](https://www.notary.ge/geo-1-mtavari), **можно легко восстановить.**',
            ],
          },
          {
            heading: 'Как и когда принять наследство',
            statuteRef: 'Шестимесячный срок и регистрация в Публичном реестре',
            body: [
              'В течение **шести месяцев** со дня смерти необходимо подать заявление о принятии наследства [нотариусу](https://notary.ge/eng-2859-succession-proceedings-and-compliance-of-practice-with-law), который выдаст **свидетельство о праве на наследство**, а в случае недвижимости с этим свидетельством нужно обратиться в [Публичный реестр](https://www.napr.gov.ge), чтобы зарегистрировать право собственности.',
            ],
          },
        ],
        faq: {
          title: 'Вопросы и ответы',
          items: [
            {
              question: 'Что делать, если я пропустил шесть месяцев?',
              answer: [
                'Как правило, наследство считается принятым и тогда, когда наследник **фактически вступил во владение имуществом или управляет им**, хотя доказать это в споре бывает трудно, а суд при **уважительной причине** может продлить срок.',
              ],
            },
            {
              question: 'Можно ли отказаться от наследства?',
              answer: [
                'Закон это допускает, что особенно важно при наличии **у умершего долгов**, поэтому перед решением стоит получить полную картину активов и обязательств.',
              ],
            },
            {
              question: 'Обязательно ли нотариально удостоверять завещание?',
              answer: [
                'Завещание должно быть составлено письменно и подписано, а обычно его удостоверяет нотариус, поскольку неудостоверенное завещание оспорить гораздо проще.',
              ],
            },
            {
              question: 'Какие документы потребуются?',
              answer: [
                'Как правило, свидетельство о смерти, документы о родстве, документы на право собственности на имущество и удостоверение личности, однако точный перечень уточнит нотариус.',
              ],
            },
            {
              question: 'Что делать, если наследники не могут договориться о долях?',
              answer: [
                'Лучший путь - письменное соглашение о разделе, а если оно не достигнуто, спор **решает суд**, поэтому раннее привлечение адвоката часто экономит время и нервы.',
              ],
            },
          ],
        },
        closingTitle: 'Наследственные споры - GLC Law Company',
        closingNote:
          'Адвокаты **GLC Law Company** ведут дела по [семейному и наследственному праву](/practice-areas/family-law) из Батуми и помогают на каждом этапе, от проверки завещания и нотариальных процедур до представительства в суде и оформления унаследованной [недвижимости](/practice-areas/real-estate-law).\n\nДля консультации звоните по горячей линии: +995 599 27 77 74, либо ознакомьтесь со статьей [как выбрать юридическую компанию](/blogs/rogor-shevarchioth-iuridiuli-kompania). Если нанять адвоката нет возможности, обратитесь в [Службу юридической помощи](https://www.legalaid.ge). Статья носит общий информационный характер и не заменяет консультацию юриста.',
      },
      TUR: {
        intro:
          'Yakınımızı kaybettikten sonra aileler çoğu zaman mal varlığını düşünecek halde olmaz, ancak kanun mirasın kabulü için belirli bir süre koyar ve bu sürenin kaçırılması **yıllarca süren bir mahkeme uyuşmazlığına dönüşebilir.** Bu konuları [Medeni Kanun](https://matsne.gov.ge/en/document/view/16426) düzenler; aşağıda pratikte en sık karşılaşılanları ele alıyoruz.',
        sections: [
          {
            heading: 'Kime ne düşer',
            statuteRef: 'Gürcistan Medeni Kanunu - Miras Hukuku',
            body: [
              'Ölen kişi **vasiyetname** bıraktıysa mal varlığı onun iradesine göre paylaşılır, vasiyetname yoksa mirasçılar kanunla belirlenen **sıralara göre** tespit edilir; **birinci sırada çocuklar, eş ve anne baba**, ardından **kardeşler, büyükanne ve büyükbaba** ile **daha uzak akrabalar** gelir.',
              'Vasiyetname olsa bile kanun bazı yakın akrabalar için saklı pay öngörür, bu yüzden mal varlığının tamamını istenen kişiye bırakmak her zaman mümkün olmaz.',
              '**Vasiyetnamenin noterde onaylanması daha güvenlidir,** çünkü vasiyet edenin kendi nüshası kaybolursa [**notere**](https://www.notary.ge/geo-1-mtavari) **bırakılan nüsha kolayca geri getirilebilir.**',
            ],
          },
          {
            heading: 'Miras nasıl ve ne zaman kabul edilir',
            statuteRef: 'Altı Aylık Başvuru Süresi ve Kamu Sicili Tescili',
            body: [
              'Ölümden itibaren **altı ay** içinde [notere](https://notary.ge/eng-2859-succession-proceedings-and-compliance-of-practice-with-law) mirasın kabulüne dair başvuru yapmanız gerekir; noter **mülkiyetinizi doğrulayan veraset belgesini** düzenler, taşınmaz söz konusuysa bu belgeyle [Kamu Sicili](https://www.napr.gov.ge) kurumuna giderek adınıza tescil yaptırırsınız.',
            ],
          },
        ],
        faq: {
          title: 'Sorular ve cevaplar',
          items: [
            {
              question: 'Altı ayı kaçırırsam ne olur?',
              answer: [
                'Kural olarak mirasçı malı **fiilen devralmışsa veya yönetiyorsa** miras kabul edilmiş sayılır, ancak bir uyuşmazlıkta bunu ispatlamak zor olabilir ve **geçerli bir neden** varsa mahkeme süreyi uzatabilir.',
              ],
            },
            {
              question: 'Mirası reddedebilir miyim?',
              answer: [
                'Kanun buna izin verir; ölenin **borçları varsa** bu özellikle önemlidir, bu yüzden karar vermeden önce mal varlığı ve borçların tam dökümünü görmekte fayda var.',
              ],
            },
            {
              question: 'Vasiyetnamenin noterde onaylanması şart mı?',
              answer: [
                'Vasiyetname yazılı olmalı ve imzalanmalıdır, genellikle de noter tarafından onaylanır, çünkü onaysız bir vasiyetnameye itiraz etmek çok daha kolaydır.',
              ],
            },
            {
              question: 'Hangi belgeler gerekir?',
              answer: [
                'Genellikle ölüm belgesi, akrabalık belgeleri, mal varlığının mülkiyet belgeleri ve kimlik gerekir; kesin listeyi noter size bildirir.',
              ],
            },
            {
              question: 'Mirasçılar paylar konusunda anlaşamazsa ne olur?',
              answer: [
                'En iyi yol yazılı bir paylaşım sözleşmesidir; olmazsa **mahkeme karar verir**, bu yüzden avukatı erken sürece dahil etmek çoğu zaman zaman ve sinir kazandırır.',
              ],
            },
          ],
        },
        closingTitle: 'Miras Davaları - GLC Law Company',
        closingNote:
          "**GLC Law Company** avukatları Batum'dan [aile ve miras hukuku](/practice-areas/family-law) davalarına bakıyor ve vasiyetnamenin incelenmesinden noter işlemlerine, mahkeme temsiline ve miras kalan [gayrimenkullerin tapu tesciline](/practice-areas/real-estate-law) kadar her aşamada destek veriyor.\n\nDanışmak için +995 599 27 77 74 numarasını arayın veya [hukuk şirketi nasıl seçilir](/blogs/rogor-shevarchioth-iuridiuli-kompania) rehberimizi inceleyin. Avukat tutamıyorsanız [Hukuki Yardım Servisi](https://www.legalaid.ge) sayfasına başvurabilirsiniz. Bu yazı genel bilgi niteliğindedir, hukuki tavsiye yerine geçmez.",
      },
    },
  },
  {
    id: 2,
    slug: 'rogor-shevarchioth-iuridiuli-kompania',
    category: 'იურიდიული გზამკვლევი',
    readTime: '6 წთ საკითხავი',
    date: {
      GEO: '2026 წლის სექტემბერი',
      ENG: 'September 2026',
      RUS: 'Сентябрь 2026 г.',
      TUR: 'Eylül 2026',
    },
    title: {
      GEO: 'როგორ შევარჩიოთ იურიდიული კომპანია: სრული გზამკვლევი',
      ENG: 'How to Choose a Law Firm: A Complete Guide',
      RUS: 'Как выбрать юридическую компанию: полное руководство',
      TUR: 'Hukuk Şirketi Nasıl Seçilir: Kapsamlı Rehber',
    },
    seoTitle: {
      GEO: 'როგორ შევარჩიოთ იურიდიული კომპანია: სრული გზამკვლევი | GLC Law Company',
      ENG: 'How to Choose a Law Firm in Georgia: A Complete Guide | GLC Law Company',
      RUS: 'Как выбрать юридическую компанию в Грузии: полное руководство | GLC Law Company',
      TUR: "Gürcistan'da Hukuk Şirketi Nasıl Seçilir: Kapsamlı Rehber | GLC Law Company",
    },
    excerpt: {
      GEO: 'როგორ შევარჩიოთ იურიდიული კომპანია საქართველოში: რას დავაკვირდეთ, რა არის საგანგაშო ნიშანი და რა უნდა ეწეროს ხელშეკრულებაში.',
      ENG: 'How to choose a law firm in Georgia: what to check, which red flags to avoid, and what a service agreement should contain.',
      RUS: 'Как выбрать юридическую компанию в Грузии: на что смотреть, какие тревожные сигналы учитывать и что должен содержать договор.',
      TUR: "Gürcistan'da hukuk şirketi nasıl seçilir: nelere bakmalı, hangi uyarı işaretlerinden kaçınmalı ve hizmet sözleşmesinde neler olmalı.",
    },
    image: glcImg,
    ogImage: '/HERO_GUBE.jpeg',
    alt: 'GLC Law Company office and legal counsel guide on choosing a law firm in Georgia',
    author: {
      name: 'გიორგი გუბელაძე',
      role: {
        GEO: 'უფროსი პარტნიორი, ადვოკატი',
        ENG: 'Senior Partner, Attorney at Law',
        RUS: 'Старший партнер, Адвокат',
        TUR: 'Kıdemli Ortak, Avukat',
      },
      avatar: '/GUBE1.jpeg',
    },
    content: {
      GEO: {
        intro:
          'იურისტს ხშირად მაშინ ვეძებთ, როცა პრობლემა უკვე გვაწუხებს. როდესაც სარჩელი ჩაგბარდებათ, ან თქვენს წინააღმდეგ დაიწყება სისხლის სამართლებრივი დევნა ან ბიზნესს სჭირდება იურიდიული აუდიტი - შესაძლოა უკვე გვიანი იყოს.\n\nნებისმიერ შემთხვევაში, აუცილებელია წინასწარ იცოდეთ, რომელ იურიდიულ კომპანიას მიმართოთ მაშინვე დასახმარებლად.',
        sections: [
          {
            heading: 'როგორ უნდა დაიწყოთ შერჩევა',
            body: [
              'სანამ კომპანიას შეარჩევთ, უნდა იცოდეთ, თუ რისთვის გჭირდებათ იგი. ერთჯერადი და მრავალჯერადი საქმეებისთვის ერთი და იგივე კომპანია ხშირად არ გამოდგება. იურიდიული პრაქტიკა ერთგვაროვანი არ არის.',
              'მაგალითად, სასამართლოში გამოცდილი ადვოკატი სულაც არ არის ხშირად საუკეთესო არჩევანი კორპორაციული საქმეებისათვის, ამიტომ ჯერ უნდა განსაზღვროთ სექტორული გამოცდილება.',
            ],
          },
          {
            heading: 'რას უნდა მიაქციოთ ყურადღება',
            body: [
              'იურიდიული კომპანიის ან კერძო ადვოკატის არჩევისას ყურადღება გაამახვილეთ შემდეგ კრიტერიუმებზე:',
            ],
            listItems: [
              '1) **სექტორული გამოცდილება -** დაადგინეთ, რამდენად აქვს გამოცდილება კომპანიას კონკრეტულად ისეთ საქმეებში, რომელიც თქვენი საქმის იდენტურია, და ვინ იმუშავებს უშუალოდ თქვენს საქმეზე.',
              '2) **სტატუსი -** თუ ადვოკატს ან იურიდიულ კომპანიას არჩევთ, მნიშვნელოვანია მის მიერ დამკვიდრებული სტატუსი და რეგისტრაცია ([ადვოკატთა ასოციაცია](https://www.gcba.org.ge/) და [საჯარო რეესტრი](https://napr.gov.ge/)), რადგან იურიდიულ სფეროში ნდობა და ღირსება ყველაზე მნიშვნელოვანია.',
              '3) **კომუნიკაცია -** თუ თქვენი დამცველი გვიან გპასუხობთ ან ვერ იღებთ მკაფიო განმარტებებს, ეს მნიშვნელოვანი მინუსია და სჯობს სწრაფად ჩაანაცვლოთ კვალიფიციური დამცველით. დამცველთან კომუნიკაცია არ უნდა იყოს ბარიერი, არამედ მარტივი და გასაგები პროცესი.',
            ],
          },
          {
            heading: 'საგანგაშო ნიშნები',
            body: [
              'საკონსულტაციო ეტაპზევე მიაქციეთ ყურადღება რისკის შემცველ სიგნალებს:',
            ],
            listItems: [
              '1) **მაშინვე შეწყვიტეთ კომუნიკაცია, თუ კომპანია ან კერძო ადვოკატი გარანტირებულ შედეგს გპირდებათ.**',
              '2) **მაშინვე შეწყვიტეთ კომუნიკაცია, თუ მომსახურების საფასურს დამატებითი კითხვებისა და საქმის მოცულობის შესწავლის გარეშე გიდგენთ.**',
              '3) **მაშინვე შეწყვიტეთ კომუნიკაცია, თუ დამცველი უდიერად ეპყრობა თქვენს საქმეს ან საფრთხის ქვეშ აყენებს კონფიდენციალურობას.**',
            ],
          },
        ],
        closingTitle: 'დასკვნა - GLC Law Company',
        closingNote:
          '**GLC Law Company** არის საქართველოში, კერძოდ, ბათუმში დაფუძნებული იურიდიული კომპანია, რომელიც ცნობილია პროფესიონალიზმით, ეფექტური წარმომადგენლობით და დიდი გამოცდილებით იურიდიულ სფეროში.\n\nკომპანიას აქვს როგორც ადგილობრივი, ისე საერთაშორისო გამოცდილება და სპეციალიზდება სამართლის ყველა მიმართულებით: [სისხლის სამართალი](/practice-areas/criminal-defense), [ბიზნეს და კორპორაციული სამართალი](/practice-areas/corporate-law), [უძრავი ქონება და სახელშეკრულებო სამართალი](/practice-areas/real-estate-law), [საოჯახო და მემკვიდრეობითი დავები](/practice-areas/family-law) (ასევე იხილეთ გზამკვლევი [მემკვიდრეობის მიღებისა და ანდერძის შესახებ](/blogs/inheritance-and-wills-in-georgia)).\n\nჩვენთვის გადამწყვეტია თქვენი ინტერესების ეფექტურად დაცვა, რადგან თქვენი გამარჯვება ჩვენი გამარჯვებაცაა. ინდივიდუალური სამართლებრივი სტრატეგიით გამარჯვების მოსაპოვებლად დაჯავშნეთ კონსულტაცია ან დაგვიკავშირდით ცხელ ხაზზე: +995 599 27 77 94.',
        faq: {
          title: 'ხშირად დასმული კითხვები',
          items: [
            {
              question: 'რა ღირს იურიდიული მომსახურება საქართველოში?',
              answer: [
                'ერთიანი ტარიფი რა თქმა უნდა არ არსებობს, რადგან ფასი დამოკიდებულია საქმის სირთულეზე, ვადებსა და ანგარიშსწორების მოდელზე (საათობრივი, ფიქსირებული ან აბონენტური).',
              ],
            },
            {
              question: 'რით განსხვავდება იურისტი ადვოკატისგან?',
              answer: [
                'იურისტი ფართო ცნებაა და იურიდიული განათლების მქონე ნებისმიერ სპეციალისტს მოიცავს, ხოლო ადვოკატს ადვოკატის სტატუსი აქვს და [ადვოკატთა ასოციაციის](https://www.gcba.org.ge/) წევრია.',
              ],
            },
            {
              question: 'შემიძლია თუ არა კომპანიის წარსული შედეგების შემოწმება?',
              answer: [
                'კლიენტების საქმეები კონფიდენციალურია, ამიტომ კომპანია ცხადია მათ ვერ გაგიმხელთ. კომპანიის და ადვოკატის სტატუსი, როგორც წესი, საზოგადოებაში ფართოდ არის გავრცელებული და ყველასთვის ხელმისაწვდომია. საჯარო სასამართლო პრაქტიკის გაცნობა ასევე შესაძლებელია [უზენაესი სასამართლოს](https://www.supremecourt.ge/) ვებგვერდზე.',
              ],
            },
            {
              question: 'რა უნდა ეწეროს მომსახურების ხელშეკრულებაში?',
              answer: [
                'მომსახურების მოცულობა, ჰონორარი და გადახდის წესი, ხარჯების განაწილება, ვადები, კონფიდენციალურობა და ხელშეკრულების შეწყვეტის პირობები ([სამოქალაქო კოდექსი](https://matsne.gov.ge/ka/document/view/31702)).',
              ],
            },
            {
              question: 'შემიძლია იურისტის შეცვლა საქმის დაწყების შემდეგ?',
              answer: [
                'როგორც წესი, დიახ, თუმცა უნდა დაიცვათ ხელშეკრულებით გათვალისწინებული შეწყვეტის წესი და აანაზღაუროთ უკვე შესრულებული სამუშაო. ყოფილი ადვოკატი კი ვალდებულია ახალ ადვოკატს საქმის ყოველი მასალა დაუყოვნებლივ გადასცეს.',
              ],
            },
            {
              question: 'დაცულია თუ არა ჩემი ინფორმაცია და კონფიდენციალურობა?',
              answer: [
                'ადვოკატის ერთ-ერთი ყველაზე საყურადღებო პასუხისმგებლობა არის კლიენტის ინფორმაციის კონფიდენციალურად შენახვა, რადგან სხვა შემთხვევაში შესაძლებელია დისციპლინარული სამართალწარმოების დაწყება და გაფრთხილების მიღება, ან ადვოკატის ლიცენზიის შეჩერება ან შეწყვეტა.',
              ],
            },
            {
              question: 'როდის ღირს მუდმივი იურიდიული აუთსორსინგი?',
              answer: [
                'როცა ბიზნესს რეგულარულად სჭირდება ხელშეკრულებები, შრომითი ურთიერთობების მოწესრიგება ან [საგადასახადო](https://www.rs.ge/) შესაბამისობა.',
              ],
            },
          ],
        },
      },
      ENG: {
        intro:
          "Most of us look for a lawyer when the problem is already at the door: a claim has arrived, a contract must be signed tomorrow, or a business is about to launch with a foreign partner. Under that pressure we choose by a friend's recommendation or by the lowest price.\n\nSometimes that works. Sometimes one badly drafted clause costs far more than a good lawyer's fee, so knowing which firm to call in advance makes all the difference.",
        sections: [
          {
            heading: 'Start with your own needs',
            body: [
              'Before you pick a firm, answer two questions: do you need litigation or legal structuring for a business? Is it a one-off matter or ongoing support? Legal practice is not uniform.',
              'A courtroom veteran is not automatically the best choice for a corporate deal, so check sector specialisation first and price second.',
            ],
          },
          {
            heading: 'What to look for',
            body: [
              'When evaluating a law firm or advocate in Georgia, focus on these core standards:',
            ],
            listItems: [
              '1) **Experience in cases like yours -** Ask how many similar matters they have handled and who exactly will work on yours.',
              '2) **Status and registration -** If you are hiring an advocate, confirm membership on the [Georgian Bar Association](https://www.gcba.org.ge/) website, and look up the company in the [public registry](https://napr.gov.ge/).',
              '3) **A written agreement -** Within the [Civil Code](https://matsne.gov.ge/ka/document/view/31702) you are free to agree on scope, fees and deadlines, and all of it should be on paper.',
              '4) **Communication -** A good lawyer does not leave questions unanswered and explains complex points in plain language.',
              "5) **Language and international experience -** If you have a foreign partner or investor, the firm should be able to explain [Georgia's investment environment](https://www.investingeorgia.org/) and local rules clearly in both languages.",
            ],
          },
          {
            heading: 'Red flags',
            body: [
              'Do not overlook clear warning signs during your initial consultation:',
            ],
            listItems: [
              '1) **Stop immediately if a firm or lawyer promises a guaranteed win.** In law there are no guaranteed outcomes, only well-assessed risks.',
              '2) **Stop immediately if fees are quoted without reviewing your documents or asking clarifying questions.** Fees require understanding the scope of work.',
              '3) **Stop immediately if your counsel handles your file carelessly or puts client confidentiality at risk.**',
            ],
          },
          {
            heading: 'Price or value, and the first meeting',
            body: [
              'Fees may be hourly, fixed or a monthly retainer. In every case ask for a written estimate and what it includes and excludes. A cheap lawyer becomes expensive if you later discover a missed procedural deadline, or that the company form chosen is not the best fit for your business (see the [Law on Entrepreneurs](https://matsne.gov.ge/document/view/5230186?publication=12)).',
              'Bring your documents to the first meeting and prepare three questions: which risks does the lawyer see, what options exist, and what does each cost? If the answer is vague and general, you have already learned what working together would look like.',
            ],
          },
        ],
        closingTitle: 'Conclusion - GLC Law Company',
        closingNote:
          '**GLC Law Company** is a law firm founded in Batumi, Georgia, recognized for professionalism, decisive courtroom advocacy, and deep legal experience.\n\nWith both domestic and international practice across [criminal defense](/practice-areas/criminal-defense), [business and corporate law](/practice-areas/corporate-law), [real estate and contract law](/practice-areas/real-estate-law), and [family and inheritance disputes](/practice-areas/family-law) (see also our guide on [inheritance and wills in Georgia](/blogs/inheritance-and-wills-in-georgia)), our team prioritizes protecting your interests because your victory is our victory. At GLC Law Company, the first conversation starts with your goal, not with a price. Call +995 599 27 77 94 to schedule a consultation.',
        faq: {
          title: 'Frequently Asked Questions',
          items: [
            {
              question: 'How much do legal services cost in Georgia?',
              answer: [
                'There is no single tariff. The price depends on the complexity of the matter, deadlines and the billing model (hourly, fixed or retainer). Always ask for a written estimate.',
              ],
            },
            {
              question: 'What is the difference between a lawyer and an advocate?',
              answer: [
                '"Lawyer" is a broad term for any legally trained professional. An advocate holds advocate status and is a member of the [Georgian Bar Association](https://www.gcba.org.ge/). Which one you need depends on the type of case.',
              ],
            },
            {
              question: "Can I check a firm's track record?",
              answer: [
                'Client matters are confidential, so a firm cannot disclose them. Published case law, including on the [Supreme Court](https://www.supremecourt.ge/) website, helps you understand how courts reason in cases like yours.',
              ],
            },
            {
              question: 'What should a service agreement include?',
              answer: [
                'Scope of services, fee and payment terms, allocation of expenses, deadlines, confidentiality and termination conditions.',
              ],
            },
            {
              question: 'Can I change my lawyer after the work has started?',
              answer: [
                'Generally yes, but you must follow the termination terms of the agreement and pay for work already done. The former advocate is obligated to hand over all case materials promptly to the new lawyer.',
              ],
            },
            {
              question: 'Is my information protected?',
              answer: [
                "An advocate's professional secrecy is strictly protected by law, and violations may lead to disciplinary proceedings or suspension of the advocate's license. In any case, write a confidentiality clause into the agreement as well.",
              ],
            },
            {
              question: 'When is ongoing legal outsourcing worth it?',
              answer: [
                'When a business regularly needs contracts, employment matters or [tax](https://www.rs.ge/) compliance. A retainer is then often more predictable than paying for each issue separately.',
              ],
            },
          ],
        },
      },
      RUS: {
        intro:
          'Юриста обычно ищут тогда, когда проблема уже на пороге: пришел иск, завтра нужно подписать договор или бизнес запускается вместе с иностранным партнером. В такой момент выбор делают по совету знакомого или по самой низкой цене.\n\nИногда это срабатывает, а иногда один неудачно составленный пункт обходится гораздо дороже, чем гонорар хорошего юриста. Поэтому важно заранее понимать, к какой юридической компании обратиться за помощью.',
        sections: [
          {
            heading: 'Начните с собственной задачи',
            body: [
              'Прежде чем выбирать компанию, ответьте на два вопроса: вам нужно ведение спора или юридическое оформление бизнеса? Это разовый вопрос или постоянное сопровождение? Юридическая практика неоднородна.',
              'Опытный судебный юрист не всегда лучший выбор для корпоративной сделки, поэтому сначала проверьте отраслевую специализацию и только потом цену.',
            ],
          },
          {
            heading: 'На что обратить внимание',
            body: [
              'При выборе юридической компании или адвоката в Грузии оцените следующие критерии:',
            ],
            listItems: [
              '1) **Опыт в похожих делах -** Спросите, сколько аналогичных дел компания уже вела и кто именно будет работать по вашему делу.',
              '2) **Статус и регистрация -** Если вы нанимаете адвоката, проверьте членство на сайте [Ассоциации адвокатов Грузии](https://www.gcba.org.ge/), а данные компании найдите в [публичном реестре](https://napr.gov.ge/).',
              '3) **Письменный договор -** В рамках [Гражданского кодекса](https://matsne.gov.ge/ka/document/view/31702) вы вправе свободно согласовать объем услуг, гонорар и сроки, но все это должно быть зафиксировано на бумаге.',
              '4) **Коммуникация -** Хороший юрист не оставляет вопросы без ответа и объясняет сложное простым языком.',
              '5) **Язык и международный опыт -** Если у вас иностранный партнер или инвестор, компания должна уметь объяснить [инвестиционную среду Грузии](https://www.investingeorgia.org/) и местные правила на обоих языках.',
            ],
          },
          {
            heading: 'Тревожные сигналы',
            body: [
              'Немедленно прекратите общение или проявите максимальную осторожность в следующих случаях:',
            ],
            listItems: [
              '1) **Если вам обещают гарантированный результат.** В праве не бывает гарантированных побед, бывает только грамотно оцененный риск.',
              '2) **Если стоимость называют без изучения документов и уточняющих вопросов.**',
              '3) **Если защитник небрежно относится к вашему делу или ставит под угрозу конфиденциальность.**',
            ],
          },
          {
            heading: 'Цена или ценность и первая встреча',
            body: [
              'Гонорар может быть почасовым, фиксированным или в виде ежемесячной абонентской платы. В любом случае запросите письменную смету и уточните, что в нее входит, а что нет. Дешевый юрист обходится дорого, если позже выясняется, что пропущен процессуальный срок или выбрана неподходящая организационно-правовая форма (см. [Закон о предпринимателях](https://matsne.gov.ge/document/view/5230186?publication=12)).',
              'Возьмите на консультацию документы и подготовьте три вопроса: какие риски видит юрист, какие есть варианты и сколько стоит каждый. Если ответ получился общим и расплывчатым, вы уже поняли, какое сотрудничество вас ждет.',
            ],
          },
        ],
        closingTitle: 'Заключение - GLC Law Company',
        closingNote:
          '**GLC Law Company** - юридическая компания, основанная в Батуми, известная профессионализмом, результативным представительством и многолетним опытом.\n\nКомпания обладает как местной, так и международной практикой во всех ключевых отраслях права: [уголовное право](/practice-areas/criminal-defense), [корпоративное и бизнес-право](/practice-areas/corporate-law), [недвижимость и договорное право](/practice-areas/real-estate-law), а также [семейное и наследственное право](/practice-areas/family-law) (см. также статью о [наследстве и завещании в Грузии](/blogs/inheritance-and-wills-in-georgia)). В GLC Law Company первую беседу мы начинаем с вашей цели, а не с цены. Для консультации звоните по горячей линии: +995 599 27 77 94.',
        faq: {
          title: 'Часто задаваемые вопросы',
          items: [
            {
              question: 'Сколько стоят юридические услуги в Грузии?',
              answer: [
                'Единого тарифа нет. Цена зависит от сложности дела, сроков и модели оплаты (почасовая, фиксированная или абонентская). Запросите письменную смету.',
              ],
            },
            {
              question: 'Чем юрист отличается от адвоката?',
              answer: [
                '"Юрист" - широкое понятие, охватывающее любого специалиста с юридическим образованием. Адвокат имеет статус адвоката и состоит в [Ассоциации адвокатов Грузии](https://www.gcba.org.ge/). Кто нужен вам, зависит от типа дела.',
              ],
            },
            {
              question: 'Можно ли проверить прошлые результаты компании?',
              answer: [
                'Дела клиентов конфиденциальны, поэтому компания не вправе их раскрывать. Опубликованная судебная практика, в том числе на сайте [Верховного суда](https://www.supremecourt.ge/), поможет понять, как суды рассуждают по похожим делам.',
              ],
            },
            {
              question: 'Что должен содержать договор на юридические услуги?',
              answer: [
                'Объем услуг, гонорар и порядок оплаты, распределение расходов, сроки, конфиденциальность и условия расторжения.',
              ],
            },
            {
              question: 'Можно ли сменить юриста после начала работы?',
              answer: [
                'Как правило, да, но нужно соблюсти порядок расторжения, предусмотренный договором, и оплатить уже выполненную работу. Бывший адвокат обязан незамедлительно передать все материалы дела новому адвокату.',
              ],
            },
            {
              question: 'Защищена ли моя информация?',
              answer: [
                'Профессиональная тайна адвоката защищена законом, а ее нарушение влечет дисциплинарную ответственность вплоть до приостановления или прекращения лицензии. Условие о конфиденциальности также стоит закрепить в договоре.',
              ],
            },
            {
              question: 'Когда выгоден постоянный юридический аутсорсинг?',
              answer: [
                'Когда бизнесу регулярно нужны договоры, кадровое оформление или [налоговое](https://www.rs.ge/) соответствие. Тогда абонентская модель часто предсказуемее, чем оплата каждого вопроса отдельно.',
              ],
            },
          ],
        },
      },
      TUR: {
        intro:
          "Avukatı çoğu zaman sorun kapıya dayandığında ararız: dava dilekçesi geldi, sözleşme yarın imzalanacak ya da iş yabancı bir ortakla başlıyor. Böyle anlarda seçimi ya bir tanıdığın tavsiyesine ya da en düşük fiyata göre yaparız.\n\nBazen işe yarar; bazen de kötü yazılmış tek bir madde, iyi bir avukatın ücretinden çok daha pahalıya patlar. Bu nedenle ihtiyaç anında hangi hukuk şirketine başvuracağınızı önceden bilmeniz gerekir.",
        sections: [
          {
            heading: 'Önce kendi ihtiyacınızı belirleyin',
            body: [
              'Bir şirket seçmeden önce iki soruyu yanıtlayın: Dava takibine mi yoksa işinizin hukuki yapılandırmasına mı ihtiyacınız var? Tek seferlik bir konu mu, sürekli destek mi? Hukuk pratiği tek tip değildir.',
              'Mahkemede deneyimli bir avukat, kurumsal bir işlem için otomatik olarak en iyi seçim sayılmaz; bu yüzden önce sektörel uzmanlığa, sonra fiyata bakın.',
            ],
          },
          {
            heading: 'Nelere dikkat etmelisiniz',
            body: [
              'Gürcistan’da bir hukuk şirketi veya avukat seçerken şu temel kriterleri kontrol edin:',
            ],
            listItems: [
              '1) **Benzer işlerdeki deneyim -** Kaç benzer dosya yürüttüklerini ve sizin dosyanızda tam olarak kimin çalışacağını sorun.',
              '2) **Statü ve kayıt -** Bir avukat tutuyorsanız üyeliği [Gürcistan Barolar Birliği](https://www.gcba.org.ge/) sitesinden doğrulayın; şirket bilgilerini ise [kamu sicilinde](https://napr.gov.ge/) arayın.',
              '3) **Yazılı sözleşme -** [Medeni Kanun](https://matsne.gov.ge/ka/document/view/31702) çerçevesinde hizmetin kapsamı, ücret ve süreler üzerinde serbestçe anlaşabilirsiniz; ancak hepsi yazılı olmalıdır.',
              '4) **İletişim -** İyi bir avukat soruları yanıtsız bırakmaz ve karmaşık konuları sade bir dille anlatır.',
              "5) **Dil ve uluslararası deneyim -** Yabancı bir ortağınız ya da yatırımcınız varsa şirket, [Gürcistan'ın yatırım ortamını](https://www.investingeorgia.org/) ve yerel kuralları iki dilde açıklayabilmelidir.",
            ],
          },
          {
            heading: 'Kırmızı bayraklar',
            body: [
              'Görüşme sırasında aşağıdaki uyarı işaretlerinden biriyle karşılaşırsanız iletişimi hemen durdurun:',
            ],
            listItems: [
              '1) **Garantili sonuç vaat ediliyorsa iletişimi hemen kesin.** Hukukta garantili galibiyet yoktur; yalnızca iyi değerlendirilmiş risk vardır.',
              '2) **Belgeleriniz incelenmeden ve kapsam değerlendirilmeden ücret belirleniyorsa dikkatli olun.**',
              '3) **Dosyanıza özensiz yaklaşılıyor veya gizliliğiniz riske atılıyorsa hemen başka bir uzmanla çalışın.**',
            ],
          },
          {
            heading: 'Fiyat mı, değer mi ve ilk görüşme',
            body: [
              'Ücret saatlik, sabit ya da aylık abonelik şeklinde olabilir. Her durumda yazılı bir maliyet tahmini isteyin ve nelerin dahil, nelerin hariç olduğunu öğrenin. Ucuz avukat, sonradan usul süresinin kaçırıldığı ya da işinize uygun olmayan bir şirket türünün seçildiği anlaşılırsa pahalıya mal olur ([Girişimciler Kanunu](https://matsne.gov.ge/document/view/5230186?publication=12)).',
              'Görüşmeye belgelerinizi götürün ve üç soru hazırlayın: avukat hangi riskleri görüyor, hangi seçenekler var ve her birinin maliyeti ne? Yanıt genel ve belirsizse, nasıl bir iş birliğinin sizi beklediğini zaten görmüşsünüzdür.',
            ],
          },
        ],
        closingTitle: 'Sonuç - GLC Law Company',
        closingNote:
          "**GLC Law Company**, Gürcistan'ın Batum şehrinde kurulmuş olup profesyonelliği, etkili temsili ve köklü hukuk deneyimiyle tanınmaktadır.\n\n[Ceza hukuku](/practice-areas/criminal-defense), [şirketler ve iş hukuku](/practice-areas/corporate-law), [gayrimenkul ve sözleşme hukuku](/practice-areas/real-estate-law) ile [aile ve miras hukuku](/practice-areas/family-law) dahil tüm temel alanlarda yerel ve uluslararası deneyime sahip olan ekibimiz (ayrıca [Gürcistan'da miras ve vasiyetname](/blogs/inheritance-and-wills-in-georgia) rehberimize bakabilirsiniz), başarınızı kendi başarısı olarak görür. İlk görüşmeye fiyatla değil, sizin hedefinizle başlıyoruz. Danışmak için +995 599 27 77 94 numarasını arayın.",
        faq: {
          title: 'Sıkça Sorulan Sorular',
          items: [
            {
              question: "Gürcistan'da hukuki hizmetlerin maliyeti nedir?",
              answer: [
                'Tek bir tarife yoktur. Fiyat, işin karmaşıklığına, sürelere ve ücretlendirme modeline (saatlik, sabit veya abonelik) bağlıdır. Yazılı bir maliyet tahmini isteyin.',
              ],
            },
            {
              question: 'Hukukçu ile avukat arasındaki fark nedir?',
              answer: [
                '"Hukukçu", hukuk eğitimi almış herkesi kapsayan geniş bir kavramdır. Avukat ise avukatlık statüsüne sahiptir ve [Gürcistan Barolar Birliği](https://www.gcba.org.ge/) üyesidir. Hangisine ihtiyacınız olduğu davanın türüne bağlıdır.',
              ],
            },
            {
              question: 'Bir şirketin geçmiş sonuçlarını kontrol edebilir miyim?',
              answer: [
                'Müvekkil dosyaları gizlidir, bu nedenle şirket bunları paylaşamaz. [Yargıtay](https://www.supremecourt.ge/) sitesi dahil yayımlanmış mahkeme içtihatları, mahkemelerin benzer davalarda nasıl değerlendirme yaptığını anlamanıza yardımcı olur.',
              ],
            },
            {
              question: 'Hizmet sözleşmesinde neler yer almalı?',
              answer: [
                'Hizmetin kapsamı, ücret ve ödeme şekli, masrafların paylaşımı, süreler, gizlilik ve sözleşmenin sona erme koşulları.',
              ],
            },
            {
              question: 'İş başladıktan sonra avukatımı değiştirebilir miyim?',
              answer: [
                'Genellikle evet; ancak sözleşmedeki fesih usulüne uymanız ve yapılmış işin bedelini ödemeniz gerekir. Önceki avukat, dosya belgelerini gecikmeksizin yeni avukata devretmekle yükümlüdür.',
              ],
            },
            {
              question: 'Bilgilerim korunuyor mu?',
              answer: [
                'Avukatın mesleki sırrı kanunla korunur ve ihlali disiplin soruşturmasına veya ruhsatın askıya alınmasına yol açabilir. Her durumda gizlilik şartını sözleşmeye de yazdırın.',
              ],
            },
            {
              question: 'Sürekli hukuki dış kaynak kullanımı ne zaman mantıklıdır?',
              answer: [
                'İşletmenizin düzenli olarak sözleşmelere, iş ilişkilerinin düzenlenmesine veya [vergi](https://www.rs.ge/) uyumuna ihtiyacı olduğunda. Bu durumda abonelik modeli, her konuyu ayrı ödemekten çoğu zaman daha öngörülebilirdir.',
              ],
            },
          ],
        },
      },
    },
  },
  {
    id: 3,
    slug: 'drug-offences-in-georgia',
    category: 'სისხლის სამართალი',
    readTime: '6 წთ საკითხავი',
    date: {
      GEO: '2025 წლის ივლისი',
      ENG: 'July 2025',
      RUS: 'Июль 2025 г.',
      TUR: 'Temmuz 2025',
    },
    title: {
      GEO: 'ნარკოდანაშაული საქართველოში: რა უნდა ვიცოდეთ ქართულ კანონმდებლობაზე',
      ENG: 'Drug Offences in Georgia: What You Should Know About Georgian Law',
      RUS: 'Наркопреступления в Грузии: что нужно знать о грузинском законодательстве',
      TUR: "Gürcistan'da Uyuşturucu Suçları: Gürcü Hukuku Hakkında Bilmeniz Gerekenler",
    },
    seoTitle: {
      GEO: 'ნარკოდანაშაული საქართველოში: სსკ 260 და 273 მუხლები | GLC Law Company',
      ENG: 'Drug Offences in Georgia: Articles 260 & 273 Guide | GLC Law Company',
      RUS: 'Наркопреступления в Грузии: статьи 260 и 273 УК | GLC Law Company',
      TUR: "Gürcistan'da Uyuşturucu Suçları: 260 ve 273. Maddeler | GLC Law Company",
    },
    excerpt: {
      GEO: 'ნარკოტიკებთან დაკავშირებული საქმეები ხშირად ერთი შემოწმებით, ტესტით ან პატარა პაკეტით იწყება. გაიგეთ, სად გადის ზღვარი 260-ე და 273-ე მუხლებს შორის და რა შეიცვალა 2025 წელს.',
      ENG: 'Drug cases in Georgia often start with one police check, one test, or a small packet. Learn where the line sits under Articles 260 and 273 and what changed in 2025.',
      RUS: 'Дела о наркотиках в Грузии часто начинаются с одной проверки или теста. Узнайте о статьях 260 и 273 УК Грузии и об ужесточении закона в 2025 году.',
      TUR: "Gürcistan'da uyuşturucu davaları çoğu zaman tek bir kontrol veya testle başlar. 260. ve 273. maddeler arasındaki sınırı ve 2025 yılı değişikliklerini öğrenin.",
    },
    image: sisImg,
    ogImage: '/criminalhero.png',
    alt: 'Criminal law legal defense analysis on drug offences legislation in Georgia',
    author: {
      name: 'გიორგი გუბელაძე',
      role: {
        GEO: 'უფროსი პარტნიორი, ადვოკატი',
        ENG: 'Senior Partner, Attorney at Law',
        RUS: 'Старший партнер, Адвокат',
        TUR: 'Kıdemli Ortak, Avukat',
      },
      avatar: '/GUBE1.jpeg',
    },
    content: {
      GEO: {
        intro:
          'ნარკოტიკებთან დაკავშირებული საქმეები ხშირად დიდი ბრალდებით კი არა, ერთი შემოწმებით, ერთი ტესტით ან ჯიბეში ნაპოვნი პატარა პაკეტით იწყება. 2025 წელს [სისხლის სამართლის კოდექსში](https://matsne.gov.ge/ka/document/view/16426) შეტანილმა ცვლილებებმა ნარკოდანაშაულები კიდევ უფრო გაამკაცრა.',
        sections: [
          {
            heading: 'სად გადის ზღვარი',
            statuteRef: 'სსკ მუხლი 260 და მუხლი 273',
            body: [
              'ნარკოდანაშაულებთან დაკავშირებით ყველაზე აქტუალურია **260-ე** და **273-ე** მუხლები. თავის მხრივ, სასჯელი სამ რამეზეა დამოკიდებული:',
            ],
            listItems: [
              '1) **რა ნივთიერებაა?**',
              '2) **რამდენია?**',
              '3) **რისთვის ინახება?**',
            ],
            bodyAfterList: [
              'თითოეული ნივთიერებისთვის კანონი ოდენობას გრამებში ადგენს, ზოგი მძიმე ნარკოტიკისთვის კი უმცირესი ოდენობაც საკმარისია სისხლისსამართლებრივი პასუხისმგებლობისთვის.',
              'ჩვენს პრაქტიკაში ბევრია შემთხვევა, როდესაც პროკურატურამ ადამიანს ნივთიერების პირადი მოხმარებისათვის გასაღების ბრალდება წაუყენა.',
              'ეს ორი უკანასკნელი კი რადიკალურად სხვადასხვა რამეა.',
              'გასაღებად ითვლება ნებისმიერი გზით სხვისთვის გადაცემა და სასჯელი ძალიან მძიმეა, დამამძიმებელ გარემოებებში საერთოდ უვადო თავისუფლების აღკვეთამდეც კი ადის.',
            ],
          },
          {
            heading: 'რა შეიცვალა 2025 წელს',
            statuteRef: '2025 წლის 1 ივნისის და 2 ივლისის საკანონმდებლო ცვლილებები',
            body: [
              '[2 ივლისის ცვლილებით](https://matsne.gov.ge/ka/document/view/6560604/0) კანაფი და მარიხუანა სხვა ნარკოტიკების გვერდით დადგა.',
              '[მათი შეძენა, შენახვა, დამზადება და გასაღება ახლა ზოგადი წესით ისჯება](https://civil.ge/?p=689664).',
              'ამავე წლის 1 ივნისიდან კი [მოხმარების დადასტურება ან ნარკოლოგიურ შემოწმებაზე უარი სამი წლით მართვის უფლების ჩამორთმევას იწვევს](https://jam-news.net/ge/marikhuanis-da-kanafis-regulacia/).',
            ],
          },
        ],
        faq: {
          title: 'ხშირად დასმული შეკითხვები',
          items: [
            {
              question: 'რა მემუქრება, თუ პირველად დამაკავებენ მოხმარებისთვის?',
              answer: [
                'როგორც წესი, ადმინისტრაციული სახდელი და არა სისხლისსამართლებრივი პასუხისმგებლობა.',
                'მაგრამ თუ იმავე ქმედებას ერთი წლის განმავლობაში გაიმეორებთ, ის უკვე დანაშაულია.',
                '2025 წელს ამასთან დაკავშირებით შეიცვალა [ადმინისტრაციულ სამართალდარღვევათა კოდექსიც](https://www.matsne.gov.ge/ka/document/view/6560332).',
              ],
            },
            {
              question: 'შეიძლება ნარკოლოგიურ შემოწმებაზე უარის თქმა?',
              answer: [
                'პოლიციის კანონიერი მოთხოვნისას უარი **დადასტურებულ მოხმარებასთან უთანაბრდება** და შედეგიც მძიმეა. ამიტომ ჯერ იკითხეთ, რა საფუძვლით გთხოვენ შემოწმებას, შემდეგ დაუყოვნებლივ მოგვმართეთ დახმარებისათვის.',
              ],
            },
            {
              question: 'რა შეზღუდვები მოჰყვება ძირითად სასჯელს?',
              answer: [
                'ძირითადი სასჯელის გარდა შეიძლება შეგეზღუდოთ მართვის უფლება, მუშაობა საჯარო სამსახურში, საგანმანათლებლო, სამედიცინო და ფარმაცევტულ სფეროში, იარაღის ფლობა.',
                'სასამართლოს სავალდებულო მკურნალობის დანიშვნაც შეუძლია.',
              ],
            },
            {
              question: 'მარიხუანის მოხმარება ახლა დანაშაულია?',
              answer: [
                'პარლამენტში განაცხადეს, რომ [მოხმარების წესები უცვლელია](https://civil.ge/?p=689664). თუმცა შეძენა და შენახვა, რაც მოხმარებას თითქმის აუცილებლად უსწრებს, ახლა ზოგადი წესით ისჯება, ამიტომ ზღვარი თითქმის არ არსებობს.',
                'კონკრეტული ქმედების კვალიფიკაცია გარემოებებზეა დამოკიდებული, ამიტომ ნებისმიერ შემთხვევაში დაგვიკავშირდით კონსულტაციისთვის.',
              ],
            },
          ],
        },
        closingNote:
          '**GLC Law Company**-ის იურიდიული გუნდი [სისხლის სამართლის დაცვის](/practice-areas/criminal-defense) საქმეებს ათწლეულებია უძღვება. ჩვენი გამოცდილება და პრაქტიკა არის თქვენი წარმატების გასაღები. გაეცანით ასევე ჩვენს [სასამართლო პრაქტიკის გამამართლებელ შედეგს](/blogs/grave-bodily-harm-charge-defendant-released) და გზამკვლევს, [როგორ შევარჩიოთ სწორი იურიდიული კომპანია](/blogs/rogor-shevarchioth-iuridiuli-kompania).',
      },
      ENG: {
        intro:
          'Drug cases in Georgia rarely begin with a dramatic accusation. More often it is one police check, one test, or a small packet found in a pocket. That is why it pays to know where the line is drawn before you need to. Amendments to the [Criminal Code](https://matsne.gov.ge/en/document/view/16426) in summer 2025 made an already strict picture stricter.',
        sections: [
          {
            heading: 'Where the line is drawn',
            statuteRef: 'Criminal Code, Articles 260 and 273',
            body: [
              'The core rules sit in **Articles 260 and 273**. Punishment depends on three things:',
            ],
            listItems: [
              '1) **Which substance is it?**',
              '2) **How much is involved?**',
              '3) **What was it kept for?**',
            ],
            bodyAfterList: [
              'The law sets quantities in grams for each substance, and for some hard drugs even a tiny amount is enough for criminal liability.',
              'In our practice, prosecutors frequently bring sale charges even in cases involving a substance kept for personal use. Possession for personal use and sale are entirely different acts.',
              'Sale means handing a substance to anyone in any way, including leaving it in a hiding spot for pickup, and it carries the heaviest penalties, up to life imprisonment in aggravated cases.',
            ],
          },
          {
            heading: 'What changed in 2025',
            statuteRef: 'Amendments of 1 June and 2 July 2025',
            body: [
              'The [amendment of 2 July](https://matsne.gov.ge/ka/document/view/6560604/0) put cannabis and marijuana alongside other drugs: [buying, keeping, producing and selling them is now punished under the general rules](https://civil.ge/?p=689664).',
              'And since 1 June, [a confirmed positive test, or refusing a drug test, costs you your driving licence for three years](https://jam-news.net/ge/marikhuanis-da-kanafis-regulacia/).',
            ],
          },
        ],
        faq: {
          title: 'Questions and answers',
          items: [
            {
              question: 'What happens if I am detained for personal use for the first time?',
              answer: [
                'As a rule, an administrative penalty rather than a criminal case.',
                'But repeating the same act within a year makes it a crime. The [Code of Administrative Offences](https://www.matsne.gov.ge/ka/document/view/6560332) was also amended in 2025.',
              ],
            },
            {
              question: 'Can I refuse a drug test?',
              answer: [
                'When the police request is lawful, **refusing is treated the same as a confirmed positive**, with the same consequences. So first ask on what grounds you are being tested, and call a lawyer immediately.',
              ],
            },
            {
              question: 'What restrictions follow a conviction?',
              answer: [
                'Besides the main sentence, you may lose the right to drive, to work in the civil service, education, healthcare and pharmacy, and to own weapons.',
                'The court can also order mandatory treatment.',
              ],
            },
            {
              question: 'Is cannabis use now a crime?',
              answer: [
                'Parliament said [the rules on consumption are unchanged](https://civil.ge/?p=689664). But buying and keeping it, which almost always comes before use, is now punished under the general rules, so the line is very thin.',
                'How an act is classified depends on the circumstances, so talk to a lawyer before giving a statement or signing a protocol.',
              ],
            },
          ],
        },
        closingNote:
          'The lawyers of **GLC Law Company** handle [criminal defense cases](/practice-areas/criminal-defense) from Batumi and Tbilisi. The key is to have a lawyer from the first minutes of detention. For a consultation call +995 599 27 77 74. You can also review our [recent courtroom acquittal outcome](/blogs/grave-bodily-harm-charge-defendant-released) and our guide on [how to choose the right law firm in Georgia](/blogs/rogor-shevarchioth-iuridiuli-kompania). If you cannot afford a lawyer, contact the [Legal Aid Service](https://www.legalaid.ge). This article is general information, not legal advice.',
      },
      RUS: {
        intro:
          'Дела о наркотиках в Грузии редко начинаются с громкого обвинения. Чаще это одна проверка, один тест или небольшой сверток в кармане. Поэтому границу лучше знать заранее. Поправки к [Уголовному кодексу](https://matsne.gov.ge/en/document/view/16426), принятые летом 2025 года, сделали и без того жесткую картину еще жестче.',
        sections: [
          {
            heading: 'Где проходит граница',
            statuteRef: 'УК Грузии, статьи 260 и 273',
            body: [
              'Основные правила содержатся в **статьях 260 и 273**. Наказание зависит от трех факторов:',
            ],
            listItems: [
              '1) **Какое это вещество?**',
              '2) **В каком количестве?**',
              '3) **Для чего оно хранится?**',
            ],
            bodyAfterList: [
              'Закон устанавливает количества в граммах для каждого вещества, а для некоторых тяжелых наркотиков уголовная ответственность наступает даже при минимальном количестве.',
              'В нашей практике немало случаев, когда обвинение предъявлялось за сбыт при хранении для личного потребления. Хранение для личного потребления и сбыт - принципиально разные деяния.',
              'Сбытом считается передача вещества другому лицу любым способом, в том числе через "закладку", и наказание за него самое строгое, вплоть до пожизненного лишения свободы при отягчающих обстоятельствах.',
            ],
          },
          {
            heading: 'Что изменилось в 2025 году',
            statuteRef: 'Поправки от 1 июня и 2 июля 2025 года',
            body: [
              '[Поправка от 2 июля](https://matsne.gov.ge/ka/document/view/6560604/0) поставила каннабис и марихуану в один ряд с другими наркотиками: [их приобретение, хранение, изготовление и сбыт теперь наказываются по общим правилам](https://civil.ge/?p=689664).',
              'А с 1 июня [подтвержденное употребление или отказ от наркологической проверки влечет лишение водительских прав на три года](https://jam-news.net/ge/marikhuanis-da-kanafis-regulacia/).',
            ],
          },
        ],
        faq: {
          title: 'Вопросы и ответы',
          items: [
            {
              question: 'Что грозит, если меня впервые задержат за употребление?',
              answer: [
                'Как правило, административное взыскание, а не уголовное дело.',
                'Но если в течение года вы повторите то же деяние, оно станет преступлением. В 2025 году изменился и [Кодекс об административных правонарушениях](https://www.matsne.gov.ge/ka/document/view/6560332).',
              ],
            },
            {
              question: 'Можно ли отказаться от наркологической проверки?',
              answer: [
                'При законном требовании полиции **отказ приравнивается к подтвержденному употреблению**, и последствия те же. Поэтому сначала спросите, на каком основании вас просят пройти проверку, и сразу позвоните адвокату.',
              ],
            },
            {
              question: 'Какие ограничения следуют за приговором?',
              answer: [
                'Помимо основного наказания могут ограничить право управлять транспортом, работать на госслужбе, в образовании, медицине и фармацевтике, владеть оружием.',
                'Суд также может назначить лечение.',
              ],
            },
            {
              question: 'Является ли употребление марихуаны теперь преступлением?',
              answer: [
                'В парламенте заявили, что [правила об употреблении не менялись](https://civil.ge/?p=689664). Но приобретение и хранение, которые почти всегда предшествуют употреблению, теперь наказываются по общим правилам, так что грань очень тонкая.',
                'Квалификация зависит от обстоятельств, поэтому сначала поговорите с адвокатом, а потом давайте показания или подписывайте протокол.',
              ],
            },
          ],
        },
        closingNote:
          'Адвокаты **GLC Law Company** ведут [уголовные дела](/practice-areas/criminal-defense) в Батуми и Тбилиси. Главное - пригласить адвоката с первых минут задержания. Для консультации звоните: +995 599 27 77 74. Также ознакомьтесь с нашей публикацией об [освобождении подсудимого в зале суда](/blogs/grave-bodily-harm-charge-defendant-released) и руководством, [как выбрать юридическую компанию в Грузии](/blogs/rogor-shevarchioth-iuridiuli-kompania). Если нанять адвоката нет возможности, обратитесь в [Службу юридической помощи](https://www.legalaid.ge). Статья носит общий информационный характер и не заменяет консультацию юриста.',
      },
      TUR: {
        intro:
          "Gürcistan'da uyuşturucu davaları nadiren büyük bir suçlamayla başlar. Çoğu zaman tek bir kontrol, tek bir test ya da cebinizde bulunan küçük bir paket yeter. Bu yüzden sınırın nerede çizildiğini önceden bilmekte fayda var. 2025 yazında [Ceza Kanunu](https://matsne.gov.ge/en/document/view/16426)'nda yapılan değişiklikler, zaten sıkı olan tabloyu daha da sertleştirdi.",
        sections: [
          {
            heading: 'Sınır nerede çiziliyor',
            statuteRef: 'Gürcistan Ceza Kanunu, 260. ve 273. Maddeler',
            body: [
              'Temel kurallar **260. ve 273. maddelerde** yer alır. Ceza üç şeye bağlıdır:',
            ],
            listItems: [
              '1) **Maddenin türü nedir?**',
              '2) **Miktarı ne kadardır?**',
              '3) **Ne amaçla bulundurulmaktadır?**',
            ],
            bodyAfterList: [
              'Kanun her madde için miktarı gram cinsinden belirler; bazı ağır uyuşturucularda en küçük miktar bile cezai sorumluluk için yeterlidir.',
              'Uygulamamızda kişisel kullanım amacıyla bulundurulan maddeler için satış suçlaması yöneltilen pek çok dosya bulunmaktadır. Kişisel kullanım amacıyla bulundurma ile satış tamamen farklı fiillerdir.',
              'Satış, maddeyi başkasına herhangi bir yolla vermek demektir; gizli bir noktaya bırakmak da buna dahildir. En ağır ceza bunun için öngörülür ve ağırlaştırıcı hallerde ömür boyu hapse kadar çıkar.',
            ],
          },
          {
            heading: "2025'te ne değişti",
            statuteRef: '1 Haziran ve 2 Temmuz 2025 Değişiklikleri',
            body: [
              '[2 Temmuz tarihli değişiklik](https://matsne.gov.ge/ka/document/view/6560604/0) kenevir ve marihuanayı diğer uyuşturucularla aynı sıraya koydu: [bunların satın alınması, bulundurulması, üretilmesi ve satılması artık genel kurallara göre cezalandırılıyor](https://civil.ge/?p=689664).',
              '1 Haziran itibarıyla da [kullanımın doğrulanması ya da uyuşturucu testinin reddi, ehliyetin üç yıl süreyle alınmasına yol açıyor](https://jam-news.net/ge/marikhuanis-da-kanafis-regulacia/).',
            ],
          },
        ],
        faq: {
          title: 'Sıkça sorulan sorular',
          items: [
            {
              question: 'İlk kez kullanım nedeniyle gözaltına alınırsam ne olur?',
              answer: [
                'Kural olarak ceza davası değil, idari yaptırım uygulanır.',
                'Ancak bir yıl içinde aynı fiili tekrarlarsanız artık suç sayılır. 2025 yılında [İdari Suçlar Kanunu](https://www.matsne.gov.ge/ka/document/view/6560332) da değişti.',
              ],
            },
            {
              question: 'Uyuşturucu testini reddedebilir miyim?',
              answer: [
                'Polisin yasal talebi karşısında **ret, kullanımın doğrulanmasıyla aynı sayılır** ve sonuçlar aynıdır. Bu yüzden önce testin hangi gerekçeyle istendiğini sorun ve hemen bir avukat arayın.',
              ],
            },
            {
              question: 'Mahkumiyetten sonra hangi kısıtlamalar gelir?',
              answer: [
                'Asıl cezaya ek olarak araç kullanma, kamu görevi, eğitim, sağlık ve eczacılık alanlarında çalışma ile silah bulundurma hakları kısıtlanabilir.',
                'Mahkeme tedavi de kararlaştırabilir.',
              ],
            },
            {
              question: 'Kenevir kullanımı artık suç mu?',
              answer: [
                'Parlamentoda [tüketime ilişkin kuralların değişmediği](https://civil.ge/?p=689664) belirtildi. Ancak kullanımdan neredeyse her zaman önce gelen satın alma ve bulundurma artık genel kurallara göre cezalandırılıyor; yani sınır çok ince.',
                'Fiilin nasıl nitelendirileceği somut duruma bağlıdır, bu yüzden ifade vermeden ya da tutanak imzalamadan önce bir avukatla konuşun.',
              ],
            },
          ],
        },
        closingNote:
          "**GLC Law Company** avukatları [ceza hukuku ve dava savunması](/practice-areas/criminal-defense) alanında Batum ve Tiflis'te hizmet vermektedir. En önemlisi, gözaltının ilk dakikalarından itibaren yanınızda bir avukat olmasıdır. Danışmak için +995 599 27 77 74 numarasını arayın. Ayrıca [mahkeme salonundan tahliye edilen sanık haberimizi](/blogs/grave-bodily-harm-charge-defendant-released) ve [Gürcistan'da doğru hukuk bürosu seçme rehberimizi](/blogs/rogor-shevarchioth-iuridiuli-kompania) inceleyebilirsiniz. Avukat tutamıyorsanız [Hukuki Yardım Servisi](https://www.legalaid.ge) sayfasına başvurabilirsiniz. Bu yazı genel bilgi niteliğindedir, hukuki tavsiye yerine geçmez.",
      },
    },
  },
  {
    id: 4,
    slug: 'grave-bodily-harm-charge-defendant-released',
    category: 'სისხლის სამართალი',
    readTime: '4 წთ საკითხავი',
    publishedDate: '2026-11-26',
    schemaType: 'NewsArticle',
    date: {
      GEO: '2026 წლის ნოემბერი',
      ENG: 'November 2026',
      RUS: 'Ноябрь 2026 г.',
      TUR: 'Kasım 2026',
    },
    title: {
      GEO: 'ჯანმრთელობის განზრახ მძიმე დაზიანებაზე ბრალდებული ოთხთვიანი პატიმრობის შემდეგ სასამართლო დარბაზიდან გათავისუფლდა',
      ENG: 'Defendant Charged With Intentional Grave Bodily Harm Walks Out of Court After Four Months in Detention',
      RUS: 'Обвиняемого в умышленном тяжком вреде здоровью освободили из зала суда после четырёх месяцев под стражей',
      TUR: 'Kasten Ağır Yaralama ile Suçlanan Sanık, Dört Aylık Tutukluluğun Ardından Duruşma Salonundan Serbest Bırakıldı',
    },
    seoTitle: {
      GEO: 'ჯანმრთელობის მძიმე დაზიანება: ბრალდებული გათავისუფლდა | GLC Law Company',
      ENG: 'Grave Bodily Harm Charge: Defendant Released From Court | GLC Law Company',
      RUS: 'Тяжкий вред здоровью: обвиняемый освобождён из зала суда | GLC Law Company',
      TUR: 'Kasten Ağır Yaralama: Sanık Duruşma Salonundan Serbest Bırakıldı | GLC Law Company',
    },
    excerpt: {
      GEO: 'ოთხთვიანი პატიმრობის შემდეგ ჯანმრთელობის განზრახ მძიმე დაზიანებაზე ბრალდებული პირი დარბაზიდან გათავისუფლდა. რა გადაწყვიტა საქმის შედეგი და რას უნდა მიექცეს ყურადღება ბრალდებისას.',
      ENG: 'After four months in pretrial detention, a defendant charged with intentional grave bodily harm was released from the courtroom. See what decided the case outcome.',
      RUS: 'После четырёх месяцев под стражей обвиняемый в умышленном тяжком вреде здоровью был освобождён из зала суда. Что определило исход дела и на что обратить внимание защите.',
      TUR: 'Dört aylık tutukluluğun ardından kasten ağır yaralama ile suçlanan sanık duruşma salonundan serbest bırakıldı. Davanın sonucunu belirleyen unsurlar ve savunma süreci.',
    },
    image: '/CRIM.jpg',
    ogImage: '/CRIM.jpg',
    fallbackImage: '/criminalhero.png',
    alt: 'Courtroom defense and release after four months in detention - GLC Law Company Criminal Defense',
    author: {
      name: 'გიორგი გუბელაძე',
      role: {
        GEO: 'უფროსი პარტნიორი, ადვოკატი',
        ENG: 'Senior Partner, Attorney at Law',
        RUS: 'Старший партнер, Адвокат',
        TUR: 'Kıdemli Ortak, Avukat',
      },
      avatar: '/GUBE1.jpeg',
    },
    content: {
      GEO: {
        intro:
          'ჯანმრთელობის განზრახ მძიმე დაზიანების მუხლით ბრალდებული პირი, რომელსაც ბრალდების დადგენილების მიხედვით **ოთხიდან შვიდ წლამდე თავისუფლების აღკვეთა ემუქრებოდა,** ოთხთვიანი პატიმრობის შემდეგ GLC Law Company-ის დახმარებით **სასამართლო დარბაზიდან გათავისუფლდა.**\n\nადვოკატ გიორგი გუბელაძის ცნობით, გადაწყვეტილების გამოცხადებისას დარბაზში ტაში გაისმა, ბრალდებულს კი სასამართლოსთან ოჯახი და ახლობლები ელოდნენ.',
        sections: [
          {
            heading: 'რა იყო ბრალდება და რა ემუქრებოდა პირს',
            statuteRef: 'საქართველოს სისხლის სამართლის კოდექსი, მუხლი 117',
            body: [
              'ბრალდება [სისხლის სამართლის კოდექსის](https://matsne.gov.ge/ka/document/view/16426) იმ მუხლს ემყარებოდა, რომელიც **ჯანმრთელობის განზრახ მძიმე დაზიანებას სჯის,** და დადგენილების თანახმად სასჯელის ზომა ოთხიდან შვიდ წლამდე თავისუფლების აღკვეთას შეადგენდა, ხოლო ბრალდებული მთელი ეს დრო, ოთხი თვის განმავლობაში, პატიმრობაში იმყოფებოდა.',
            ],
          },
          {
            heading: 'რამ განსაზღვრა საქმის შედეგი',
            statuteRef: 'მტკიცებულებათა შეფასება და ფაქტობრივი წინაპირობა',
            body: [
              'ადვოკატის შეფასებით, საქმეში გადამწყვეტი აღმოჩნდა მომხდარის წინაპირობა, ანუ ის, რაც დაზიანებას წინ უსწრებდა, და დაცვის მხარე ამ გარემოებებს თანმიმდევრულად მტკიცებულებებით ადასტურებდა მაშინაც, როცა დარბაზი ბრალდებულის მიმართ თავიდან უარყოფითად იყო განწყობილი. ჩვენი წამყვანი ადვოკატის თქმით, ეს იყო საქმე, სადაც კანონი და მორალი ერთმანეთს დაეჯახა და ბოლოს სამართლიანობამ გაიმარჯვა.',
              'გაეცანით ასევე ჩვენს [სისხლის სამართლის დაცვის პრაქტიკას](/practice-areas/criminal-defense) და წაიკითხეთ ჩვენი პრაქტიკული გზამკვლევი [ნარკოდანაშაულის საქმეებზე საქართველოში](/blogs/drug-offences-in-georgia).',
            ],
          },
        ],
        faq: {
          title: 'ხშირად დასმული კითხვები',
          items: [
            {
              question: 'რას ნიშნავს ჯანმრთელობის განზრახ მძიმე დაზიანება?',
              answer: [
                'ეს სისხლის სამართლის კოდექსით გათვალისწინებული დანაშაულია, სადაც კვალიფიკაციას დაზიანების სიმძიმის და განზრახვის არსებობა განსაზღვრავს, ამიტომ პრაქტიკაში გადამწყვეტია სასამართლო-სამედიცინო ექსპერტიზის დასკვნა და საქმის კონკრეტული გარემოებები.',
              ],
            },
            {
              question: 'რატომ აქვს მნიშვნელობა მომხდარის წინაპირობას?',
              answer: [
                'ერთი და იგივე ქმედება სხვადასხვაგვარად შეიძლება შეფასდეს იმის მიხედვით, რა მოხდა მანამდე, მაგალითად, როცა პირი თავდასხმისგან იცავდა თავს, ამიტომ სასამართლო ქმედებას მთლიანი კონტექსტის გათვალისწინებით აფასებს.',
              ],
            },
            {
              question: 'როგორ აგროვებს ადვოკატი მტკიცებულებებს?',
              answer: [
                'დაცვის მხარე ეძებს მოწმეებს, ვიდეოჩანაწერებს, სამედიცინო დოკუმენტაციას და სხვა მასალას, რომელიც ბრალდების ვერსიას უპირისპირდება, და რაც უფრო ადრე ჩაერთვება ადვოკატი, მით უფრო დიდია შანსი, რომ მტკიცებულება არ დაიკარგოს.',
              ],
            },
            {
              question: 'შეიძლება თუ არა პატიმრობიდან პირის გამოყვანა?',
              answer: [
                'პატიმრობა აღკვეთის ყველაზე მკაცრი ღონისძიებაა და მისი კანონიერება სასამართლოში შეიძლება გასაჩივრდეს ან მოთხოვნილ იქნეს შედარებით მსუბუქი აღკვეთის ღონისძიების გამოყენება პატიმრობის ნაცვლად. ზუსტ პროცედურასა და ვადებს [სისხლის სამართლის საპროცესო კოდექსი](https://matsne.gov.ge/ka/document/view/90034) ადგენს.',
              ],
            },
          ],
        },
        closingNote:
          '**GLC Law Company** ბათუმში დაფუძნებული წამყვანი იურიდიული კომპანიაა, რომელსაც [სისხლის სამართლის მიმართულებით](/practice-areas/criminal-defense) ათწლეულების გამოცდილება გააჩნია.\n\nთუ თქვენ ან თქვენს ახლობელს ბრალი წაგიყენეს, დაგვირეკეთ ცხელ ხაზზე: +995 599 27 77 94, ან იხილეთ ჩვენი წინა სტატია [ნარკოდანაშაულზე საქართველოში](/blogs/drug-offences-in-georgia).',
        statutorySummary:
          'წინამდებარე მასალა ატარებს ზოგად საინფორმაციო ხასიათს და არ წარმოადგენს ინდივიდუალურ იურიდიულ კონსულტაციას. თითოეული სისხლის სამართლის საქმე უნიკალურია და წარსული შედეგი არ განსაზღვრავს მომავალი საქმის შედეგს. სტატიაში მხარეთა ვინაობა და პერსონალური დეტალები დაფარულია.',
      },
      ENG: {
        intro:
          'A defendant charged with intentional grave bodily harm, who faced four to seven years in prison under the indictment, was released from the courtroom after four months in pretrial detention with the legal defense of **GLC Law Company**.\n\nAccording to defence lawyer Giorgi Gubeladze, applause broke out in the hall when the decision was announced, and the defendant’s family and relatives were waiting outside the court.',
        sections: [
          {
            heading: 'What the charge was and what was at stake',
            statuteRef: 'Criminal Code of Georgia, Article 117',
            body: [
              'The charge rested on the article of the [Criminal Code](https://matsne.gov.ge/en/document/view/16426) that punishes intentional grave bodily harm, and under the indictment the sentence ranged from four to seven years of imprisonment, while the defendant had spent all of those four months in custody.',
            ],
          },
          {
            heading: 'What decided the outcome',
            statuteRef: 'Evidentiary Context & Defense Strategy',
            body: [
              'In the lawyer’s assessment, the decisive factor was what had happened before the injury, and the defence consistently backed those circumstances with evidence even though the courtroom was initially hostile toward the defendant. As the lawyer puts it, this was a case where law and morality collide, and in the end justice prevailed.',
              'Explore our [Criminal Law & Defense Advocacy](/practice-areas/criminal-defense) practice or read our guide on [Drug Offences in Georgia](/blogs/drug-offences-in-georgia).',
            ],
          },
        ],
        faq: {
          title: 'Questions and answers',
          items: [
            {
              question: 'What does intentional grave bodily harm mean?',
              answer: [
                'It is an offence under the Criminal Code where the classification depends on the seriousness of the injury and on whether intent was present, which is why the forensic medical expert’s conclusion and the circumstances of the case weigh so heavily in practice.',
              ],
            },
            {
              question: 'Why does the background of the incident matter?',
              answer: [
                'The same act can be assessed differently depending on what came before it, for example when a person was defending himself against an attack, so the court looks at the whole context.',
              ],
            },
            {
              question: 'How does a defence lawyer gather evidence?',
              answer: [
                'The defence looks for witnesses, video recordings, medical records and other material that challenges the prosecution’s version, and the earlier a lawyer gets involved, the better the chance that evidence is not lost.',
              ],
            },
            {
              question: 'Can pretrial detention be challenged?',
              answer: [
                'Detention is the strictest preventive measure and its lawfulness can be challenged in court, with the exact procedure and time limits set by the [Criminal Procedure Code](https://matsne.gov.ge/en/document/view/90034), while the right to liberty is also protected by [Article 5 of the European Convention on Human Rights](https://www.echr.coe.int/documents/d/echr/convention_eng).',
              ],
            },
          ],
        },
        closingNote:
          '**GLC Law Company** handles [criminal defense cases](/practice-areas/criminal-defense) from Batumi and Tbilisi. If you or someone close to you has been charged, call +995 599 27 77 94, or contact the [Legal Aid Service](https://www.legalaid.ge). You can also review our previous criminal law analysis on [drug offences in Georgia](/blogs/drug-offences-in-georgia).',
        statutorySummary:
          'This text is informational and is not individual legal advice; every case is different and a past result does not determine a future one. Party identities and case details remain confidential.',
      },
      RUS: {
        intro:
          'Обвиняемого в умышленном причинении тяжкого вреда здоровью, которому по постановлению о привлечении в качестве обвиняемого грозило от четырёх до семи лет лишения свободы, освободили из зала суда после четырёх месяцев содержания под стражей при защите **GLC Law Company**.\n\nПо словам адвоката Гиорги Губеладзе, при оглашении решения в зале раздались аплодисменты, а у здания суда обвиняемого ждали семья и родственники.',
        sections: [
          {
            heading: 'В чём обвиняли и что грозило',
            statuteRef: 'Уголовный кодекс Грузии, статья 117',
            body: [
              'Обвинение основывалось на статье [Уголовного кодекса](https://matsne.gov.ge/en/document/view/16426), предусматривающей наказание за умышленное причинение тяжкого вреда здоровью, и по постановлению мера наказания составляла от четырёх до семи лет лишения свободы, при этом все эти четыре месяца обвиняемый провёл под стражей.',
            ],
          },
          {
            heading: 'Что определило исход дела',
            statuteRef: 'Оценка доказательств и предыстория дела',
            body: [
              'По оценке адвоката, решающую роль сыграла предыстория случившегося, то есть то, что предшествовало повреждению, и сторона защиты последовательно подтверждала эти обстоятельства доказательствами, хотя поначалу зал был настроен по отношению к обвиняемому негативно. По словам адвоката, это было дело, в котором закон и мораль сталкиваются, и в конце концов победила справедливость.',
              'Подробнее о нашей практике по [уголовному праву и защите в суде](/practice-areas/criminal-defense), а также в предыдущей публикации о [наркопреступлениях в Грузии](/blogs/drug-offences-in-georgia).',
            ],
          },
        ],
        faq: {
          title: 'Вопросы и ответы',
          items: [
            {
              question: 'Что означает умышленное причинение тяжкого вреда здоровью?',
              answer: [
                'Это преступление по Уголовному кодексу, квалификация которого зависит от тяжести повреждения и от наличия умысла, поэтому на практике так важны заключение судебно-медицинской экспертизы и обстоятельства дела.',
              ],
            },
            {
              question: 'Почему важна предыстория события?',
              answer: [
                'Одно и то же деяние может оцениваться по-разному в зависимости от того, что ему предшествовало, например когда человек защищался от нападения, поэтому суд рассматривает весь контекст.',
              ],
            },
            {
              question: 'Как защитник собирает доказательства?',
              answer: [
                'Защита ищет свидетелей, видеозаписи, медицинские документы и другие материалы, опровергающие версию обвинения, и чем раньше подключается адвокат, тем выше шанс, что доказательства не будут утрачены.',
              ],
            },
            {
              question: 'Можно ли обжаловать заключение под стражу?',
              answer: [
                'Заключение под стражу является самой строгой мерой пресечения, и его законность можно оспорить в суде, при этом точный порядок и сроки определяет [Уголовно-процессуальный кодекс](https://matsne.gov.ge/en/document/view/90034), а право на свободу защищает и [статья 5 Европейской конвенции по правам человека](https://www.echr.coe.int/documents/d/echr/convention_eng).',
              ],
            },
          ],
        },
        closingNote:
          'Юридическая компания **GLC Law Company** ведёт [уголовные дела](/practice-areas/criminal-defense) из Батуми и Тбилиси. Если обвинение предъявлено вам или вашему близкому, звоните: +995 599 27 77 94, или обратитесь в [Службу юридической помощи](https://www.legalaid.ge). Также ознакомьтесь с нашей статьёй о [наркопреступлениях в Грузии](/blogs/drug-offences-in-georgia).',
        statutorySummary:
          'Текст носит информационный характер и не заменяет индивидуальную юридическую консультацию, результат каждого дела уникален, а прошлый результат не определяет будущий. Имена сторон и детали дела не разглашаются.',
      },
      TUR: {
        intro:
          'İddianameye göre dört ila yedi yıl hapis cezasıyla karşı karşıya olan ve kasten ağır yaralama suçlamasıyla yargılanan sanık, **GLC Law Company** savunmasıyla dört aylık tutukluluğun ardından duruşma salonundan serbest bırakıldı.\n\nAvukat Giorgi Gubeladze’nin aktardığına göre karar açıklanırken salonda alkış koptu, mahkeme önünde ise sanığın ailesi ve yakınları onu bekliyordu.',
        sections: [
          {
            heading: 'Suçlama neydi ve ne risk altındaydı',
            statuteRef: 'Gürcistan Ceza Kanunu, 117. Madde',
            body: [
              'Suçlama, kasten ağır yaralamayı cezalandıran [Ceza Kanunu](https://matsne.gov.ge/en/document/view/16426) maddesine dayanıyordu ve iddianameye göre ceza dört ile yedi yıl hapis arasındaydı, sanık ise bu dört ayın tamamını tutuklu geçirdi.',
            ],
          },
          {
            heading: 'Sonucu ne belirledi',
            statuteRef: 'Delillerin Değerlendirilmesi ve Olayın Arka Planı',
            body: [
              'Avukatın değerlendirmesine göre davada belirleyici olan, yaralanmadan önce yaşananlardı ve savunma, salon başlangıçta sanığa karşı olumsuz bir tutum sergilese de bu koşulları delillerle tutarlı biçimde ortaya koydu. Avukata göre bu, hukukla ahlakın çarpıştığı bir davaydı ve sonunda adalet galip geldi.',
              '[Ceza Hukuku ve Dava Savunması](/practice-areas/criminal-defense) sayfamızı ve [Gürcistan’da Uyuşturucu Suçları](/blogs/drug-offences-in-georgia) başlıklı önceki makalemizi de inceleyebilirsiniz.',
            ],
          },
        ],
        faq: {
          title: 'Sıkça sorulan sorular',
          items: [
            {
              question: 'Kasten ağır yaralama ne anlama gelir?',
              answer: [
                'Ceza Kanunu’nda düzenlenen bu suçta nitelendirmeyi yaralanmanın ağırlığı ile kastın bulunup bulunmadığı belirler, bu yüzden uygulamada adli tıp raporu ve olayın koşulları büyük önem taşır.',
              ],
            },
            {
              question: 'Olayın arka planı neden önemlidir?',
              answer: [
                'Aynı fiil, öncesinde yaşananlara göre farklı değerlendirilebilir, örneğin bir kişi saldırıdan kendini koruyorsa, bu nedenle mahkeme olayı bütün bağlamıyla ele alır.',
              ],
            },
            {
              question: 'Savunma avukatı delilleri nasıl toplar?',
              answer: [
                'Savunma; tanıkları, kamera kayıtlarını, tıbbi belgeleri ve iddia makamının anlatımına karşı çıkan diğer malzemeyi arar, avukat ne kadar erken devreye girerse delillerin kaybolma ihtimali o kadar azalır.',
              ],
            },
            {
              question: 'Tutukluluğa itiraz edilebilir mi?',
              answer: [
                'Tutuklama en ağır koruma tedbiridir ve hukuka uygunluğu mahkemede tartışılabilir, kesin usul ve süreleri [Ceza Muhakemesi Kanunu](https://matsne.gov.ge/en/document/view/90034) belirler, özgürlük hakkını ise [Avrupa İnsan Hakları Sözleşmesi’nin 5. maddesi](https://www.echr.coe.int/documents/d/echr/convention_eng) da korur.',
              ],
            },
          ],
        },
        closingNote:
          '**GLC Law Company** [ceza davalarına](/practice-areas/criminal-defense) Batum ve Tiflis’ten bakıyor. Siz ya da yakınınız hakkında suçlama yöneltildiyse +995 599 27 77 94 numarasını arayın veya [Hukuki Yardım Servisi](https://www.legalaid.ge)’ne başvurun. Ayrıca [Gürcistan’da uyuşturucu suçları](/blogs/drug-offences-in-georgia) rehberimize göz atabilirsiniz.',
        statutorySummary:
          'Bu yazı bilgilendirme amaçlıdır ve bireysel hukuki tavsiye yerine geçmez, her davanın sonucu farklıdır ve geçmiş sonuç gelecekteki sonucu belirlemez. Tarafların kimlikleri ve dava detayları gizli tutulmuştur.',
      },
    },
  },
  {
    id: 5,
    slug: 'ai-deepfake-nudes-criminal-liability',
    category: 'სისხლის სამართალი',
    readTime: '6 წთ საკითხავი',
    date: {
      GEO: '2026 წლის 6 დეკემბერი',
      ENG: '6 December 2026',
      RUS: '6 декабря 2026 г.',
      TUR: '6 Aralık 2026',
    },
    title: {
      GEO: 'AI დიპფეიქ ნუდები: როდის ხდება ყალბი სურათი რეალური დანაშაული?',
      ENG: 'AI Deepfake Nudes: When Does Creating a Fake Image Become a Real Crime?',
      RUS: 'ИИ-дипфейки с обнажением: когда поддельное изображение становится реальным преступлением?',
      TUR: 'Yapay Zekâ Deepfake Nude: Sahte Görüntü Ne Zaman Gerçek Bir Suç Olur?',
    },
    seoTitle: {
      GEO: 'AI დიპფეიქ ნუდები: როდის ხდება ყალბი სურათი დანაშაული | GLC Law Company',
      ENG: 'AI Deepfake Nudes: When Is a Fake Image a Crime? | GLC Law Company',
      RUS: 'ИИ-дипфейки с обнажением: когда подделка — преступление | GLC Law Company',
      TUR: 'Yapay Zekâ Deepfake Nude: Sahte Görüntü Ne Zaman Suç? | GLC Law Company',
    },
    excerpt: {
      GEO: 'დანაშაულია თუ არა AI დიპფეიქ ნუდის შექმნა და გავრცელება? საქართველოს სისხლის სამართალი, ევროკავშირის AI აქტის აკრძალვა და ტრანსსასაზღვრო პასუხისმგებლობა.',
      ENG: 'Is creating or sharing an AI deepfake nude a crime? Georgian criminal law, the EU AI Act ban in force since 2 December 2026, and cross-border liability.',
      RUS: 'Преступно ли создавать или распространять ИИ-дипфейк с обнажением? Уголовное право Грузии, запрет по AI Act с 2 декабря 2026 года и трансграничная ответственность.',
      TUR: 'Yapay zekâ deepfake nude üretmek veya paylaşmak suç mu? Gürcistan ceza hukuku, 2 Aralık 2026’dan beri geçerli AI Act yasağı ve sınır ötesi sorumluluk.',
    },
    image: '/F.jpg',
    ogImage: '/F.jpg',
    fallbackImage: '/criminalhero.png',
    publishedDate: '2026-12-06',
    schemaType: 'BlogPosting',
    alt: 'AI დიპფეიქ ნუდები და სისხლისსამართლებრივი პასუხისმგებლობა საქართველოსა და ევროკავშირში — GLC Law Company',
    localizedAlt: {
      GEO: 'AI დიპფეიქ ნუდები და სისხლისსამართლებრივი პასუხისმგებლობა საქართველოსა და ევროკავშირში — GLC Law Company',
      ENG: 'AI deepfake nudes and criminal liability under Georgian and European Union law — GLC Law Company',
      RUS: 'ИИ-дипфейки с обнажением и уголовная ответственность по праву Грузии и ЕС — GLC Law Company',
      TUR: 'Yapay zekâ deepfake nude ve Gürcistan ile AB hukukunda cezai sorumluluk — GLC Law Company',
    },
    author: {
      name: 'გიორგი გუბელაძე',
      role: {
        GEO: 'სისხლის სამართლის ადვოკატი & მმართველი პარტნიორი',
        ENG: 'Criminal Defense Attorney & Managing Partner',
        RUS: 'Адвокат по уголовным делам и управляющий партнёр',
        TUR: 'Ceza Avukatı & Yönetici Ortak',
      },
      avatar: '/GUBE1.jpeg',
    },
    content: {
      GEO: {
        intro:
          'წარმოიდგინეთ, რომ ერთ მზიან დილას იღვიძებთ, თავს ენერგიულად და კარგად გრძნობთ, თან ყავას მიირთმევთ და საყვარელი მუსიკით ტკბებით, თუმცა უცბად ტელეფონს ხსნით და აღმოაჩენთ, **თუ როგორ ვრცელდება მასიურად თქვენი** [**შიშველი დიპფეიქ ფოტოები**](https://www.justice.gov/usao-edny/pr/two-individuals-arrested-publishing-ai-deepfake-pornography-violation-take-it-down-act) **მთელს ინტერნეტში.**\n\nამის მსხვერპლი დღესდღეობით უკვე [ბევრი ადამიანი გახდა](https://www.niassembly.gov.uk/globalassets/documents/raise/publications/2017-2022/2022/justice/0122.pdf), მით უფრო ის, ვინც სოციალურ ქსელებში საკუთარ ფოტოებს აქვეყნებს ხოლმე.\n\n**დღეს უკვე თავისუფლად შესაძლებელია დამნაშავემ თქვენი ნებისმიერი ფოტო გადმოწეროს და ხელოვნური ინტელექტით დააგენერიროს საკმარისად დამაჯერებელი ყალბი ფოტო, რომელიც შესაძლოა დაშანტაჟების მიზნით იყოს გამოყენებული.**\n\nამ საფრთხისგან წინასწარ დაზღვეული არავინ არის, შესაბამისად, **მნიშვნელოვანია წინასწარ იცოდეთ რა არის თქვენი უფლებები და როგორ შეგიძლიათ** [**დაიცვათ**](https://www.resemble.ai/learn/laws-and-regulations) **თავი აღნიშნული შანტაჟისა და დამცირებისაგან.**',
        sections: [
          {
            heading: 'ახალი რეალობა: როგორ იქმნება AI დიპფეიქ ნუდები',
            statuteRef: 'გენერაციული AI და სინთეზური მასალის სამართლებრივი ბუნება',
            body: [
              '[+18 დიპფეიქები](https://www.jurist.org/news/2026/05/us-federal-trade-commission-warns-12-nudify-websites-to-comply-with-take-it-down-act/) იქმნება [გენერაციული მოდელებით](https://openai.com/index/generative-models/), რომლებიც რეალური ადამიანის სახეს სინთეზურ ინტიმურ გამოსახულებაზე ათავსებს. ხშირად მისი გენერირებისათვის ადამიანის ერთი ფოტოც საკმარისია. სწორედ ამ მიზნით არსებობს ე.წ. [**„ნუდიფიკაციის“ აპლიკაციები**](https://commission.europa.eu/news-and-media/news/ai-act-ban-nudification-apps-starts-applying-2026-12-02_en), რომლებიც პროცესს ტექნიკური ცოდნის არმქონე მომხმარებლებს უმარტივებს და საშუალებას აძლევს **ერთი ფოტოთი და პრომპტით დიპფეიქი დააგენერიროს.**',
              'ეს განსაკუთრებულ სამართლებრივ პრობლემას ქმნის, რადგან [თანხმობის გარეშე ინტიმური გამოსახულებების](https://consumer.ftc.gov/articles/image-based-abuse-what-know-and-do) გავრცელების ტრადიციული დანაშაულები, მათ შორის ის, რასაც ხშირად [**„+18 შურისძიებას“**](https://ir.lawnet.fordham.edu/cgi/viewcontent.cgi?article=5640&context=flr) უწოდებენ, გულისხმობს რეალურ ჩანაწერს, რომელიც მოპოვებულია ან გავრცელებულია.',
              'დიპფეიქი [პირადი ცხოვრების სივრცეში](https://ora.ox.ac.uk/objects/uuid:2eac4c02-3e4c-4553-bb43-e3584a72ff1c/files/sjd472z87f) შეჭრას არ გულისხმობს, თუმცა ზიანი მაინც დგება. აღნიშნულს იწვევს ის, რომ დაგენერირებული ფოტო/ვიდეო შესაძლოა იყოს ძალიან რეალისტური, [იდენტიფიცირებადი](https://rainn.org/recommendations-for-legislators/ncii-deepfakes/) და მასიურად გავრცელებადი.',
              '[ევროპის საბჭოს](https://merlin.obs.coe.int/article/10083) მიერ გამოქვეყნებული [დოკუმენტი](https://rm.coe.int/cdpc-aicl-2026-02-discussion-paper-deepfakes-2775-1074-9970-v-1/48802ab5ea) **ინტიმურ კონტენტსა და** [**ბავშვთა სექსუალური ძალადობის**](https://www.europarl.europa.eu/stoa/en/document/EPRS_ATA(2021)690046) **მასალას დიპფეიქების ყველაზე გავრცელებულ კრიმინალურ ინსტრუმენტად ასახელებს.**',
            ],
          },
          {
            heading: 'როდის ხდება ყალბი გამოსახულება დანაშაული?',
            statuteRef: 'ქმედების 4 სამართლებრივი კატეგორია',
            body: [
              'პასუხი დამოკიდებულია არა მხოლოდ ქმედებაზე, არამედ ტექნოლოგიაზეც. აუცილებელია გაიმიჯნოს ეს 4 სიტუაცია:',
            ],
            listItems: [
              '**შექმნა —** [დიპფეიქის პირადი გამოყენებისთვის](https://www.gov.uk/government/news/government-crackdown-on-explicit-deepfakes) დამზადება ყველაზე რთული შემთხვევაა. ბევრი სისტემა მას დამოუკიდებლად არ სჯის, ხოლო [ევროკავშირის](https://eur-lex.europa.eu/legal-content/EN-BG/ALL/?uri=CELEX:32024L1385) [სისხლისსამართლებრივი დირექტივა](https://eur-lex.europa.eu/eli/dir/2024/1385) მასალის საჯაროდ ხელმისაწვდომად გახდომაზეა ორიენტირებული.',
              '**გამოქვეყნება და გავრცელება —** კანონმდებელთა უმეტესობა ზღვარს სწორედ აქ ავლებს, რადგან ღირსებისშემლახავი მასალა და შესაბამისად [ზიანი](https://www.qmul.ac.uk/law/news/2025/items/deepfakes-and-the-law-why-britain-needs-stronger-protections-against-technology-facilitated-abuse.html) მაშინ წარმოიშობა, როცა სხვები ამ გამოსახულებას ხედავენ.',
              '**მუქარა და გამოძალვა —** დიპფეიქის გავრცელებით დაშინება ან/და ამ მუქარით ფულის გამოძალვა ან რაიმე სხვა მოქმედების შესრულება — [**მუქარის, იძულებისა და გამოძალვის შემადგენლობას**](https://www.justice.gov/usao-sdin/pr/fbi-and-partners-issue-national-public-safety-alert-sextortion-schemes) აკმაყოფილებს იმის მიუხედავად, **რეალურია თუ არა სურათი.**',
              '**არასრულწლოვნები —** ბავშვთა სექსუალური გამოსახულებები ცალკე და [უფრო მკაცრი წესებით რეგულირდება.](https://www.regulation-ai.eu/en/articles/article-5/)',
            ],
          },
          {
            heading: 'საერთაშორისო სამართლებრივი პასუხი',
            statuteRef: 'Regulation (EU) 2026/1744 • AI Act • Directive (EU) 2024/1385 • ECHR Art. 8',
            body: [
              'ევროკავშირი ორი მიმართულებით მოქმედებს:',
              '**პირველი ინსტრუმენტებს ეხება —** რეგლამენტმა [(EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng), **„ციფრულმა ომნიბუსმა AI-ზე“**, AI აქტის მე-5 მუხლის 1-ელ პუნქტს (ba) და (bb) ქვეპუნქტები დაუმატა.',
              '2026 წლის 2 დეკემბრიდან ის კრძალავს ისეთი ხელოვნური ინტელექტის (AI) სისტემის ბაზარზე განთავსებას, ექსპლუატაციაში გაშვებას ან გამოყენებას, რომელიც **აგენერირებს ან ცვლის იდენტიფიცირებადი ადამიანის ინტიმური ადგილების ან აშკარად სექსუალური აქტივობის რეალისტურ გამოსახულებას, ვიდეოს ან აუდიოს ამ ადამიანის აშკარა თანხმობის გარეშე** (იხილეთ [რეგლამენტი (EU) 2026/1744](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202601744)).',
              '[კომისიის](https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply) ცნობით, აკრძალვას ეროვნული ორგანოები და ხელოვნური ინტელექტის ოფისი ახორციელებენ, ჯარიმა კი 35 მილიონ ევრომდე ან მსოფლიო წლიური ბრუნვის 7%-მდეა.',
              'თავის მხრივ აღსანიშნავია, რომ [ციფრული სერვისების აქტის](https://digital-strategy.ec.europa.eu/en/policies/digital-services-act) (DSA) საფუძველზე ინფორმაციის მოთხოვნები გაეგზავნათ [Google Play](https://play.google.com/store/games?hl=en)-ს, [Apple App Store](https://www.apple.com/app-store/)-ს, [Google Search](https://www.euronews.com/2026/12/02/a-first-step-or-a-cure-all-how-effective-will-the-eus-nudification-ban-actually-be)-სა და [Meta](https://www.meta.com/)-ს.',
              '**მეორე მიმართულება სისხლის სამართალშია —** [დირექტივა (EU) 2024/1385](https://eur-lex.europa.eu/eli/dir/2024/1385) წევრ სახელმწიფოებს ავალდებულებს, **დასჯადად გამოაცხადონ ინტიმური ან მანიპულირებული მასალის თანხმობის გარეშე გაზიარება, დიპფეიქების ჩათვლით.** ამ დირექტივის [ტრანსპოზიციის ვადა 2027 წლის 14 ივნისია.](https://www.resemble.ai/laws-and-regulations/eu-cyberviolence-directive-directive-20241385)',
              'ყურადსაღებია, რომ [ადამიანის უფლებათა ევროპულმა სასამართლომ](https://www.echr.coe.int/) საქმეში [M.Ș.D. v. Romania](https://hudoc.echr.coe.int/eng?i=001-238271) (2024) **კონვენციის მე-8 მუხლის დარღვევა დაადგინა**, რადგან **სისხლისსამართლებრივი ჩარჩო ქალს მისი ინტიმური ფოტოების თანხმობის გარეშე გავრცელებისგან არ იცავდა.**',
              'ამ შემთხვევაში საქმე რეალურ გამოსახულებებს ეხებოდა, თუმცა ეს უკანასკნელი შესაძლოა გამოყენებულ იქნეს დიპფეიქის გავრცელების შემთხვევაში სამართლებრივ არგუმენტად, როგორც დამხმარე იურიდიული პრაქტიკა.',
            ],
          },
          {
            heading: 'რას ითვალისწინებს საქართველოს კანონმდებლობა?',
            statuteRef: 'საქართველოს სისხლის სამართლის კოდექსი: მუხლი 157 და 157¹',
            body: [
              'ევროკავშირის სამართალი საქართველოში არ მოქმედებს, შესაბამისად, კითხვა ისაა, ვრცელდება თუ არა რეალურ მასალაზე გათვლილი საქართველოს [სისხლის სამართლის კოდექსი](https://matsne.gov.ge/ka/document/view/16426) ხელოვნური ინტელექტით გენერირებულ მასალაზე.',
              'ამ თვალსაზრისით ყველაზე ახლოს პირადი ცხოვრების უფლების დამცავი ნორმებია. სისხლის სამართლის კოდექსის [157-ე მუხლი](https://www.matsne.gov.ge/en/document/view/16426) **პირადი ცხოვრების ამსახველ ინფორმაციასა და პერსონალურ მონაცემებს ეხება**, 157 პრიმა მუხლი კი **პირადი ცხოვრების საიდუმლოს.**',
              'სამართალდამცავი ორგანოები მათ ინტიმური ფოტოებისა და ვიდეოების **უკანონო მოპოვების, შენახვისა და გაზიარების საქმეებზე იყენებენ.** ასეთ საქმეებში ზემოხსენებულ დანაშაულს ხშირად ერთვის თან **მუქარა, ადევნება, იძულება** ან **კომპიუტერულ სისტემაში უნებართვო შეღწევა**, რაც ვითარებას მეტად ამძიმებს. ქართულ სასამართლოს შეუძლია აღნიშნული ნორმები AI დიპფეიქების შემთხვევებზეც გაავრცელოს.',
            ],
          },
          {
            heading: 'ვინ აგებს პასუხს?',
            statuteRef: 'შემქმნელი, გამავრცელებელი და ტექნოლოგიური პლატფორმა',
            body: [
              'პასუხისმგებლობა არცთუ ისე მარტივია, თუმცა, როგორც წესი, პასუხს აგებს შემქმნელი, რომელიც აქვეყნებს, ხოლო ის პირი, რომელიც გამოსახულებას უბრალოდ აგზავნის, შეიძლება გამავრცელებლის სტატუსით აგებდეს პასუხს.',
              'უშუალოდ დეველოპერის სისხლისსამართლებრივი თანამონაწილეობა ეროვნულ კანონმდებლობაზე, ცოდნასა და განზრახვაზეა დამოკიდებული.',
            ],
          },
        ],
        faq: {
          title: 'ხშირად დასმული კითხვები',
          items: [
            {
              question: 'უკანონოა თუ არა ვინმეს AI დიპფეიქის შექმნა?',
              answer: [
                'ეს ქვეყანასა და ქმედებაზეა დამოკიდებული. პირადი ფოტოს შექმნა იშვიათად ისჯება დამოუკიდებლად, თუმცა ევროკავშირში ამ მიზნით შექმნილი AI სისტემები 2026 წლის 2 დეკემბრიდან აკრძალულია, გამოქვეყნება, მუქარა და გამოძალვა კი ფართოდ დასჯადია.',
              ],
            },
            {
              question: 'დანაშაულია თუ არა AI-ით შექმნილი დიპფეიქის გაზიარება საქართველოში?',
              answer: [
                'საქართველოს კანონმდებლობაში სინთეზური +18 გამოსახულებებისთვის ცალკე სისხლისსამართლებრივი ნორმა ცხადად არ არის გათვალისწინებული. მიუხედავად ამისა, მისი გავრცელება და თანმდევი მუქარა-გამოძალვა ჩვეულებრივ დასჯადია.',
              ],
            },
            {
              question: 'კრძალავს თუ არა ევროკავშირის AI აქტი დიპფეიქ ინტიმურ გამოსახულებებს?',
              answer: [
                'კრძალავს AI სისტემებს, რომლებიც იდენტიფიცირებადი ადამიანის რეალისტურ ინტიმურ გამოსახულებებს აშკარა თანხმობის გარეშე აგენერირებს ან ცვლის.',
              ],
            },
            {
              question: 'რა უნდა გააკეთოს დიპფეიქის გამო დაზარალებულმა?',
              answer: [
                'შეინახოს მტკიცებულებები (სკრინშოტები, შეტყობინებები, თარიღები), არ წაშალოს მუქარის შეტყობინებები, მიმართოს დაუყოვნებლივ სამართალდამცავ ორგანოებსა და პლატფორმას და **დროულად** [**მოგვმართოს**](/practice-areas/criminal-defense) **ჩვენ უფლებების ეფექტურად დასაცავად.**',
              ],
            },
          ],
        },
        closingTitle: 'სისხლისსამართლებრივი დაცვა და დაზარალებულის უფლებების დაცვა',
        closingNote:
          '**GLC Law Company** აწარმოებს [სისხლისსამართლებრივ დაცვასა და წარმომადგენლობას](/practice-areas/criminal-defense) თბილისსა და ბათუმში. თუ დიპფეიქით შანტაჟის, მუქარის ან პირადი ცხოვრების ხელყოფის მსხვერპლი გახდით, დაუყოვნებლივ დაგვიკავშირდით ნომერზე +995 599 27 77 94.\n\nასევე გაეცანით ჩვენს სხვა პუბლიკაციებს სისხლის სამართლის მიმართულებით: [სასამართლო დარბაზიდან გათავისუფლების პრაქტიკა](/blogs/grave-bodily-harm-charge-defendant-released) და [ნარკოდანაშაული საქართველოში](/blogs/drug-offences-in-georgia).',
        statutorySummary:
          'წინამდებარე პუბლიკაცია ატარებს ზოგად საინფორმაციო ხასიათს და არ წარმოადგენს ინდივიდუალურ იურიდიულ კონსულტაციას. საერთაშორისო აქტები და საქართველოს სისხლის სამართლის კოდექსის ნორმები მოყვანილია 2026 წლის 6 დეკემბრის მდგომარეობით მოქმედი რედაქციით.',
      },
      ENG: {
        intro:
          'Imagine waking up on a sunny morning feeling energized and well, sipping coffee and enjoying your favorite music, when you suddenly open your phone and discover **your** [**nude deepfake photos**](https://www.justice.gov/usao-edny/pr/two-individuals-arrested-publishing-ai-deepfake-pornography-violation-take-it-down-act) **spreading rapidly across the internet.**\n\nToday, [many people have already become victims](https://www.niassembly.gov.uk/globalassets/documents/raise/publications/2017-2022/2022/justice/0122.pdf) of this abuse—especially those who regularly share photographs on social media.\n\n**It is now straightforward for a perpetrator to download any of your photos and use artificial intelligence to generate a convincing fake image that can be weaponized for extortion.**\n\nNo one is automatically immune from this risk, which is why **it is vital to know your rights in advance and understand how you can** [**protect yourself**](https://www.resemble.ai/learn/laws-and-regulations) **against such blackmail and humiliation.**',
        sections: [
          {
            heading: 'The new reality: how AI deepfake nudes are created',
            statuteRef: 'Generative AI and the legal nature of synthetic imagery',
            body: [
              '[Adult deepfakes](https://www.jurist.org/news/2026/05/us-federal-trade-commission-warns-12-nudify-websites-to-comply-with-take-it-down-act/) are created with [generative models](https://openai.com/index/generative-models/) that place a real person’s face onto synthetic intimate imagery. Often a single photograph of a person is enough to generate them. Dedicated [**“nudification” apps**](https://commission.europa.eu/news-and-media/news/ai-act-ban-nudification-apps-starts-applying-2026-12-02_en) simplify the process for users without technical expertise and allow them to **generate a deepfake with a single photo and a prompt.**',
              'This creates a distinct legal problem because traditional offences covering the distribution of [non-consensual intimate images](https://consumer.ftc.gov/articles/image-based-abuse-what-know-and-do)—including what is often referred to as [**“revenge porn”**](https://ir.lawnet.fordham.edu/cgi/viewcontent.cgi?article=5640&context=flr)—presume a real recording that was obtained or leaked.',
              'Although a deepfake does not involve an intrusion into [a private physical space](https://ora.ox.ac.uk/objects/uuid:2eac4c02-3e4c-4553-bb43-e3584a72ff1c/files/sjd472z87f), serious harm still occurs because the generated photo or video can be highly realistic, [identifiable](https://rainn.org/recommendations-for-legislators/ncii-deepfakes/), and widely circulated.',
              'A [discussion paper](https://rm.coe.int/cdpc-aicl-2026-02-discussion-paper-deepfakes-2775-1074-9970-v-1/48802ab5ea) published via the [Council of Europe](https://merlin.obs.coe.int/article/10083) **identifies intimate content and** [**child sexual abuse material**](https://www.europarl.europa.eu/stoa/en/document/EPRS_ATA(2021)690046) **as the most widespread criminal uses of deepfakes.**',
            ],
          },
          {
            heading: 'When does a fake image become a crime?',
            statuteRef: '4 Legal Categories of Conduct',
            body: [
              'The answer depends not only on the conduct itself, but also on how the technology is used. Four distinct situations must be separated:',
            ],
            listItems: [
              '**Creation —** Producing [a deepfake for private use](https://www.gov.uk/government/news/government-crackdown-on-explicit-deepfakes) is the hardest borderline case. Many legal systems do not punish it on its own, while the [European Union’s](https://eur-lex.europa.eu/legal-content/EN-BG/ALL/?uri=CELEX:32024L1385) [criminal-law directive](https://eur-lex.europa.eu/eli/dir/2024/1385) focuses on making the material accessible to the public.',
              '**Publication and distribution —** Most lawmakers draw the line here because dignity-violating material and resulting [harm](https://www.qmul.ac.uk/law/news/2025/items/deepfakes-and-the-law-why-britain-needs-stronger-protections-against-technology-facilitated-abuse.html) arise once others see the image.',
              '**Threats and extortion —** Intimidating someone with the release of a deepfake, or using that threat to extort money or compel another act, satisfies [**threat, coercion, and extortion offences**](https://www.justice.gov/usao-sdin/pr/fbi-and-partners-issue-national-public-safety-alert-sextortion-schemes) regardless of **whether the image is real.**',
              '**Minors —** Sexual depictions involving children are governed separately and under [stricter rules.](https://www.regulation-ai.eu/en/articles/article-5/)',
            ],
          },
          {
            heading: 'The international legal response',
            statuteRef: 'Regulation (EU) 2026/1744 • AI Act • Directive (EU) 2024/1385 • ECHR Art. 8',
            body: [
              'The European Union acts on two tracks:',
              '**The first targets the tools —** Regulation [(EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng), the **Digital Omnibus on AI**, added points (ba) and (bb) to Article 5(1) of the AI Act.',
              'Since 2 December 2026, it prohibits placing on the market, putting into service, or using an AI system that **generates or manipulates realistic images, video, or audio of an identifiable person’s intimate parts or explicitly sexual activity without that person’s explicit consent** (see [Regulation (EU) 2026/1744](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202601744)).',
              'According to the [European Commission](https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply), national authorities and the AI Office enforce the ban, with administrative fines reaching up to EUR 35 million or 7% of worldwide annual turnover.',
              'Notably, formal information requests under the [Digital Services Act](https://digital-strategy.ec.europa.eu/en/policies/digital-services-act) (DSA) have been sent to [Google Play](https://play.google.com/store/games?hl=en), the [Apple App Store](https://www.apple.com/app-store/), [Google Search](https://www.euronews.com/2026/12/02/a-first-step-or-a-cure-all-how-effective-will-the-eus-nudification-ban-actually-be), and [Meta](https://www.meta.com/).',
              '**The second track is in criminal law —** [Directive (EU) 2024/1385](https://eur-lex.europa.eu/eli/dir/2024/1385) requires member states to **criminalise the non-consensual sharing of intimate or manipulated material, including deepfakes.** The [transposition deadline is 14 June 2027.](https://www.resemble.ai/laws-and-regulations/eu-cyberviolence-directive-directive-20241385)',
              'Significantly, in [M.Ș.D. v. Romania](https://hudoc.echr.coe.int/eng?i=001-238271) (2024), the [European Court of Human Rights](https://www.echr.coe.int/) **found a violation of Article 8 of the Convention** because **the criminal-law framework failed to protect a woman against the non-consensual dissemination of her intimate photographs.**',
              'While that judgment concerned real photographs, it can serve as supporting legal authority and a persuasive argument when arguing state protection duties in deepfake distribution cases.',
            ],
          },
          {
            heading: 'What does Georgian legislation provide?',
            statuteRef: 'Criminal Code of Georgia: Articles 157 & 157¹',
            body: [
              'European Union law does not apply directly in Georgia, so the key question is whether Georgia’s [Criminal Code](https://matsne.gov.ge/ka/document/view/16426), drafted around real material, extends to imagery generated by artificial intelligence.',
              'The closest safeguards are the provisions protecting privacy. [Article 157](https://www.matsne.gov.ge/en/document/view/16426) of the Criminal Code covers **information reflecting private life and personal data**, while Article 157¹ protects **secrets of private life.**',
              'Law enforcement authorities apply these provisions in cases involving the **unlawful obtaining, storage, and sharing of intimate photographs and videos.** In such prosecutions, these charges are frequently accompanied by **threats, stalking, coercion**, or **unauthorised access to a computer system**, aggravating the offender’s liability. Georgian courts may also extend the interpretation of these norms to AI deepfake cases.',
            ],
          },
          {
            heading: 'Who bears responsibility?',
            statuteRef: 'Creators, Distributors, and Technology Platforms',
            body: [
              'Liability is not always straightforward, though as a rule the creator who publishes the material bears primary responsibility, while someone who merely forwards the image may be held liable as a distributor.',
              'The criminal complicity of a developer depends directly on national criminal law, proven knowledge, and intent.',
            ],
          },
        ],
        faq: {
          title: 'Frequently Asked Questions',
          items: [
            {
              question: 'Is it illegal to create an AI deepfake of someone?',
              answer: [
                'It depends on the jurisdiction and the specific conduct. Creating an image purely for private use is rarely punished on its own, yet AI systems built for that purpose have been banned in the EU since 2 December 2026, and publication, threats, and extortion are widely punishable.',
              ],
            },
            {
              question: 'Is sharing an AI-generated deepfake a crime in Georgia?',
              answer: [
                'Georgian legislation does not yet include a separate criminal offence expressly naming synthetic +18 imagery. Even so, its distribution and accompanying threats or extortion are generally prosecutable under existing Criminal Code provisions.',
              ],
            },
            {
              question: 'Does the EU AI Act ban intimate deepfake imagery?',
              answer: [
                'Yes—it prohibits AI systems that generate or manipulate realistic intimate imagery of identifiable individuals without their explicit consent.',
              ],
            },
            {
              question: 'What should a deepfake victim do?',
              answer: [
                'Preserve all evidence (screenshots, messages, and dates), do not delete threatening communications, immediately report the incident to law enforcement and the platform, and **timely** [**contact us**](/practice-areas/criminal-defense) **for effective protection of your rights.**',
              ],
            },
          ],
        },
        closingTitle: 'Criminal Defense & Victim Rights Protection',
        closingNote:
          '**GLC Law Company** provides [criminal defense and courtroom representation](/practice-areas/criminal-defense) in Tbilisi and Batumi. If you have become a victim of deepfake extortion, threats, or privacy violations, contact us immediately on +995 599 27 77 94.\n\nYou can also explore our related criminal-law publications: [Defendant Released from Courtroom in Grave Bodily Harm Case](/blogs/grave-bodily-harm-charge-defendant-released) and [Drug Offences in Georgia](/blogs/drug-offences-in-georgia).',
        statutorySummary:
          'This publication is for general informational purposes and does not constitute individual legal advice. International instruments and provisions of the Criminal Code of Georgia are cited as in force on 6 December 2026.',
      },
      RUS: {
        intro:
          'Представьте, что одним солнечным утром вы просыпаетесь бодрыми и полными сил, пьёте кофе и наслаждаетесь любимой музыкой, но вдруг открываете телефон и обнаруживаете, **как ваши** [**обнажённые дипфейк-фотографии**](https://www.justice.gov/usao-edny/pr/two-individuals-arrested-publishing-ai-deepfake-pornography-violation-take-it-down-act) **массово распространяются по всему интернету.**\n\nЖертвами этого на сегодняшний день уже [стали многие люди](https://www.niassembly.gov.uk/globalassets/documents/raise/publications/2017-2022/2022/justice/0122.pdf), особенно те, кто регулярно публикует свои фотографии в социальных сетях.\n\n**Сегодня злоумышленник может без труда скачать любую вашу фотографию и с помощью искусственного интеллекта сгенерировать достаточно убедительный поддельный снимок, который затем может быть использован для шантажа.**\n\nНикто не застрахован от подобной угрозы заранее, поэтому **важно заранее знать свои права и понимать, как можно** [**защитить себя**](https://www.resemble.ai/learn/laws-and-regulations) **от такого шантажа и унижения.**',
        sections: [
          {
            heading: 'Новая реальность: как создаются ИИ-дипфейки с обнажением',
            statuteRef: 'Генеративный ИИ и правовая природа синтетических материалов',
            body: [
              '[Дипфейки категории +18](https://www.jurist.org/news/2026/05/us-federal-trade-commission-warns-12-nudify-websites-to-comply-with-take-it-down-act/) создаются [генеративными моделями](https://openai.com/index/generative-models/), которые накладывают лицо реального человека на синтетическое интимное изображение. Зачастую для генерации достаточно одной фотографии. Именно для этой цели существуют так называемые [**приложения для «раздевания»**](https://commission.europa.eu/news-and-media/news/ai-act-ban-nudification-apps-starts-applying-2026-12-02_en), которые упрощают процесс пользователям без технических навыков и позволяют **сгенерировать дипфейк по одному фото и текстовому запросу.**',
              'Это создаёт особую правовую проблему, поскольку традиционные преступления против распространения [интимных изображений без согласия](https://consumer.ftc.gov/articles/image-based-abuse-what-know-and-do), включая то, что часто называют [**«порноместью» (+18)**](https://ir.lawnet.fordham.edu/cgi/viewcontent.cgi?article=5640&context=flr), предполагают реальную запись, которая была добыта или обнародована.',
              'Хотя дипфейк не означает вторжения в [частное жизненное пространство](https://ora.ox.ac.uk/objects/uuid:2eac4c02-3e4c-4553-bb43-e3584a72ff1c/files/sjd472z87f), вред всё равно наступает: сгенерированное фото или видео может быть крайне реалистичным, [идентифицируемым](https://rainn.org/recommendations-for-legislators/ncii-deepfakes/) и массово распространяемым.',
              '[Дискуссионный документ](https://rm.coe.int/cdpc-aicl-2026-02-discussion-paper-deepfakes-2775-1074-9970-v-1/48802ab5ea), опубликованный через [Совет Европы](https://merlin.obs.coe.int/article/10083), **называет интимный контент и** [**материалы сексуального насилия над детьми**](https://www.europarl.europa.eu/stoa/en/document/EPRS_ATA(2021)690046) **самыми распространёнными криминальными инструментами с использованием дипфейков.**',
            ],
          },
          {
            heading: 'Когда поддельное изображение становится преступлением?',
            statuteRef: '4 правовые категории деяний',
            body: [
              'Ответ зависит не только от самого деяния, но и от использования технологии. Необходимо разграничивать четыре ситуации:',
            ],
            listItems: [
              '**Создание —** Изготовление [дипфейка для личного пользования](https://www.gov.uk/government/news/government-crackdown-on-explicit-deepfakes) является самым сложным случаем. Многие правовые системы не наказывают его само по себе, тогда как [уголовно-правовая директива](https://eur-lex.europa.eu/eli/dir/2024/1385) [Европейского союза](https://eur-lex.europa.eu/legal-content/EN-BG/ALL/?uri=CELEX:32024L1385) сосредоточена на доведении материала до публики.',
              '**Публикация и распространение —** Большинство законодателей проводят границу именно здесь, так как материал, умаляющий достоинство, и соответствующий [вред](https://www.qmul.ac.uk/law/news/2025/items/deepfakes-and-the-law-why-britain-needs-stronger-protections-against-technology-facilitated-abuse.html) возникают тогда, когда изображение видят другие лица.',
              '**Угрозы и вымогательство —** Запугивание распространением дипфейка и/или вымогательство денег либо понуждение к иным действиям под этой угрозой образуют [**составы угрозы, принуждения и вымогательства**](https://www.justice.gov/usao-sdin/pr/fbi-and-partners-issue-national-public-safety-alert-sextortion-schemes) независимо от того, **реально ли изображение.**',
              '**Несовершеннолетние —** Сексуальные изображения детей регулируются отдельно и по [более строгим правилам.](https://www.regulation-ai.eu/en/articles/article-5/)',
            ],
          },
          {
            heading: 'Международный правовой ответ',
            statuteRef: 'Регламент (ЕС) 2026/1744 • AI Act • Директива (ЕС) 2024/1385 • ст. 8 ЕКПЧ',
            body: [
              'Европейский союз действует по двум направлениям:',
              '**Первое касается инструментов —** Регламент [(ЕС) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng), **«Цифровой омнибус по ИИ»**, дополнил пункт 1 статьи 5 AI Act подпунктами (ba) и (bb).',
              'С 2 декабря 2026 года он запрещает размещение на рынке, ввод в эксплуатацию или использование системы ИИ, которая **генерирует или изменяет реалистичное изображение, видео или аудио интимных частей тела либо откровенно сексуальной активности идентифицируемого человека без его явного согласия** (см. [Регламент (ЕС) 2026/1744](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202601744)).',
              'По данным [Еврокомиссии](https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply), соблюдение запрета обеспечивают национальные органы и Офис по ИИ, а штрафы достигают 35 млн евро или 7% мирового годового оборота.',
              'Примечательно также, что на основании [Акта о цифровых услугах](https://digital-strategy.ec.europa.eu/en/policies/digital-services-act) (DSA) запросы информации были направлены [Google Play](https://play.google.com/store/games?hl=en), [Apple App Store](https://www.apple.com/app-store/), [Google Search](https://www.euronews.com/2026/12/02/a-first-step-or-a-cure-all-how-effective-will-the-eus-nudification-ban-actually-be) и [Meta](https://www.meta.com/).',
              '**Второе направление относится к уголовному праву —** [Директива (ЕС) 2024/1385](https://eur-lex.europa.eu/eli/dir/2024/1385) обязывает государства-члены **признать наказуемым распространение интимного или манипулированного материала без согласия, включая дипфейки.** Срок [имплементации этой директивы — 14 июня 2027 года.](https://www.resemble.ai/laws-and-regulations/eu-cyberviolence-directive-directive-20241385)',
              'Особо следует отметить, что [Европейский суд по правам человека](https://www.echr.coe.int/) в деле [M.Ș.D. v. Romania](https://hudoc.echr.coe.int/eng?i=001-238271) (2024) **установил нарушение статьи 8 Конвенции**, так как **уголовно-правовые рамки не защищали женщину от распространения её интимных фотографий без согласия.**',
              'Хотя данное дело касалось реальных снимков, эта позиция может использоваться при распространении дипфейков в качестве вспомогательной юридической практики и правового аргумента.',
            ],
          },
          {
            heading: 'Что предусматривает законодательство Грузии?',
            statuteRef: 'Уголовный кодекс Грузии: статьи 157 и 157¹',
            body: [
              'Право ЕС в Грузии не действует, соответственно вопрос заключается в том, распространяется ли [Уголовный кодекс Грузии](https://matsne.gov.ge/ka/document/view/16426), рассчитанный на реальные материалы, на материалы, сгенерированные искусственным интеллектом.',
              'В этом смысле ближе всего нормы, защищающие право на частную жизнь. [Статья 157](https://www.matsne.gov.ge/en/document/view/16426) Уголовного кодекса касается **информации о частной жизни и персональных данных**, а статья 157¹ — **тайны частной жизни.**',
              'Правоохранительные органы применяют их в делах о **незаконном получении, хранении и распространении интимных фото и видео.** В подобных делах к указанному обвинению нередко добавляются **угроза, преследование, принуждение** или **несанкционированное проникновение в компьютерную систему**, что ещё больше отягчает ответственность. Грузинский суд вправе применить данные нормы и в делах об ИИ-дипфейках.',
            ],
          },
          {
            heading: 'Кто несёт ответственность?',
            statuteRef: 'Создатель, распространитель и технологическая платформа',
            body: [
              'Вопрос ответственности не так прост, однако, как правило, отвечает создатель, публикующий материал, а лицо, просто пересылающее изображение, может нести ответственность как распространитель.',
              'Непосредственное уголовное соучастие разработчика зависит от национального законодательства, осведомлённости и умысла.',
            ],
          },
        ],
        faq: {
          title: 'Часто задаваемые вопросы',
          items: [
            {
              question: 'Незаконно ли создавать чей-либо ИИ-дипфейк?',
              answer: [
                'Это зависит от страны и конкретного деяния. Создание изображения для личного пользования редко наказывается само по себе, однако в ЕС созданные с этой целью ИИ-системы запрещены с 2 декабря 2026 года, а публикация, угрозы и вымогательство широко наказуемы.',
              ],
            },
            {
              question: 'Является ли распространение ИИ-дипфейка преступлением в Грузии?',
              answer: [
                'В законодательстве Грузии отдельно не выделена специальная уголовная норма прямо для синтетических изображений +18. Тем не менее их распространение, а также сопутствующие угрозы и вымогательство обычно наказуемы по действующим статьям УК.',
              ],
            },
            {
              question: 'Запрещает ли AI Act ЕС интимные дипфейк-изображения?',
              answer: [
                'Он запрещает системы ИИ, которые генерируют или изменяют реалистичные интимные изображения идентифицируемого человека без его явного согласия.',
              ],
            },
            {
              question: 'Что должен сделать пострадавший от дипфейка?',
              answer: [
                'Сохранить доказательства (скриншоты, переписку, даты), не удалять сообщения с угрозами, незамедлительно обратиться в правоохранительные органы и к платформе, а также **своевременно** [**обратиться к нам**](/practice-areas/criminal-defense) **для эффективной защиты прав.**',
              ],
            },
          ],
        },
        closingTitle: 'Уголовно-правовая защита и охрана прав пострадавших',
        closingNote:
          '**GLC Law Company** осуществляет [уголовную защиту и представительство в суде](/practice-areas/criminal-defense) в Тбилиси и Батуми. Если вы столкнулись с дипфейк-шантажом, угрозами или нарушением неприкосновенности частной жизни, немедленно свяжитесь с нами по телефону +995 599 27 77 94.\n\nТакже ознакомьтесь с нашими публикациями по уголовному праву: [Освобождение обвиняемого из зала суда по делу о тяжком вреде здоровью](/blogs/grave-bodily-harm-charge-defendant-released) и [Наркопреступления в Грузии](/blogs/drug-offences-in-georgia).',
        statutorySummary:
          'Настоящая публикация носит общий информационный характер и не является индивидуальной юридической консультацией. Международные акты и нормы Уголовного кодекса Грузии приведены по состоянию на 6 декабря 2026 года.',
      },
      TUR: {
        intro:
          'Güneşli bir sabah enerjik ve iyi hissederek uyandığınızı, kahvenizi yudumlayıp sevdiğiniz müziğin keyfini çıkardığınızı düşünün; ancak aniden telefonunuzu açtığınızda [**çıplak deepfake fotoğraflarınızın**](https://www.justice.gov/usao-edny/pr/two-individuals-arrested-publishing-ai-deepfake-pornography-violation-take-it-down-act) **tüm internette hızla yayıldığını** görüyorsunuz.\n\nGünümüzde [pek çok kişi şimdiden bunun mağduru olmuştur](https://www.niassembly.gov.uk/globalassets/documents/raise/publications/2017-2022/2022/justice/0122.pdf); özellikle de sosyal medyada kendi fotoğraflarını paylaşan kişiler.\n\n**Artık bir failin herhangi bir fotoğrafınızı indirip yapay zekâ ile son derece inandırıcı sahte bir görüntü üretmesi ve bunu şantaj amacıyla kullanması son derece kolaydır.**\n\nHiç kimse bu riske karşı kendiliğinden güvende değildir; bu nedenle **haklarınızı önceden bilmeniz ve bu tür şantaj ile aşağılanmaya karşı kendinizi nasıl** [**koruyabileceğinizi**](https://www.resemble.ai/learn/laws-and-regulations) **anlamanız büyük önem taşır.**',
        sections: [
          {
            heading: 'Yeni gerçeklik: yapay zekâ deepfake nude’lar nasıl üretilir?',
            statuteRef: 'Üretken Yapay Zekâ ve Sentetik Materyalin Hukuki Niteliği',
            body: [
              '[+18 deepfake içerikler](https://www.jurist.org/news/2026/05/us-federal-trade-commission-warns-12-nudify-websites-to-comply-with-take-it-down-act/), gerçek bir kişinin yüzünü sentetik mahrem görüntülerin üzerine yerleştiren [üretken modellerle](https://openai.com/index/generative-models/) oluşturulur. Çoğu zaman tek bir fotoğraf bile üretim için yeterlidir. Bu amaçla geliştirilen [**“soyma” uygulamaları**](https://commission.europa.eu/news-and-media/news/ai-act-ban-nudification-apps-starts-applying-2026-12-02_en), teknik bilgisi olmayan kullanıcılar için süreci kolaylaştırarak **tek bir fotoğraf ve istem (prompt) ile deepfake üretilmesine** imkân tanır.',
              'Bu durum özel bir hukuki sorun yaratır; zira çoğu zaman [**“+18 intikam”**](https://ir.lawnet.fordham.edu/cgi/viewcontent.cgi?article=5640&context=flr) olarak da adlandırılan [rızasız mahrem görüntülerin](https://consumer.ftc.gov/articles/image-based-abuse-what-know-and-do) yayılmasına ilişkin geleneksel suçlar, ele geçirilmiş veya sızdırılmış gerçek bir kaydı varsayar.',
              'Deepfake [özel hayat alanına](https://ora.ox.ac.uk/objects/uuid:2eac4c02-3e4c-4553-bb43-e3584a72ff1c/files/sjd472z87f) doğrudan fiziksel bir müdahale içermese de zarar yine de doğar; çünkü üretilen fotoğraf veya video son derece gerçekçi, [tanınabilir](https://rainn.org/recommendations-for-legislators/ncii-deepfakes/) ve kitlesel olarak yayılabilir niteliktedir.',
              '[Avrupa Konseyi](https://merlin.obs.coe.int/article/10083) üzerinden yayımlanan bir [belge](https://rm.coe.int/cdpc-aicl-2026-02-discussion-paper-deepfakes-2775-1074-9970-v-1/48802ab5ea), **mahrem içeriği ve** [**çocuk cinsel istismarı materyalini**](https://www.europarl.europa.eu/stoa/en/document/EPRS_ATA(2021)690046) **deepfake’lerin en yaygın suç aracı olarak tanımlamaktadır.**',
            ],
          },
          {
            heading: 'Sahte bir görüntü ne zaman suç olur?',
            statuteRef: '4 Hukuki Eylem Kategorisi',
            body: [
              'Yanıt yalnızca eyleme değil, teknolojinin nasıl kullanıldığına da bağlıdır. Şu 4 durumun birbirinden ayrılması gerekir:',
            ],
            listItems: [
              '**Üretim —** [Kişisel kullanım için deepfake](https://www.gov.uk/government/news/government-crackdown-on-explicit-deepfakes) üretmek en karmaşık durumdur. Pek çok hukuk sistemi bunu tek başına cezalandırmaz; [Avrupa Birliği’nin](https://eur-lex.europa.eu/legal-content/EN-BG/ALL/?uri=CELEX:32024L1385) [ceza hukuku direktifi](https://eur-lex.europa.eu/eli/dir/2024/1385) ise materyalin kamuya erişilebilir kılınmasına odaklanır.',
              '**Yayımlama ve dağıtım —** Yasa koyucuların çoğu sınırı tam burada çizer; çünkü onur kırıcı içerik ve buna bağlı [zarar](https://www.qmul.ac.uk/law/news/2025/items/deepfakes-and-the-law-why-britain-needs-stronger-protections-against-technology-facilitated-abuse.html) başkaları bu görüntüyü gördüğünde ortaya çıkar.',
              '**Tehdit ve şantaj —** Deepfake’i yaymakla korkutmak ve/veya bu tehditle para istemek ya da başka bir davranışa zorlamak, **görüntünün gerçek olup olmadığına bakılmaksızın** [**tehdit, cebir ve şantaj suçlarını**](https://www.justice.gov/usao-sdin/pr/fbi-and-partners-issue-national-public-safety-alert-sextortion-schemes) oluşturur.',
              '**Çocuklar —** Çocuklara ait cinsel içerikli görüntüler ayrı ve [daha katı kurallarla düzenlenir.](https://www.regulation-ai.eu/en/articles/article-5/)',
            ],
          },
          {
            heading: 'Uluslararası hukuki yanıt',
            statuteRef: '(AB) 2026/1744 Tüzüğü • AI Act • (AB) 2024/1385 Direktifi • AİHS m. 8',
            body: [
              'Avrupa Birliği iki yönden hareket etmektedir:',
              '**Birinci yön araçlarla ilgilidir —** Yapay zekâya ilişkin **“Dijital Omnibus”** olan [(AB) 2026/1744 sayılı Tüzük](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng), AI Act’in 5. maddesinin 1. fıkrasına (ba) ve (bb) bentlerini eklemiştir.',
              '2 Aralık 2026’dan itibaren, **tanınabilir bir kişinin mahrem bölgelerinin veya açıkça cinsel faaliyetinin gerçekçi görüntü, video ya da sesini o kişinin açık rızası olmaksızın üreten veya değiştiren** bir yapay zekâ sisteminin piyasaya sürülmesini, hizmete alınmasını veya kullanılmasını yasaklar (bkz. [(AB) 2026/1744 sayılı Tüzük](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202601744)).',
              '[Avrupa Komisyonu’na](https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply) göre yasağı ulusal makamlar ve Yapay Zekâ Ofisi uygular; para cezaları 35 milyon avroya veya küresel yıllık cironun %7’sine kadar ulaşabilir.',
              'Ayrıca [Dijital Hizmetler Yasası](https://digital-strategy.ec.europa.eu/en/policies/digital-services-act) (DSA) kapsamında [Google Play](https://play.google.com/store/games?hl=en), [Apple App Store](https://www.apple.com/app-store/), [Google Search](https://www.euronews.com/2026/12/02/a-first-step-or-a-cure-all-how-effective-will-the-eus-nudification-ban-actually-be) ve [Meta](https://www.meta.com/)’ya resmi bilgi talepleri gönderilmiştir.',
              '**İkinci yön ceza hukukundadır —** [(AB) 2024/1385 sayılı Direktif](https://eur-lex.europa.eu/eli/dir/2024/1385), üye devletleri **deepfake’ler dahil mahrem veya manipüle edilmiş materyalin rızasız paylaşımını suç haline getirmekle** yükümlü kılar. Direktifin [iç hukuka aktarım süresi 14 Haziran 2027’dir.](https://www.resemble.ai/laws-and-regulations/eu-cyberviolence-directive-directive-20241385)',
              'Dikkat çekici biçimde, [Avrupa İnsan Hakları Mahkemesi](https://www.echr.coe.int/) [M.Ș.D. v. Romania](https://hudoc.echr.coe.int/eng?i=001-238271) (2024) kararında, **ceza hukuku çerçevesinin kadını mahrem fotoğraflarının rızasız yayılmasına karşı korumadığı** gerekçesiyle **Sözleşme’nin 8. maddesinin ihlal edildiğine hükmetmiştir.**',
              'Her ne kadar bu karar gerçek görüntülerle ilgili olsa da, deepfake yayımı vakalarında yardımcı hukuki içtihat ve hukuki argüman olarak kullanılabilir.',
            ],
          },
          {
            heading: 'Gürcistan mevzuatı ne öngörüyor?',
            statuteRef: 'Gürcistan Ceza Kanunu: 157 ve 157¹. Maddeler',
            body: [
              'Avrupa Birliği hukuku Gürcistan’da doğrudan uygulanmaz; bu nedenle temel soru, gerçek materyal dikkate alınarak hazırlanmış olan Gürcistan [Ceza Kanunu’nun](https://matsne.gov.ge/ka/document/view/16426) yapay zekâ tarafından üretilen materyali kapsayıp kapsamadığıdır.',
              'Bu açıdan en yakın hükümler özel hayatın gizliliğini koruyan normlardır. Ceza Kanunu’nun [157. maddesi](https://www.matsne.gov.ge/en/document/view/16426) **özel hayata ilişkin bilgi ve kişisel verileri**, 157¹. maddesi ise **özel hayatın sırrını** kapsar.',
              'Kolluk kuvvetleri bu maddeleri mahrem fotoğraf ve videoların **hukuka aykırı elde edilmesi, saklanması ve paylaşılmasına** ilişkin davalarda uygulamaktadır. Bu tür davalarda çoğu zaman **tehdit, ısrarlı takip, cebir** veya **bilgisayar sistemine izinsiz erişim** suçları da dosyaya eklenerek durumu ağırlaştırır. Gürcistan mahkemeleri bu normları yapay zekâ deepfake vakalarına da uygulayabilir.',
            ],
          },
          {
            heading: 'Kim sorumludur?',
            statuteRef: 'Üretici, Dağıtıcı ve Teknoloji Platformları',
            body: [
              'Sorumluluk meselesi her zaman basit değildir; ancak kural olarak içeriği yayımlayan üretici sorumlu olurken, görüntüyü yalnızca başkalarına ileten kişi de dağıtıcı sıfatıyla sorumlu tutulabilir.',
              'Geliştiricinin doğrudan cezai iştiraki ise ulusal mevzuata, bilgi sahibi olmasına ve kastına bağlıdır.',
            ],
          },
        ],
        faq: {
          title: 'Sıkça Sorulan Sorular',
          items: [
            {
              question: 'Birinin yapay zekâ deepfake’ini üretmek yasa dışı mıdır?',
              answer: [
                'Ülkeye ve eyleme bağlıdır. Kişisel amaçlı görüntü üretimi tek başına nadiren cezalandırılır; ancak AB’de bu amaçla geliştirilen yapay zekâ sistemleri 2 Aralık 2026’dan itibaren yasaktır ve yayımlama, tehdit ile şantaj yaygın şekilde cezalandırılır.',
              ],
            },
            {
              question: 'Gürcistan’da yapay zekâ ile üretilmiş deepfake paylaşmak suç mudur?',
              answer: [
                'Gürcistan mevzuatında sentetik +18 görüntüler için ayrıca açıkça düzenlenmiş müstakil bir ceza normu henüz bulunmamaktadır. Buna rağmen paylaşım ile buna eşlik eden tehdit ve şantaj eylemleri genel hükümler kapsamında cezalandırılabilir.',
              ],
            },
            {
              question: 'AB AI Act deepfake mahrem görüntüleri yasaklıyor mu?',
              answer: [
                'Evet; tanınabilir bir kişinin gerçekçi mahrem görüntülerini açık rızası olmadan üreten veya değiştiren yapay zekâ sistemlerini yasaklar.',
              ],
            },
            {
              question: 'Deepfake mağduru ne yapmalıdır?',
              answer: [
                'Delilleri (ekran görüntüleri, mesajlar, tarihler) saklamalı, tehdit mesajlarını silmemeli, vakit kaybetmeden kolluk kuvvetlerine ve platforma başvurmalı ve **haklarının etkin korunması için zamanında** [**bize başvurmalıdır.**](/practice-areas/criminal-defense)',
              ],
            },
          ],
        },
        closingTitle: 'Ceza Savunması ve Mağdur Haklarının Korunması',
        closingNote:
          '**GLC Law Company**, Tiflis ve Batum’da [ceza hukuku savunması ve mahkeme temsili](/practice-areas/criminal-defense) sunmaktadır. Deepfake şantajı, tehdit veya özel hayatın ihlaliyle karşılaştıysanız derhal +995 599 27 77 94 numarasından bizimle iletişime geçin.\n\nCeza hukuku alanındaki diğer yayınlarımızı da inceleyebilirsiniz: [Ağır Yaralama Suçlamasında Sanık Duruşma Salonundan Serbest Bırakıldı](/blogs/grave-bodily-harm-charge-defendant-released) ve [Gürcistan’da Uyuşturucu Suçları](/blogs/drug-offences-in-georgia).',
        statutorySummary:
          'Bu yayın genel bilgilendirme amaçlıdır ve bireysel hukuki tavsiye yerine geçmez. Uluslararası düzenlemeler ve Gürcistan Ceza Kanunu hükümleri 6 Aralık 2026 itibarıyla yürürlükteki şekliyle esas alınmıştır.',
      },
    },
  },
];
