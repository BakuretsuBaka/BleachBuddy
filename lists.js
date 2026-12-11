// Built-in filter-list catalog.
//
// Structure: topics -> lists. Every list has a kind ("keywords", "studios" or "performers"),
// a default on/off state and an array of items. Items are matched case-insensitively and
// accent-insensitively; keyword lists contain terms in many languages.
//
// Sources: Wikipedia (performer/studio lists, AVN and Urban X award pages) plus hand-written
// vocabulary. Translations are best effort and not reviewed by native speakers, so expect
// gaps and the occasional miss. Only stage names and brand names are listed for people.
// To add a list, append an object to a topic's `lists` array.

const KWF_CATALOG = [
  // ───────────────────────────────────────────────────────────── Interracial & Black
  {
    id: "interracial-black",
    name: "Interracial & Black",
    description: "Interracial pairings and acronyms, Black / Ebony vocabulary, studios and performers.",
    lists: [
      {
        id: "ib-interracial",
        name: "Interracial: terms & acronyms",
        kind: "keywords",
        boorus: ["interracial", "interracial_sex", "interracial_yuri", "interracial_couple", "interracial_fellatio", "interracial_yaoi", "interracial_anal"],
        description: "The word 'interracial' in many languages plus common pairing acronyms.",
        items: [
          // English and shared acronyms
          "Interracial", "Inter-racial", "Inter racial", "Mixed race", "=BBC", "BMWF", "WFBM", "WMBF",
          "BWWM", "Big Black Cock", "Black on White",
          // de
          "Interrassisch", "Gemischtrassig",
          // es / fr / it / pt / nl / sv
          "Interracial", "Interracialer", "Interrazziale", "Interraciaal", "Interrasowy", "Interracial",
          // pl
          "Międzyrasowy", "Międzyrasowe", "Międzyrasowa",
          // ru
          "Межрасовый", "Межрасовая", "Межрасовое", "Межрасовые",
          // tr
          "Irklararası", "Irklar arası",
          // ja
          "異人種", "異人種間", "インターレイシャル",
          // zh
          "跨种族", "跨種族", "异族", "異族",
          // ko
          "인종간", "인터레이셜",
          // th
          "ต่างเชื้อชาติ",
          // ar
          "بين الأعراق",
          // more tags and spellings
          "Interacial", "Interacial sex", "Interraical", "Interracail", "Intarracial", "Interrcial", "Interracal",
          "Interacial couple", "Inter-racial sex", "Interracial sex", "Interracial couple", "Interracial cuckold",
          "Interracial hotwife", "Interracial gangbang", "Interracial threesome", "Interracial anal",
          "Interracial creampie", "Interracial lesbian", "Interracial milf", "Interracial amateur",
          "Interracial wife", "Jungle fever", "Snowbunny", "Snowbunnies", "Big Black Dick", "BBC Slut", "BBC Whore",
          "Bull and cuckold", "Black bull", "Black stud", "Black dick", "Black cocks", "Black meat",
          "Black on blonde", "Black on Asian", "Black on Latina", "White girl black guy", "White wife black bull",
          "White slut black cock", "Mandingo party", "=BNWO", "AMBW", "Cuckold bull", "Black cock addict",
          "BBC worship", "Chocolate and vanilla", "Vanilla and chocolate",
          // more languages
          "Interraciale", "Interrazziali", "Interrracial", "Mezcla de razas", "Casal inter-racial",
          "Casal interracial", "Couple interracial", "Interrassische", "Межрасовый секс", "Межрасовая пара",
          "Смешанная пара", "Międzyrasowa para", "Irklararası seks", "異人種セックス", "異人種カップル", "異人種間性交", "異人種混合", "跨种族性爱",
          "跨種族性愛", "跨种族夫妻", "黑白配对", "인종간 섹스", "인종간 커플", "علاقة بين الأعراق", "جنس بين الأعراق"
        ]
      },
      {
        id: "ib-black",
        name: "Black / Ebony: keywords",
        kind: "keywords",
        boorus: ["dark_skin", "dark-skinned_male", "dark-skinned_female", "dark-skinned_futa", "dark_penis", "black_body", "ebony", "black_skin", "black_cock"],
        description: "Black, Ebony, African and equivalents in many languages. Broad: 'Black' alone also hits non-adult uses, except 'black' right before a hair or clothing word (black hair, black dress, black stockings, black latex).",
        // A match of `term`/`terms` is ignored when the word after it is one of `next` or the word before it is one of
        // `prev` (languages that put the adjective after the noun), whatever the capitalization. Words are best-effort.
        // See kwfActiveExceptions() in shared.js.
        exceptions: [
          {
            term: "black",
            // Up to two other words may sit in between ("black seamed stockings", "black long hair"), unless one of them
            // is a person or function word, so "black guy in stockings" or "black girl with long hair" still match.
            gap: 2,
            gapBlock: [
              "guy", "guys", "man", "men", "girl", "girls", "woman", "women", "lady", "ladies", "dude", "dudes", "boy", "boys",
              "female", "females", "male", "males", "babe", "babes", "teen", "teens", "couple", "couples", "chick", "chicks",
              "bitch", "whore", "slut", "milf", "mom", "mother", "dad", "cock", "cocks", "dick", "dicks", "pussy", "ass", "booty",
              "thug", "stud", "studs", "bull", "king", "queen", "beauty", "beauties", "amateur", "ebony", "african", "afro",
              "nubian", "interracial", "with", "in", "on", "at", "for", "to", "of", "by", "from", "her", "his", "hers", "him",
              "their", "the", "a", "an", "is", "are", "was", "while", "wearing", "wears", "who", "that", "fucks", "fucking",
              "fucked", "gets", "takes", "taking"
            ],
            next: [
              // hair
              "hair", "haired", "hairstyle", "hairstyles",
              // clothing
              "dress", "dresses", "gown", "skirt", "miniskirt", "shirt", "t-shirt", "tshirt", "top", "tank", "blouse", "sweater",
              "hoodie", "jacket", "coat", "vest", "suit", "tuxedo", "jumpsuit", "bodysuit", "catsuit", "romper", "uniform", "robe",
              "kimono", "apron", "cape", "cloak", "jeans", "pants", "trousers", "shorts", "leggings", "tights", "yoga",
              "stockings", "stocking", "pantyhose", "nylons", "fishnets", "fishnet", "hose", "socks", "sock", "thong", "panties",
              "panty", "briefs", "underwear", "lingerie", "bra", "bikini", "swimsuit", "swimwear", "corset", "bustier", "garter",
              "garters", "gloves", "glove", "boots", "boot", "heels", "shoes", "sneakers", "stilettos", "pumps", "sandals",
              "hat", "cap", "beanie", "scarf", "choker", "belt", "tie",
              // materials
              "latex", "leather", "lace", "silk", "satin", "denim"
            ]
          },
          // German (de): word after the term
          {
            terms: ["Schwarze", "Schwarzer", "Schwarzen"],
            next: [
              "Haar", "Haare", "Haaren", "Frisur", "Kleid", "Kleider", "Rock", "Minirock", "Hemd", "Bluse",
              "Pullover", "Top", "Shirt", "T Shirt", "Body", "Hose", "Jeans", "Leggings", "Strümpfe", "Strumpfhose",
              "Netzstrümpfe", "Socken", "Stiefel", "Stiefeletten", "Schuhe", "Pumps", "Heels", "High Heels",
              "Handschuhe", "Jacke", "Mantel", "Anzug", "Overall", "Jumpsuit", "Uniform", "Kostüm", "Unterwäsche",
              "Wäsche", "Dessous", "Slip", "Tanga", "String", "BH", "Bikini", "Badeanzug", "Korsett", "Hut", "Mütze",
              "Schal", "Gürtel", "Krawatte", "Latex", "Leder", "Spitze", "Seide", "Satin", "Denim"
            ]
          },
          // Spanish (es): word before the term (adjective follows the noun)
          {
            terms: ["Negra", "Negras", "Negro", "Negros"],
            prev: [
              "pelo", "pelos", "cabello", "cabellos", "melena", "peinado", "vestido", "vestidos", "falda",
              "minifalda", "camisa", "camiseta", "blusa", "jersey", "suéter", "top", "body", "pantalón", "pantalones",
              "vaqueros", "jeans", "leggings", "mallas", "medias", "pantimedias", "leotardos", "calcetines", "botas",
              "zapatos", "zapatillas", "tacones", "guantes", "chaqueta", "abrigo", "traje", "mono", "uniforme",
              "disfraz", "ropa", "lencería", "bragas", "tanga", "sujetador", "sostén", "bikini", "bañador",
              "traje de baño", "corsé", "sombrero", "gorro", "bufanda", "cinturón", "corbata", "látex", "cuero",
              "piel", "encaje", "seda", "raso", "satén", "denim"
            ]
          },
          // French (fr): word before the term (adjective follows the noun)
          {
            terms: ["Noire", "Noires"],
            prev: [
              "cheveux", "coiffure", "robe", "jupe", "minijupe", "chemise", "chemisier", "pull", "top", "body",
              "pantalon", "jean", "jeans", "legging", "collants", "bas", "chaussettes", "bottes", "chaussures",
              "escarpins", "talons", "gants", "veste", "manteau", "costume", "combinaison", "uniforme", "tenue",
              "lingerie", "culotte", "string", "soutien gorge", "bikini", "maillot", "corset", "chapeau", "bonnet",
              "écharpe", "ceinture", "cravate", "latex", "cuir", "dentelle", "soie", "satin", "denim"
            ]
          },
          // Italian (it): word before the term (adjective follows the noun)
          {
            terms: ["Nera", "Nere", "Nero", "Neri"],
            prev: [
              "capelli", "capello", "chioma", "acconciatura", "vestito", "vestiti", "abito", "abiti", "gonna",
              "minigonna", "camicia", "camicetta", "maglia", "maglietta", "top", "body", "pantaloni", "jeans",
              "leggings", "calze", "calza", "calzini", "collant", "stivali", "scarpe", "tacchi", "guanti", "giacca",
              "cappotto", "completo", "tuta", "divisa", "lingerie", "intimo", "mutandine", "reggiseno", "perizoma",
              "bikini", "costume", "corsetto", "cappello", "berretto", "sciarpa", "cintura", "cravatta", "lattice",
              "pelle", "pizzo", "seta", "raso", "denim"
            ]
          },
          // Portuguese (pt): word before the term (adjective follows the noun)
          {
            terms: ["Preta", "Pretas", "Preto", "Pretos"],
            prev: [
              "cabelo", "cabelos", "penteado", "vestido", "vestidos", "saia", "minissaia", "camisa", "camiseta",
              "blusa", "top", "body", "calça", "calças", "jeans", "legging", "meias", "collant", "botas", "sapatos",
              "salto", "saltos", "luvas", "casaco", "jaqueta", "terno", "macacão", "uniforme", "fantasia", "lingerie",
              "roupa", "calcinha", "sutiã", "biquíni", "maiô", "espartilho", "chapéu", "boné", "gorro", "cachecol",
              "cinto", "gravata", "látex", "couro", "renda", "seda", "cetim", "denim"
            ]
          },
          // Dutch (nl): word after the term
          {
            terms: ["Zwart", "Zwarte"],
            next: [
              "haar", "haren", "kapsel", "jurk", "jurkje", "rok", "minirok", "shirt", "t shirt", "blouse", "trui",
              "top", "body", "broek", "jeans", "legging", "kousen", "panty", "sokken", "laarzen", "schoenen",
              "hakken", "handschoenen", "jas", "jasje", "mantel", "pak", "overall", "uniform", "lingerie",
              "ondergoed", "slipje", "string", "bh", "bikini", "badpak", "korset", "hoed", "muts", "sjaal", "riem",
              "das", "latex", "leer", "kant", "zijde", "satijn", "denim"
            ]
          },
          // Russian (ru): word after the term
          {
            terms: ["Чёрная", "Черная", "Чёрные", "Черные"],
            next: [
              "волосы", "волос", "прическа", "платье", "платья", "юбка", "юбки", "мини юбка", "рубашка", "блузка",
              "футболка", "свитер", "топ", "боди", "брюки", "штаны", "джинсы", "лосины", "чулки", "колготки", "носки",
              "сапоги", "ботинки", "туфли", "каблуки", "перчатки", "куртка", "пальто", "костюм", "комбинезон",
              "форма", "белье", "трусики", "стринги", "лифчик", "бикини", "купальник", "корсет", "шляпа", "шапка",
              "шарф", "ремень", "галстук", "латекс", "кожа", "кружево", "шелк", "атлас", "деним"
            ]
          },
          // Polish (pl): word after the term
          {
            terms: ["Czarna", "Czarne"],
            next: [
              "włosy", "włosów", "fryzura", "sukienka", "sukienki", "spódnica", "spódniczka", "koszula", "bluzka",
              "sweter", "top", "body", "spodnie", "jeansy", "legginsy", "pończochy", "rajstopy", "skarpetki", "buty",
              "botki", "kozaki", "szpilki", "obcasy", "rękawiczki", "kurtka", "płaszcz", "garnitur", "kombinezon",
              "mundur", "bielizna", "majtki", "stringi", "stanik", "bikini", "kostium", "gorset", "kapelusz",
              "czapka", "szalik", "pasek", "krawat", "lateks", "skóra", "koronka", "jedwab", "satyna", "denim"
            ]
          },
          // Turkish (tr): word after the term
          {
            terms: ["Siyah"],
            next: [
              "saç", "saçlar", "elbise", "etek", "mini etek", "gömlek", "bluz", "tişört", "kazak", "body", "pantolon",
              "kot", "tayt", "çorap", "külotlu çorap", "bot", "çizme", "ayakkabı", "topuklu", "eldiven", "ceket",
              "mont", "palto", "takım elbise", "tulum", "üniforma", "iç çamaşırı", "külot", "sütyen", "string",
              "bikini", "mayo", "korse", "şapka", "bere", "atkı", "kemer", "kravat", "lateks", "deri", "dantel",
              "ipek", "saten", "denim"
            ]
          },
          // Japanese (ja): word after the term
          {
            terms: ["ブラック"],
            next: [
              "ヘア", "ドレス", "ワンピース", "スカート", "ミニスカート", "シャツ", "ブラウス", "セーター", "トップス", "パンツ", "ジーンズ", "レギンス",
              "タイツ", "ストッキング", "パンスト", "ソックス", "ニーハイ", "ブーツ", "ハイヒール", "ヒール", "グローブ", "手袋", "ジャケット", "コート", "スーツ",
              "ユニフォーム", "ランジェリー", "下着", "ショーツ", "ビキニ", "水着", "コルセット", "帽子", "ベルト", "ネクタイ", "ラテックス", "レザー",
              "レース", "シルク", "サテン", "デニム"
            ]
          },
          // Arabic (ar): word before the term (adjective follows the noun)
          {
            terms: ["سوداء", "أسود"],
            prev: [
              "شعر", "الشعر", "فستان", "الفستان", "تنورة", "التنورة", "قميص", "بلوزة", "بنطال", "بنطلون", "جينز",
              "ليجنز", "جوارب", "الجوارب", "حذاء", "الحذاء", "أحذية", "كعب", "قفازات", "معطف", "سترة", "جاكيت",
              "بدلة", "زي", "ملابس داخلية", "لانجري", "سروال داخلي", "حمالة صدر", "بيكيني", "ملابس سباحة", "مشد",
              "قبعة", "وشاح", "حزام", "ربطة عنق", "لاتكس", "جلد", "دانتيل", "حرير", "ساتان", "دنيم"
            ]
          },
          // Indonesian (id): word before the term (adjective follows the noun)
          {
            terms: ["Hitam"],
            prev: [
              "rambut", "gaun", "baju", "rok", "rok mini", "kemeja", "blus", "kaos", "atasan", "celana", "jeans",
              "legging", "stoking", "kaus kaki", "sepatu", "bot", "sepatu hak", "sarung tangan", "jaket", "mantel",
              "jas", "seragam", "pakaian dalam", "lingerie", "celana dalam", "bra", "bikini", "baju renang", "korset",
              "topi", "syal", "ikat pinggang", "dasi", "lateks", "kulit", "renda", "sutra", "satin", "denim"
            ]
          }
        ],
        items: [
          // en
          "Black", "Blacked", "Ebony", "African", "Nubian", "Afro", "Black girl", "Black guy", "Black woman",
          // de
          "Schwarze", "Schwarzer", "Schwarzen", "Afrikanerin", "Afrikaner", "Afrikanisch", "Afrikanische",
          "Dunkelhäutig", "Dunkelhäutige",
          // es
          "Negra", "Negras", "Negro", "Negros", "Ébano", "Africana", "Africano", "Africanas",
          // fr
          "Noire", "Noires", "Ébène", "Africaine", "Africaines", "Africain",
          // it
          "Nera", "Nere", "Nero", "Neri", "Ebano", "Africane",
          // pt
          "Preta", "Pretas", "Preto", "Pretos", "Africanas",
          // nl
          "Zwart", "Zwarte", "Afrikaanse", "Afrikaans",
          // ru
          "Чёрная", "Черная", "Чёрные", "Черные", "Негр", "Негры", "Негритянка", "Африканка", "Африканская",
          "Чернокожая", "Чернокожий", "Эбони",
          // pl
          "Czarna", "Czarne", "Murzynka", "Murzyn", "Afrykańska", "Czarnoskóra",
          // tr
          "Siyah", "Zenci", "Afrikalı",
          // ja
          "黒人", "アフリカ系", "エボニー", "ブラック",
          // zh
          "黑人", "黑妹", "非洲", "非裔",
          // ko
          "흑인", "아프리카", "에보니",
          // th
          "คนผิวดำ", "แอฟริกัน",
          // ar
          "سوداء", "أسود", "أفريقية",
          // id
          "Hitam",
          // more tags
          "Ebonie", "Ebbony", "Ebonny", "Ebony babe", "Ebony milf", "Ebony amateur", "Ebony bbw", "Ebony mom",
          "Ebony queen", "Ebony goddess", "Ebony beauty", "Ebony slut", "Ebony wife", "Afro-Latina", "Afrolatina",
          "Afro girl", "Afro babe", "Afro woman", "Nubian queen", "Nubian goddess", "Nubian princess", "Black babe",
          "Black chick", "Black men", "Black women", "Black amateur", "Black bitch", "Black slut", "Black thot",
          "Black pussy", "Black ass", "Black booty", "Black thug", "Black mom", "Black wife", "Black MILF",
          "Black GF", "Black bbw", "Black lesbian", "Black gay", "Dark skin girl", "Big black", "Big black ass",
          "Big black booty", "Big black tits", "Big ebony", "Phat ass", "PAWG ebony",
          // more languages
          "Negra culona", "Negro pollón", "Pollón negro", "Polla negra", "Pauzudo negro", "Negrão", "Negona",
          "Neguinha", "Pretinha", "Pretão", "Mulata", "Mulata gostosa", "Rola preta", "Preta gostosa", "Blackette",
          "Métisse", "Blanche et noir", "Black bite", "Grosse bite noire", "Schwarzer Schwanz", "Mulattin", "Negrona",
          "Nero dotato", "Чернокожие", "Темнокожая", "Темнокожие", "Мулатка", "Мулатки", "Чёрный член",
          "Большой чёрный", "Czarnoskóre", "Siyahi", "Siyahi kadın", "黒人男優", "黒人巨根", "黒人ペニス", "黒人と白人", "黒人ハーフ",
          "ハーフ黒人", "黑人大屌", "黑大屌", "黑屌", "黑人巨根", "黑人女", "黑白配", "흑형", "흑누나", "흑인 대물", "흑인과 백인", "인종간 성관계", "سكس سود",
          "سكس زنوج", "نيك زنجي", "سكس افريقي"
        ]
      },
      {
        id: "ib-studios",
        name: "Interracial & Black: studios",
        kind: "studios",
        description: "Studios and sites focused on interracial or Black-performer content.",
        items: [
          "Blacked", "Blacked Raw", "BlackedRaw", "Black Spark", "Dogfart", "Dogfart Network",
          "Interracial Pass", "Blacks On Blondes", "Black Valley Girls", "Blcklist",
          // Urban X Award page and Dogfart network brands
          "Evasive Angles", "Alexander DeVoe Productions", "West Coast Productions", "Silverback Ent",
          "Mercenary Pictures", "Freaky Empire", "Black Rayne", "Black Reign", "LT Entertainment", "West Coast Flava",
          "Ty Lattimore Ent", "B. Pumper Productions", "Mr. Pete Vajazzled", "Vouyer Media", "Anabolic Digital",
          "Josh Stone Productions", "Chris Streams Productions", "Justin Slayer International",
          "Vince Voyeur Unleashed", "Blacks On Cougars", "Black Meat White Feet", "Cuckold Sessions",
          "Interracial Blowbang", "Gloryhole Initiations", "Dogfart Behind The Scenes", "Ebony Fetish Theater",
          "Caramel Vixen", "Big Dick Bitch", "Hot Wendy Williams"
        ]
      },
      {
        id: "ib-performers",
        name: "Black performers",
        kind: "performers",
        description: "Stage names of well-known Black performers (partial, from award pages and general knowledge).",
        items: [
          "Ana Foxxx", "Misty Stone", "Jada Fire", "Skin Diamond", "Nyomi Banxxx", "Marie Luv", "Capri Styles",
          "Kapri Styles", "Roxy Reynolds", "Imani Rose", "Lacey Duvalle", "Mya Nichole", "Cherokee D'Ass",
          "Sinnamon Love", "Jeannie Pepper", "Diamond Jackson", "Ayana Angel", "Sydnee Capri", "Carmen Hayes",
          "Ebony Ayes", "Daya Knight", "Kira Noir", "Osa Lovely", "Candice Nicole", "Ebony Mystique",
          "Layton Benton", "Crystal Clear", "Lexington Steele", "Mr. Marcus", "Prince Yashua", "Rico Strong",
          "Flash Brown", "Byron Long", "Brian Pumper", "Mr. Pete", "Justin Long", "Miles Long", "Isiah Maxwell",
          "Shane Diesel", "Sean Michaels", "Wesley Pipes", "Tyler Knight", "T.J. Cummings", "D-Snub",
          "Richard Mann",
          // Wikipedia category of African-American performers, plus award-page names
          "CoCo Brown", "Heather Hunter", "Angel Kelly", "Domonique Simone", "Vanessa Blue", "Johnnie Keyes",
          "Jax Slayher", "Rodney St. Cloud", "Ron Hightower", "Prince Yahshua", "Jasmine Webb", "Stacey Cash",
          "Sarah Banks", "Amilia Onyx", "Ariana Marie", "Chanell Heart", "Moriah Mills", "Demi Sutra", "Honey Gold",
          "Diamond Monroe"
        ]
      }
    ]
  },

  // ───────────────────────────────────────────────────────────── Asian
  {
    id: "asian",
    name: "Asian",
    description: "Asian vocabulary in many languages, pairing acronyms, nationalities, studios and performers.",
    lists: [
      {
        id: "as-terms",
        name: "Asian: keywords",
        kind: "keywords",
        boorus: ["asian", "asian_female", "asian_male", "asian_futa"],
        description: "'Asian' and related words in many languages, plus JAV.",
        default: false,
        items: [
          // en
          "Asian", "Asians", "Asia", "Oriental", "Asiatic", "JAV", "Jav uncensored",
          // de
          "Asiatisch", "Asiatin", "Asiatinnen", "Asiatische", "Asiate",
          // es / pt / it / fr
          "Asiática", "Asiático", "Asiaticas", "Asiatica", "Asiatico", "Asiatique", "Asiatiques",
          // nl
          "Aziatische", "Aziatisch", "Aziatische vrouw",
          // ru
          "Азиатка", "Азиатки", "Азиатская", "Азиатский", "Азиаты",
          // pl
          "Azjatka", "Azjatki", "Azjatycka",
          // tr
          "Asyalı", "Uzak Doğulu",
          // ja
          "アジア", "アジア人", "アジア系", "東洋人",
          // zh
          "亚洲", "亞洲", "亚洲人", "亞洲人",
          // ko
          "아시아", "아시안", "동양인",
          // th
          "เอเชีย",
          // ar
          "آسيوية", "آسيوي"
        ]
      },
      {
        id: "as-pairings",
        name: "Asian: pairing acronyms",
        kind: "keywords",
        description: "WMAF, AMWF, AFWM, WFAM and similar.",
        default: false,
        items: ["WMAF", "AMWF", "AFWM", "WFAM", "AMBF", "BMAF"]
      },
      {
        id: "as-nationalities",
        name: "Asian: nationalities (broad)",
        kind: "keywords",
        boorus: ["japanese_female", "japanese_male", "chinese_female", "chinese_male", "korean_female", "korean_male", "thai", "vietnamese", "filipina", "taiwanese", "indonesian"],
        description: "East and Southeast Asian nationality words in many languages. Off by default because it is broad.",
        default: false,
        items: [
          // en
          "Japanese", "Korean", "Chinese", "Thai", "Filipina", "Vietnamese", "Indonesian", "Malaysian",
          "Taiwanese", "Cambodian",
          // de
          "Japanerin", "Japanisch", "Chinesin", "Chinesisch", "Koreanerin", "Koreanisch", "Thailänderin",
          "Vietnamesin",
          // es
          "Japonesa", "Coreana", "Tailandesa", "Filipina", "Vietnamita", "Chinita",
          // fr
          "Japonaise", "Chinoise", "Coréenne", "Thaïlandaise", "Vietnamienne",
          // it
          "Giapponese", "Cinese", "Thailandese", "Filippina",
          // pt
          "Chinesa", "Japonesinha",
          // nl
          "Japanse", "Chinese", "Koreaanse", "Thaise",
          // ru
          "Японка", "Японские", "Китаянка", "Китайская", "Кореянка", "Корейская", "Тайка", "Вьетнамка",
          "Филиппинка",
          // pl
          "Japonka", "Chinka", "Koreanka", "Tajka", "Wietnamka",
          // ja
          "日本人", "中国人", "韓国人", "台湾人", "タイ人", "フィリピン人",
          // zh
          "日本人", "中国人", "韩国人", "韓國人", "泰国人", "泰國人", "越南人", "菲律宾人",
          // ko
          "일본인", "중국인", "한국인", "태국인", "베트남인",
          // th
          "สาวญี่ปุ่น", "สาวเกาหลี", "สาวจีน"
        ]
      },
      {
        id: "as-southasian",
        name: "South Asian: keywords",
        kind: "keywords",
        boorus: ["indian", "desi", "south_asian"],
        description: "Desi, Indian and related regional words. Off by default because it is broad.",
        default: false,
        items: [
          "Desi", "Indian", "Bhabhi", "Mallu", "Tamil", "Telugu", "Punjabi", "Pakistani", "Bengali", "Hindi",
          "देसी", "भाभी", "भारतीय"
        ]
      },
      {
        id: "as-studios",
        name: "Asian: studios",
        kind: "studios",
        description: "Japanese AV studios and labels (Latin and native script) plus a few Western sites.",
        default: false,
        items: [
          "Alice Japan", "Atlas21", "CineMagic", "Crystal-Eizou", "Glory Quest", "Hokuto Corporation",
          "IdeaPocket", "Idea Pocket", "Japan Home Video", "KM Produce", "Kuki Inc", "Million Film", "Moodyz",
          "Muteki", "S1 No. 1 Style", "Soft On Demand", "Total Media Agency", "Try-Heart", "Wanz Factory",
          "Tokyo Hot", "Tokyo-Hot", "Caribbeancom", "1Pondo", "Heyzo", "Pacopacomama", "Muramura", "10musume",
          "Kin8tengoku", "Asian Sex Diary",
          "ムーディーズ", "アイデアポケット", "ソフト・オン・デマンド", "エスワン", "一本道", "カリビアンコム",
          "パコパコママ", "天然むすめ",
          // Wikipedia JAV studio category and general knowledge
          "Athena Eizou", "Attackers", "Hot Entertainment", "OP Eiga", "Shuttle Japan", "V&R Planning",
          "Waap Entertainment", "SexiA", "R18.com", "FANZA", "Faleno", "Tameike Goro", "E-Body", "Honnaka",
          "Nagae Style", "Mousozoku", "Kanbi", "Hajime Kikaku", "Gachinco", "Nyoshin", "FC2 PPV"
        ]
      },
      {
        id: "as-performers",
        name: "Asian performers",
        kind: "performers",
        description: "Stage names of well-known Asian performers, including Japanese names in native script (partial).",
        default: false,
        items: [
          "Asa Akira", "Asia Carrera", "Kobe Tai", "Linda Wong", "Katsuni", "Jessica Bangkok", "Annie Cruz",
          "Jade Marcela", "Tera Patrick", "Mika Tan", "Kalina Ryu", "Alina Li", "Vina Sky", "Lulu Chu",
          "Marica Hase", "Kimmy Kimm", "Maria Ozawa", "Sora Aoi", "Yui Hatano", "Eimi Fukada", "Ai Uehara",
          "Saori Hara", "Rin Sakuragi", "Julia Boin", "Miku Ohashi", "Akiho Yoshizawa", "Saki Kozai",
          "Kaoru Kuroki", "An Nanba", "Alala Kurosawa", "Ganari Takahashi",
          "蒼井そら", "波多野結衣", "深田えいみ", "上原亜衣", "原紗央莉", "吉沢明歩", "大橋未久",
          "小澤マリア", "小沢マリア"
        ]
      }
    ]
  },

  // ───────────────────────────────────────────────────────────── Trans
  {
    id: "trans",
    name: "Trans",
    description: "Trans vocabulary in many languages (neutral terms and slang kept separate), studios and performers.",
    lists: [
      {
        id: "tr-terms",
        name: "Trans: neutral terms",
        kind: "keywords",
        boorus: ["transgender", "transgender_woman", "transgender_male", "trans_woman", "trans_man", "trans_girl", "transfem", "futanari", "futa", "futa_only", "futa_on_female", "futa_on_male", "futa_on_futa", "futa_with_female", "futa_sans_pussy", "futa_focus", "futadom"],
        description: "Trans, transgender, transsexual and equivalents in many languages.",
        items: [
          // en
          "Trans", "Transgender", "Transsexual", "Transexual", "Trans woman", "Trans women", "Trans girl",
          "Transwoman", "Tgirl", "T-Girl", "T girl", "Tgurl", "T-Gurl", "T boy", "Tboy",
          "Trans man", "Trans men", "Trans guy", "Trans boy", "Trans male", "Trans female", "Trans babe", "Trans chick",
          "Transfem", "Transfeminine", "Transmasc", "Transmasculine", "Transmale", "Transfemale", "=MTF", "=FTM",
          "Kathoey", "Katoey", "Hijra",
          // de
          "Transsexuelle", "Transsexuell", "Transfrau", "Transgender",
          // es / pt
          "Transexuales", "Transexuais", "Mujer trans", "Mulher trans", "Transgénero", "Transgênero",
          // fr
          "Transsexuel", "Transgenre",
          // it
          "Transessuale", "Transessuali",
          // nl
          "Transseksueel", "Transseksuele",
          // ru
          "Транс", "Трансы", "Трансгендер", "Транссексуал", "Транссексуалка", "Трансгендерная",
          // pl
          "Transseksualistka", "Transseksualny", "Transpłciowa",
          // tr
          "Transseksüel",
          // ja
          "トランスジェンダー", "トランスセクシャル", "トランス女性",
          // zh
          "跨性别", "跨性別", "变性人", "變性人",
          // ko
          "트랜스젠더", "트랜스", "성전환",
          // th
          "ทรานส์", "ข้ามเพศ",
          // vi
          "Chuyển giới",
          // ar
          "متحول", "متحولة", "ترانس",
          // id
          "Transeksual",
          // futanari (fictional): the word is the same in most languages, plus ja / zh / ko / ru / th / ar
          "Futanari", "Futanarí", "Futa", "ふたなり", "フタナリ", "扶她", "扶他", "후타나리", "Футанари", "ฟุตานาริ", "فوتاناري"
        ]
      },
      {
        id: "tr-slang",
        name: "Trans: slang & slurs",
        kind: "keywords",
        boorus: ["shemale", "newhalf"],
        description: "Slang and derogatory terms commonly used as site tags. Kept separate so you can pick.",
        items: [
          // en
          "Tranny", "Trannies", "Trannys", "Shemale", "Shemales", "She-male", "Ladyboy", "Lady boy", "Lady-boy",
          "He-she", "Heshe", "Newhalf", "New half", "Dickgirl", "Dick girl", "Dickgirls",
          "Trannie", "Tranni", "Trany", "She male", "Shemail", "Sheboy", "Ladyboi", "Lady boi", "Ladyman", "Lady man",
          "Trap", "=TS",
          // "...cock" / "...dick" compounds (a space also matches the glued form: "babe cock" = "babecock")
          "Girlcock", "Girl cock", "Babecock", "Babe cock", "Femcock", "Fem cock", "Ladycock", "Lady cock", "Shecock",
          "She cock", "Chickcock", "Chick cock", "Womancock", "Woman cock", "Cockgirl", "Cock girl", "Cockbabe", "Cock babe",
          "Girldick", "Girl dick", "Babedick", "Babe dick", "Femdick", "Fem dick", "Ladydick", "Lady dick", "Shedick",
          "She dick", "Dickbabe", "Dick babe", "Dickchick", "Dick chick", "Dickwoman", "Dick woman", "Dickfem", "Dick fem",
          "Cuntboy", "Cunt boy", "Cuntboi", "Cunt boi", "Boypussy", "Boy pussy", "Mangina",
          "Hermaphrodite", "Hermaphrodites", "Hermie",
          // "girl/chick with a dick" phrasing
          "Girl with a dick", "Girl with dick", "Girl with a cock", "Girl with cock", "Girls with dicks", "Girls with cocks",
          "Chick with a dick", "Chick with dick", "Chicks with dicks", "Chicks with cocks", "Chix with dix",
          "Babe with a dick", "Babe with a cock", "Babes with dicks", "Woman with a dick", "Woman with a penis",
          "Women with dicks", "Woman with a cock", "Lady with a dick", "Ladies with dicks",
          // de
          "Transe", "Transen",
          // es / pt
          "Travesti", "Travestis", "Trava", "Travas", "Traveco", "Travecos", "Chica con pene", "Chicas con pene",
          "Mujer con pene", "Chica con polla", "Chicas con polla",
          // fr / it / nl / tr
          "Travestito", "Travestiti", "Travestiet",
          // ru
          "Шимейл", "Шемейл", "Трансуха", "Трансушка", "Трансвестит", "Ледибой", "Леди-бой",
          // pl
          "Transwestyta",
          // ja
          "ニューハーフ", "シーメール", "レディボーイ",
          // zh
          "人妖",
          // ko
          "시메일", "쉬메일", "레이디보이",
          // th
          "สาวประเภทสอง", "กะเทย", "เลดี้บอย",
          // ar
          "شيميل", "ليدي بوي",
          // id
          "Waria", "Bencong"
        ]
      },
      {
        id: "tr-studios",
        name: "Trans: studios & sites",
        kind: "studios",
        description: "Studios, labels and sites focused on trans performers.",
        items: [
          "Grooby", "Grooby Girls", "GroobyGirls", "Shemale Yum", "ShemaleYum", "Ladyboy-Ladyboy",
          "Ladyboy Ladyboy", "SheMaleJapan", "Shemale.xxx", "Tgirls.xxx", "Tgirls.porn", "Tranny Vice",
          "Shemale Shenanigans", "Trans-Tastic Four", "Euro-Tgirls", "Trans Angels", "TransAngels",
          "TransSensual", "Transfixed", "Transfuxed", "Trans500", "TS Pussy Hunters", "TS Seduction",
          "Trannywood", "Bonus Hole Boys",
          // Grooby sub-brands (Wikipedia)
          "Groobybucks", "Real Fucking Girls", "The Transsexual Housewives of Hollywood",
          "Domino Presley's House of Whores"
        ]
      },
      {
        id: "tr-performers",
        name: "Trans performers",
        kind: "performers",
        description: "Stage names from AVN award pages and similar (partial).",
        items: [
          "TS Madison", "Vaniity", "Gia Darling", "Vo D'Balm", "Fabiane de la Costa", "Joanna Jet", "Nomi X",
          "Vicki Richter", "Danielle Foxxx", "Fabiola Mebarek", "Buck Angel", "Allanah Starr", "Holly Sweet",
          "Khloe Hart", "Sexy Jade", "Yasmin Lee", "Carla Novaes", "Thays Schiavinato", "Brittany Coxxx",
          "Natassia Dreams", "Jesse Flores", "Jessica Host", "Kimber James", "Olivia Love", "Anna Paula",
          "Hazel Tucker", "Bailey Jay", "Morgan Bailey", "Natalia Coxxx", "Amy Daly", "Mia Isabella",
          "Madison Montag", "Domino Presley", "Aly Sinclair", "Brittany St. Jordan", "Juliette Stray",
          "Danni Daniels", "Eva Lin", "Venus Lux", "Sunshyne Monroe", "Tiffany Starr", "Wendy Summers",
          "Sarina Valentina", "Danika Dreamz", "Kelli Lox", "Carmen Moore", "Jonelle Brooks", "Chanel Couture",
          "James Darling", "Jessy Dubai", "Kelly Klaymour", "Chelsea Poe", "Tyra Scott", "Delia DeLions",
          "Aubrey Kate", "Kylie Maria", "Holly Parker", "Michelle Austin", "Aspen Brooks", "Nina Lawless",
          "Chelsea Marie", "Isabella Sorrenti", "Stefani Special", "Casey Kisses", "Natalie Mars", "Tori Mayes",
          "Marissa Minx", "Mandy Mitchell", "Chanel Santini", "Alexa Scout", "Freya Wynn", "Shiri Allwood",
          "Kayleigh Coxx", "Korra Del Rio", "Khloe Kay", "Lena Kelly", "Annabelle Lane", "Tyler St. Syn",
          "Ella Hollywood", "Lianna Lawson", "Ryder Monroe", "Jenna Gargles", "Lena Moon", "Melanie Brooks",
          "Erica Cherry", "Nicole Knight", "Ivory Mayhem", "Roxxie Moth", "Angelina Please", "Crystal Thayer",
          "Janie Blade", "Ariel Demure", "Kasey Kei", "Pixi Lust", "Cherry Mavrik", "Eva Maxim", "Lola Morena",
          "Jade Venus", "Valeria Atreides", "Zariah Aura", "Asia Belle", "Tori Easton", "Gracie Jane",
          "Brittney Kade", "Ember Fiera", "Angellica Good", "Leilani Li", "Eros Orisha", "Amanda Riley",
          "Victoria Grant", "Blake Lovely", "Avery Lust", "Andylynn Payne", "Autumn Rain", "Grazyeli Silva",
          "Jane Starr", "Cyd St. Vincent", "Nica Noelle", "Tobi Hill-Meyer", "Dex Hardlove", "Billy Castro",
          // AVN and Grooby pages
          "Anna Paula Samadat", "Hera C", "Izzy Wilde", "Shiri Trap", "Vixxen Goddess", "Yasmine Lee", "Drew Deveaux",
          "Viktor Belmont", "Eddie Wood", "Kimberly Devine"
        ]
      }
    ]
  },

  // ───────────────────────────────────────────────────────────── Gay
  {
    id: "gay",
    name: "Gay",
    description: "Gay vocabulary in many languages, studios and performers.",
    lists: [
      {
        id: "gy-terms",
        name: "Gay: keywords",
        kind: "keywords",
        boorus: ["gay", "gay_sex", "yaoi", "male/male", "homosexual"],
        description: "Gay, homosexual and equivalents in many languages.",
        items: [
          // en
          "Gay", "Gays", "Homosexual", "Homosexuals", "Gay porn", "Gayporn", "Gay sex",
          // de
          "Schwul", "Schwule", "Schwuler", "Schwulen", "Homosexuell", "Homo", "Homos",
          // es / pt / it
          "Homosexuales", "Homossexual", "Homossexuais", "Omosessuale", "Omosessuali",
          // fr
          "Homosexuel", "Homosexuels",
          // nl
          "Homoseksueel", "Homofiel",
          // ru
          "Гей", "Геи", "Гомосексуал", "Гомосексуалист", "Гейский", "Гейское",
          // pl
          "Gej", "Geje", "Homoseksualny", "Homoseksualista", "Gejowskie",
          // tr
          "Gey", "Eşcinsel",
          // ja
          "ゲイ", "ホモ", "男同士", "同性愛",
          // zh
          "男同", "男同性恋", "男同性戀", "同性恋", "同性戀", "男男", "基佬",
          // ko
          "게이", "동성애", "동성애자",
          // th
          "เกย์",
          // vi
          "Đồng tính",
          // ar
          "مثلي", "مثليين",
          // id
          "Homoseksual",
          // genre terms
          "Yaoi", "やおい", "Bara", "=UAI"
        ]
      },
      {
        id: "gy-slang",
        name: "Gay: slang & scene terms",
        kind: "keywords",
        boorus: ["twink"],
        description: "Twink and similar scene vocabulary.",
        items: ["Twink", "Twinks", "Twunk", "Twunks", "Gay for pay", "Gay-for-pay", "M2M", "Man on man"]
      },
      {
        id: "gy-studios",
        name: "Gay: studios",
        kind: "studios",
        description: "Studios and sites focused on gay content.",
        items: [
          "Athletic Model Guild", "BelAmi", "Bel Ami", "Cazzo Film", "Coat Corporation", "Cobra Video",
          "CockyBoys", "Colt Studio", "Corbin Fisher", "Eurocreme", "Falcon Studios", "Flava Works",
          "French Twinks", "Lucas Entertainment", "Nova Studios", "Pink and White Productions",
          "Raging Stallion", "Sean Cody", "Titan Media", "Treasure Island Media", "Triga Films", "Men.com",
          "NakedSword", "Randy Blue", "Hot House", "Helix Studios", "Bromo", "Dominic Ford", "HotMale",
          "Crashpad Series",
          // Wikipedia studio lists
          "Kristen Bjorn", "Kristen Bjorn Productions", "Cadinot", "Jean Daniel Cadinot", "Old Reliable",
          "PeterFever", "Peter Fever", "William Higgins", "Hand in Hand Films", "Spunk Video",
          "Hot House Entertainment", "Channel 1 Releasing", "Jaguar Productions", "Gino Pictures", "All Worlds Video",
          "Troika Films", "Jet Set Productions", "Rascal Video", "Buckshot Productions", "Disruptive Films",
          "Colt Studio Group", "Falcon Entertainment", "Bel Ami Online"
        ]
      },
      {
        id: "gy-performers",
        name: "Gay performers",
        kind: "performers",
        description: "Stage names from Wikipedia's list of gay-film performers (partial; generic names removed).",
        items: [
          "Adam Killian", "Adam Ramzi", "Adam Russo", "Aiden Shaw", "Al Parker", "Arad Winwin", "Armond Rizzo",
          "Arpad Miklos", "Austin Wolf", "Bastian Karim", "Billy Herrington", "Blake Harper", "Boomer Banks",
          "Brenner Bolton", "Brent Corrigan", "Brent Everett", "Brody Blomqvist", "Carlo Masi", "Carter Collins",
          "Casey Donovan", "Charlie Cherry", "Chi Chi LaRue", "Christian Duffy", "Colby Jansen", "Colby Keller",
          "Cole Tucker", "Colton Ford", "Dakota Payne", "Dallas Steele", "Dani Robles", "Dante Colle",
          "Danny Wylde", "Darius Ferdynand", "Derek Kage", "Dirk Caber", "Drake Von", "Erik Rhodes",
          "Eric Stryker", "Flex-Deon Blake", "François Sagat", "Francois Sagat", "Fred Halsted", "Gabriel Clark",
          "Griffin Barrows", "Gus Mattox", "Hector de Silva", "Hoyt Kogan", "Igor Natenko", "J.D. Slater",
          "Jack Harrer", "Jack Radcliffe", "Jack Wrangler", "Jake Andrews", "Jeff Stryker", "Jesse Jackman",
          "Jim Steel", "Joe Gage", "Joel Birkin", "Joey Mills", "Joey Stefano", "Johnny Hazzard", "Johnny Rapid",
          "Jon Vincent", "Josh Weston", "Kazuhito Tadano", "Ken Sprague", "Kevin Falk", "Kevin Warhol",
          "Kip Noll", "Koh Masaki", "Kurt Lockwood", "Kurt Marshall", "Lane V. Rogers", "Leo Ford",
          "Legrand Wolf", "Logan McCree", "Louis Ricaute", "Lukas Ridgeston", "Malik Delgaty", "Manuel Skye",
          "Marc Stevens", "Matthew Camp", "Max Konnor", "Michael DelRay", "Michael Lucas", "Mike De Marko",
          "Nick Capra", "Noah Segsy", "Paddy O'Brian", "Paul Barresi", "Peter Berlin", "Quentin Gainz",
          "Reno Gold", "Rich Merritt", "Rick Cassidy", "Rhyheim Shabazz", "Robert Mimra", "Robert Van Damme",
          "Rocco Steele", "Rod Barry", "Rogan Richards", "Roman Todd", "Ryan Driller", "Ryan Idol", "Ryan Orion",
          "Sam Jensen Page", "Scott Masters", "Scott O'Hara", "Sean Zevran", "Seth Peterson", "Seth Santoro",
          "Steve Brockman", "Tag Eriksson", "Teddy Torres", "Tim Kruger", "Tiger Tyson", "Tim Barnett",
          "Topher DiMaggio", "Ty Mitchell", "Viktor Rom", "Wade Nichols", "Will Wikle", "Woody Fox",
          "Yusaf Mack", "Zak Spears", "Zebedy Colt",
          // GayVN award pages
          "Cade Maddox", "Wilfried Knight", "Conner Habib", "Phoenix Fellington", "Alam Wernik", "Jackson Wild",
          "Ricky Sinz", "DeAngelo Jackson", "Tuck Johnson", "Tommy Ruckus", "Jewel Diamant", "Jake Deckard",
          "Matthew Rush", "Tag Adams", "Roman Heart", "Vince Rockland", "Nic Sahara", "Drew Valentino", "Cole Connor",
          "Diego Sans", "Bret Wolfe", "Michael Soldier"
        ]
      }
    ]
  },

  // ───────────────────────────────────────────────────────────── Femboy & crossdressing
  {
    id: "femboy",
    name: "Femboy & crossdressing",
    description: "Femboy, sissy and crossdressing vocabulary in many languages.",
    lists: [
      {
        id: "fb-terms",
        name: "Femboy & crossdressing: keywords",
        kind: "keywords",
        boorus: ["femboy", "trap", "otoko_no_ko", "sissy", "crossdressing", "feminine_male"],
        description: "Femboy, crossdresser and equivalents in many languages.",
        items: [
          // en
          "Femboy", "Femboys", "Femboi", "Fem boy", "Femme boy", "Sissy", "Sissies", "Crossdresser",
          "Cross-dresser", "Crossdressers", "Crossdressing", "Cross dressing",
          // de
          "Transvestit", "Transvestiten",
          // ru
          "Фембой", "Фембои", "Кроссдрессер", "Кроссдрессинг", "Сисси",
          // ja
          "男の娘", "女装", "女装子", "女装男子",
          // zh
          "伪娘", "偽娘", "男娘", "女装", "女裝",
          // ko
          "여장", "여장남자", "펨보이",
          // th
          "เฟมบอย",
          // Femboy article
          "フェムボーイ", "فم‌بوی"
        ]
      }
    ]
  },

  // ───────────────────────────────────────────────────────────── Step-family
  {
    id: "step-family",
    name: "Step-family",
    description: "The 'step-' category: step-parent, step-sibling and step-child roleplay tags in many languages.",
    lists: [
      {
        id: "sf-parents",
        name: "Step-parents",
        kind: "keywords",
        boorus: ["stepmother", "stepmom", "stepfather", "stepdad", "stepmother_and_stepson", "stepmother_and_stepdaughter", "stepfather_and_stepdaughter", "stepfather_and_stepson"],
        description: "Step-mom, step-dad and equivalents. 'Step mom', 'step-mom' and 'stepmom' all match.",
        default: false,
        items: [
          // en
          "Step mom", "Step mother", "Step mommy", "Step mum", "Step dad", "Step father", "Step daddy",
          "Step parent", "Step parents", "Step milf",
          // de
          "Stiefmutter", "Stiefmama", "Stiefmami", "Stiefvater", "Stiefpapa", "Stiefeltern",
          // es
          "Madrastra", "Padrastro",
          // pt
          "Madrasta", "Padrasto",
          // fr
          "Belle-mère", "Beau-père",
          // it
          "Matrigna", "Patrigno",
          // nl
          "Stiefmoeder", "Stiefvader", "Stiefmama", "Stiefpapa",
          // sv / da / no
          "Styvmamma", "Styvpappa", "Styvmor", "Styvfar", "Stedmor", "Stedfar",
          // ru
          "Мачеха", "Мачехи", "Мачеху", "Мачехой", "Отчим", "Отчима", "Отчиму", "Отчимом",
          // pl
          "Macocha", "Macochy", "Ojczym", "Ojczyma",
          // cs / hu
          "Nevlastní matka", "Nevlastní otec", "Mostohaanya", "Mostohaapa",
          // tr
          "Üvey anne", "Üvey baba", "Üvey ana",
          // ja
          "義母", "義父", "継母", "継父", "義理の母", "義理の父",
          // zh
          "继母", "繼母", "继父", "繼父", "后妈", "後媽", "后爸", "後爸",
          // ko
          "의붓엄마", "의붓아빠", "새엄마", "새아빠", "계모", "계부",
          // th
          "แม่เลี้ยง", "พ่อเลี้ยง",
          // ar
          "زوجة الأب", "زوج الأم",
          // id / vi
          "Ibu tiri", "Ayah tiri", "Mẹ kế", "Bố dượng", "Cha dượng"
        ]
      },
      {
        id: "sf-siblings",
        name: "Step-siblings",
        kind: "keywords",
        boorus: ["stepsibling", "stepsiblings", "stepsister", "stepbrother"],
        description: "Step-sister, step-brother and equivalents.",
        default: false,
        items: [
          // en
          "Step sister", "Step sis", "Step brother", "Step bro", "Step sibling", "Step siblings",
          // de
          "Stiefschwester", "Stiefbruder", "Stiefgeschwister",
          // es
          "Hermanastra", "Hermanastro", "Hermanastros",
          // pt
          "Meia-irmã", "Irmã postiça", "Irmão postiço",
          // fr
          "Demi-sœur", "Demi-soeur", "Demi-frère",
          // it
          "Sorellastra", "Fratellastro",
          // nl
          "Stiefzus", "Stiefzusje", "Stiefbroer", "Stiefbroertje",
          // sv
          "Styvsyster", "Styvbror",
          // ru
          "Сводная сестра", "Сводную сестру", "Сводной сестрой", "Сводная сестричка", "Сводный брат",
          "Сводного брата", "Сводному брату", "Сводным братом", "Сводные",
          // pl
          "Przyrodnia siostra", "Przyrodni brat", "Przyrodnią siostrę", "Przyrodniego brata",
          // cs / hu
          "Nevlastní sestra", "Nevlastní bratr", "Mostohatestvér", "Mostohanővér",
          // tr
          "Üvey kardeş", "Üvey abla", "Üvey abi",
          // ja
          "義姉", "義妹", "義兄", "義弟", "義理の姉", "義理の妹", "義理の兄", "義理の弟",
          // zh
          "继姐", "繼姐", "继妹", "繼妹", "继兄", "繼兄", "继弟", "繼弟",
          // ko
          "의붓누나", "의붓동생", "의붓오빠", "의붓언니", "의붓남매",
          // id
          "Kakak tiri", "Adik tiri", "Saudara tiri"
        ]
      },
      {
        id: "sf-children",
        name: "Step-children",
        kind: "keywords",
        boorus: ["stepson", "stepdaughter"],
        description: "Step-son, step-daughter and equivalents.",
        default: false,
        items: [
          // en
          "Step son", "Step daughter", "Step child", "Step kid", "Step children",
          // de
          "Stiefsohn", "Stieftochter", "Stiefkind",
          // es
          "Hijastra", "Hijastro",
          // pt
          "Enteada", "Enteado",
          // fr
          "Belle-fille", "Beau-fils",
          // it
          "Figliastra", "Figliastro",
          // nl
          "Stiefzoon", "Stiefdochter",
          // sv
          "Styvdotter", "Styvson",
          // ru
          "Падчерица", "Падчерицу", "Падчерицы", "Падчерицей", "Пасынок", "Пасынка",
          // pl
          "Pasierbica", "Pasierb",
          // tr
          "Üvey kız", "Üvey oğul",
          // ja
          "継娘", "継息子", "義理の娘", "義理の息子",
          // zh
          "继女", "繼女", "继子", "繼子",
          // ko
          "의붓딸", "의붓아들",
          // th
          "ลูกเลี้ยง",
          // id
          "Anak tiri"
        ]
      },
      {
        id: "sf-general",
        name: "Step-family: general terms",
        kind: "keywords",
        boorus: ["step-incest", "stepcest"],
        description: "Family-level words such as step-family and step fantasy.",
        default: false,
        items: [
          "Step family", "Step fam", "Step fantasy", "Step incest",
          "Stieffamilie", "Familia por afinidad", "Famille recomposée", "Famiglia allargata",
          "Сводные брат и сестра", "継家族",
          // more step-family terms
          "Step aunt", "Step uncle", "Step cousin", "Step niece", "Step nephew", "Step grandma", "Step grandpa",
          "Fauxcest", "Step roleplay", "Stepfamily roleplay", "Step taboo", "My friend's hot mom", "New stepmom",
          "Stieftante", "Stiefonkel", "Stiefoma", "Hijastros", "Padrastro e hijastra", "Madrastra e hijastro",
          "Madrastinha", "Meio-irmão", "Sorellastra e fratellastro", "Matrigna e figliastro", "Stedsøster",
          "Stedbror", "Äitipuoli", "Isäpuoli", "Velipuoli", "Sisarpuoli", "Tytärpuoli", "Poikapuoli", "Мачуха",
          "Вітчим", "Зведена сестра", "Зведений брат", "Падчерка", "Пасинок", "Мащеха", "Доведена сестра",
          "Доведен брат", "Przyrodnie rodzeństwo", "Macecha", "Otčím", "Nevlastní dcera", "Nevlastní syn",
          "Mostohalány", "Mostohafiú", "Mamă vitregă", "Tată vitreg", "Soră vitregă", "Frate vitreg", "Fiică vitregă",
          "Fiu vitreg", "Maćeha", "Očuh", "Pastorka", "Pastorak", "Polusestra", "Polubrat", "Μητριά", "Πατριός",
          "Üvey evlat", "Üvey kız kardeş", "Üvey erkek kardeş", "אמא חורגת", "אבא חורג", "אחות חורגת", "אח חורג",
          "בת חורגת", "בן חורג", "نامادری", "ناپدری", "ناخواهری", "ناتنی", "ربيبة", "زوجة أبي", "सौतेली माँ",
          "सौतेला बाप", "सौतेली बहन", "सौतेला भाई", "सौतेली बेटी", "सौतेला बेटा", "Sauteli maa", "Sauteli behen",
          "Sautela bhai", "Devar bhabhi", "Jija saali", "Sasur bahu", "Desi bhabhi", "義理の姉妹", "義理の兄妹", "義兄妹", "義姉弟",
          "継子", "継兄妹", "ステップマザー", "ステップファーザー", "ステップシスター", "ステップブラザー", "ステップファミリー", "后母", "後母", "继兄妹", "繼兄妹", "继姐弟",
          "繼姐弟", "继母子", "繼母子", "继父女", "繼父女", "의붓아버지", "의붓어머니", "의붓가족", "의붓자매", "의붓형제", "Bapak tiri"
        ]
      },
      {
        id: "sf-studios",
        name: "Step-family: series & studios (partial)",
        kind: "studios",
        description: "A few well-known sites and series built around step-family roleplay. Incomplete; most of the category shows up through the keyword lists.",
        default: false,
        items: [
          "Step Siblings Caught", "Family Strokes", "Taboo Heat", "Sis Loves Me", "Dad Crush", "Mommy's Girl",
          "Brother Crush",
          // TeamSkeet, Adult Time and Naughty America brands
          "Pure Taboo", "Sweet Sinner", "Family Sinners", "My Family Pies", "Perv Mom", "Moms Teach Sex",
          "Bratty Sis", "Mom Swap", "Mom Is Horny", "Mom4K", "Mylf", "My Friend's Hot Mom", "My Dad's Hot Girlfriend"
        ]
      }
    ]
  }
];

// ───────────────────────────────────────────────────────────── New topics
// A term that starts with "=" is case-sensitive ("=AI" matches "AI" but not "Ai" or "ai").

KWF_CATALOG.push(

  // ─────────────────────────────────────────────────────────── Group sex
  {
    id: "group-sex",
    name: "Group sex",
    description: "Gangbang, orgy, bukkake and similar, in many languages. Threesomes are a separate list.",
    lists: [
      {
        id: "gr-terms",
        name: "Gangbang, orgy, bukkake: keywords",
        kind: "keywords",
        boorus: ["group_sex", "gangbang", "orgy", "double_penetration", "spitroast", "bukkake", "reverse_gangbang", "daisy_chain"],
        description: "Group-sex terms in many languages.",
        items: [
          // en
          "Gangbang", "Gang bang", "Gangbangs", "Gangbanged", "Reverse gangbang", "Orgy", "Orgies", "Bukkake",
          "Bukake", "Gokkun", "Group sex", "Groupsex", "Group orgy", "Sex party", "Sexparty", "Swinger",
          "Swingers", "Swinger party",
          // de
          "Gruppensex", "Orgie", "Orgien", "Gruppenfick",
          // es
          "Orgía", "Orgias", "Sexo en grupo", "Sexo grupal",
          // fr
          "Partouze", "Partouzes", "Sexe en groupe", "Échangisme",
          // it
          "Orgia", "Sesso di gruppo",
          // pt
          "Suruba", "Sexo em grupo",
          // nl
          "Groepsseks",
          // ru
          "Групповуха", "Групповой секс", "Оргия", "Оргии", "Гэнгбэнг", "Гангбанг", "Буккаке", "Свингеры",
          // pl
          "Seks grupowy", "Swingersi",
          // tr
          "Grup seks", "Orgi",
          // ja
          "乱交", "乱交パーティー", "ぶっかけ", "ブッカケ", "スワッピング", "複数プレイ", "ごっくん", "ゴックン",
          // zh
          "群交", "亂交", "多人运动", "多人運動",
          // ko
          "난교", "그룹섹스", "스와핑",
          // ar / id
          "جنس جماعي", "Seks grup",
          // more group, swap and swinger terms
          "Gang-bang", "Blowbang", "Blow bang", "Spitroast", "Spit roast", "Spitroasted", "Double penetration",
          "Double stuffed", "Triple penetration", "=DP", "=DAP", "Group fuck", "Group creampie", "Creampie gangbang",
          "Bukkake party", "Cum party", "Swap party", "Partner swap", "Couple swap", "Swinger club", "Swingers club",
          "Swinger couple", "Sex club party", "Orgy room", "Massive orgy", "Fuck party", "Fuckfest", "Gangbang party",
          "Gangbang audition", "Cuckold gangbang", "Interracial gangbang", "Gloryhole gangbang", "Swingerclub",
          "Swingerparty", "Partnertausch", "Gangbang-Party", "Doppelpenetration", "Doppelte Penetration",
          "Spermaparty", "Club libertin", "Soirée libertine", "Sexe à plusieurs", "Couple échangiste",
          "Soirée échangiste", "Partouzeuse", "Intercambio de parejas", "Intercambio de esposas", "Fiesta swinger",
          "Club swinger", "Doble penetración", "Troca de casais", "Troca de esposas", "Casal swing", "Surubão",
          "Surubinha", "Festa swing", "Dupla penetração", "Scambisti", "Scambio di coppia", "Scambio di coppie",
          "Doppia penetrazione", "Festa scambista", "Partnerruil", "Dubbele penetratie", "Обмен партнерами",
          "Обмен жёнами", "Свингер", "Секс вчетвером", "Групповое порно", "Двойное проникновение", "=ДП", "Букаке",
          "Буккакэ", "Гэнг бэнг", "Гангбэнг", "Груповуха", "Груповий секс", "Свінгери", "Оргія", "Wymiana żon",
          "Wymiana partnerów", "Grupówka", "Podwójna penetracja", "Skupinový sex", "Swingeři", "Csoportszex",
          "Partnercsere", "Sex în grup", "Schimb de parteneri", "Ομαδικό σεξ", "Όργιο", "Ανταλλαγή ζευγαριών",
          "Групов секс", "Grupni seks", "Orgije", "Ryhmäseksi", "Orgiat", "Gruppsex", "Gruppesex", "Toplu seks",
          "Toplu sikiş", "Grup sikiş", "Seks partisi", "Eş değişimi", "Eş paylaşımı", "Çift penetrasyon", "سكس جماعي",
          "نيك جماعي", "سكس مجموعات", "حفلة جنس", "تبادل زوجات", "تبادل الأزواج", "سوينجر", "سكس ثلاثي", "سكس رباعي",
          "سکس گروهی", "گروه‌سکس", "سوینگر", "סקס קבוצתי", "אורגיה", "החלפת זוגות", "סווינגרס", "ग्रुप सेक्स",
          "Group chudai", "गैंगबैंग", "ऑर्गी", "वाइफ स्वैपिंग", "थ्रीसम", "大乱交", "乱交SEX", "乱交パーティ", "ワイフスワップ", "夫婦交換",
          "カップル交換", "スワッピングパーティー", "ヤリサー", "輪●", "群P", "多P", "换妻", "換妻", "交换伴侣", "交換伴侶", "夫妻交换", "夫妻交換", "换妻俱乐部",
          "大亂交", "一女战多男", "双插", "雙插", "双龙入洞", "雙龍入洞", "淫乱派对", "淫亂派對", "性爱派对", "性愛派對", "난교파티", "부부교환", "커플교환",
          "와이프 스와핑", "섹스파티", "섹스 파티", "갱뱅", "부카케", "버카케", "쓰리썸", "포썸", "집단 성관계", "เซ็กส์หมู่", "สวิงกิ้ง",
          "สวิงเกอร์", "แลกเมีย", "แลกคู่", "รุมเย็ด", "ปาร์ตี้เซ็กส์", "Seks beramai-ramai", "Bertukar pasangan",
          "Tukar pasangan", "Ngentot rame-rame", "Địt tập thể", "Hoán đổi vợ", "Đổi vợ"
        ]
      },
      {
        id: "gr-threesome",
        name: "Threesomes & foursomes: keywords",
        kind: "keywords",
        boorus: ["threesome", "foursome", "mmf_threesome", "ffm_threesome", "mmf", "ffm"],
        description: "Threesome vocabulary. Off by default because it is far more common. Terms starting with = are case-sensitive.",
        default: false,
        items: [
          // en
          "Threesome", "Threesomes", "Foursome", "Fivesome", "3some", "=MMF", "=FFM", "=MFM", "Ménage à trois",
          // de
          "Dreier", "Vierer", "Dreiersex",
          // es / it / pt
          "Sexo a tres", "Sesso a tre", "Sexo a três", "Trisal",
          // fr
          "Plan à trois", "Triolisme",
          // nl / ru / pl / tr
          "Triootje", "Тройничок", "Секс втроем", "Trójkąt", "Üçlü seks",
          // ja / zh / ko
          "3P", "4P", "三P", "쓰리섬", "双飞", "雙飛",
          // more acronyms
          "=MMMF", "=MMFF", "=FFFM", "=MFF", "Moresome"
        ]
      },
      {
        id: "gr-studios",
        name: "Group sex: studios & series",
        kind: "studios",
        description: "Brands built around group sex (partial).",
        items: [
          "Gangbang Creampie", "Bound Gangbangs",
          // Dogfart network
          "Interracial Blowbang", "Gloryhole Initiations"
        ]
      },
      {
        id: "gr-sites",
        name: "Group sex: whole sites",
        kind: "sites",
        description: "Sites dedicated to group sex. *word* blocks every site whose address contains that word.",
        items: [
          "gangbangcreampie.com", "*gangbang*", "*bukkake*", "*orgy*", "*groupsex*",
          // patterns
          "*blowbang*", "*spitroast*", "*gangbangs*", "*swingerclub*", "*swingerparty*"
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────── Latina / Latino
  {
    id: "latina",
    name: "Latina / Latino",
    description: "Latina and Latino vocabulary in many languages, nationalities, studios, performers and sites.",
    lists: [
      {
        id: "la-terms",
        name: "Latina / Latino: keywords",
        kind: "keywords",
        boorus: ["latina", "latino", "hispanic"],
        description: "Latina, Latino and equivalents in many languages.",
        default: false,
        items: [
          // en
          "Latina", "Latinas", "Latino", "Latinos", "Latin", "Latin girl", "Latin babe", "Hispanic", "Chicana",
          // es
          "Latinoamericana", "Hispana",
          // de
          "Lateinamerikanerin", "Lateinamerikanische",
          // ru
          "Латина", "Латинка", "Латиноамериканка", "Латино",
          // pl
          "Latynoska", "Latynos",
          // ja
          "ラテン", "ラティーナ", "ラテン系",
          // zh
          "拉丁", "拉美", "拉丁裔", "拉丁美洲",
          // ko
          "라틴", "라티나", "라틴계",
          // th / ar
          "ละติน", "لاتينية",
          // English tags
          "Latina milf", "Latina mom", "Latina wife", "Latina slut", "Latina bbw", "Latina amateur", "Latina maid",
          "Latina big ass", "Latina booty", "Latina thot", "Latina lesbian", "Latin MILF", "Latin mom",
          "Latin beauty", "Latin booty", "Latin amateur", "Latino guy", "Latino men", "Latino stud", "Latino twink",
          "Latino gay", "Latina trans", "Latin trans", "Hispanic milf", "Hispanic woman", "Hispanic mom",
          "Hispanic wife", "Mamacita", "Mamasita", "Papi chulo", "Spicy latina", "Hot latina", "Mexican milf",
          "Mexican mom", "Mexican wife", "Mexican amateur", "Mexican slut", "Mexican maid", "Mexican trans",
          "Colombian milf", "Colombian amateur", "Cuban milf", "Puerto Rican milf", "Dominican milf",
          "Brazilian milf", "Brazilian babe", "Brazilian amateur", "Brazilian trans", "Brazilian bbw",
          // es / pt tags
          "Latina caliente", "Latinas calientes", "Latina madura", "Latina casada", "Latina cachonda",
          "Latina culona", "Latina tetona", "Latina casero", "Porno latino", "Porno latina", "Porno mexicano",
          "Porno mexicana", "Porno colombiano", "Porno argentino", "Porno peruano", "Porno venezolano", "Sexo latino",
          "Sexo mexicano", "Sexo colombiano", "Sexo argentino", "Sexo brasileiro", "Sexo casero latino",
          "Mexicana caliente", "Mexicana casada", "Culona", "Pornô brasileiro", "Pornô brasileira", "Sexo brasileira",
          "Latina brasileira"
        ]
      },
      {
        id: "la-nationalities",
        name: "Latin American nationalities (broad)",
        kind: "keywords",
        boorus: ["mexican", "brazilian", "colombian", "cuban", "puerto_rican", "venezuelan", "argentinian"],
        description: "Mexican, Colombian, Brazilian and similar words in many languages. Off by default because it is broad.",
        default: false,
        items: [
          // en
          "Mexican", "Colombian", "Brazilian", "Venezuelan", "Cuban", "Puerto Rican", "Dominican", "Argentinian",
          "Peruvian", "Chilean", "Ecuadorian",
          // es
          "Mexicana", "Colombiana", "Brasileña", "Venezolana", "Cubana", "Dominicana", "Peruana", "Chilena",
          "Ecuatoriana", "Boricua",
          // pt
          "Brasileira", "Brasileirinha", "Brasileiras",
          // fr
          "Mexicaine", "Colombienne", "Brésilienne", "Cubaine",
          // it
          "Messicana", "Brasiliana", "Cubana",
          // de
          "Mexikanerin", "Kolumbianerin", "Brasilianerin", "Kubanerin",
          // ru
          "Мексиканка", "Бразильянка", "Колумбийка", "Кубинка", "Венесуэлка",
          // pl
          "Meksykanka", "Brazylijka", "Kolumbijka", "Kubanka",
          // ja
          "ブラジル人", "メキシコ人", "コロンビア人", "キューバ人",
          // zh
          "巴西人", "墨西哥人", "哥伦比亚人", "哥倫比亞人", "古巴人",
          // ko
          "브라질인", "멕시코인", "콜롬비아인", "쿠바인",
          // tr
          "Meksikalı", "Brezilyalı", "Kolombiyalı", "Kübalı",
          // more demonyms (es / pt)
          "Argentinas", "Paraguaya", "Uruguaya", "Boliviana", "Salvadoreña", "Guatemalteca", "Hondureña",
          "Nicaragüense", "Panameña", "Costarricense", "Puertorriqueña", "Hispanoamericana", "Latinoamericanas",
          "Sudamericana", "Suramericana", "Brasileiro"
        ]
      },
      {
        id: "la-studios",
        name: "Latina: studios & series",
        kind: "studios",
        description: "Studios and series focused on Latina performers (partial).",
        default: false,
        items: [
          "Latina Sex Tapes", "Muy Caliente", "Brasileirinhas", "Latin Adultery",
          // Wikipedia (Bang Bros, Brasileirinhas) and general knowledge
          "Culioneros", "Sexy Hot", "Cumlouder", "Cum Louder", "Putalocura", "Puta Locura", "Torbe", "Latina Abuse"
        ]
      },
      {
        id: "la-performers",
        name: "Latina performers",
        kind: "performers",
        description: "A few well-known stage names (very partial).",
        default: false,
        items: [
          "Gina Valentina", "Eva Lovia", "Lupe Fuentes", "Sophia Leone", "Gianna Dior", "Katya Rodriguez",
          // Brasileirinhas article and Latin-category winners
          "Monica Mattos", "Pâmela Butt", "Júlia Paes", "Patrícia Kimberly", "Mônica Santhiago", "Nikki Rio",
          "Lana Starck", "Verônica Bella", "Cyane Lima", "Mayara Rodrigues", "Anne Midori", "Sílvia Saenz",
          "Tamiry Chiavari", "Gina Jolie", "Melissa Pitanga", "Kid Bengala", "Rita Cadillac", "Regininha Poltergeist",
          "Vivi Fernandez", "Luanda Boaz", "Mike Adriano", "Nacho Vidal", "Juan Cuba", "Mercedes Carrera",
          "Jaylene Rio", "Vicki Chase", "Esperanza Gomez", "Yurizan Beltran", "Nina Mercedez", "Luna Star",
          "Alexis Amore", "Jynx Maze", "Cassandra Cruz", "Kiara Mia", "Gina Lynn", "Karlo Karrera", "Mariana Cordoba"
        ]
      },
      {
        id: "la-sites",
        name: "Latina: whole sites",
        kind: "sites",
        description: "Sites dedicated to Latina content. *word* blocks every site whose address contains that word.",
        default: false,
        items: [
          "brasileirinhas.com", "*latinaporn*", "*latinasex*", "*latinaxxx*", "*latinotube*", "*pornolatino*",
          "*sexolatino*",
          // patterns
          "*cumlouder*", "*putalocura*", "*sexomex*", "*mexicanporn*", "*brazilporn*", "*brazilianporn*",
          "*porno-latino*", "*pornolatina*", "*latinporn*", "*latinsex*", "*pornobrasil*", "*pornobrasileiro*",
          "*sexobrasil*"
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────── AI-generated
  {
    id: "ai",
    name: "AI-generated",
    description: "AI-generated and deepfake content in many languages, plus generator sites.",
    lists: [
      {
        id: "ai-terms",
        name: "AI & deepfake: keywords",
        kind: "keywords",
        boorus: ["ai_generated", "ai_assisted", "stable_diffusion", "novelai", "midjourney"],
        description: "AI and deepfake terms in many languages. Terms starting with = are case-sensitive, so '=AI' does not hit names like Ai.",
        default: false,
        items: [
          // en
          "=AI", "AI generated", "AI-generated", "AI porn", "AI art", "AI girl", "AI hentai", "Deepfake",
          "Deepfakes", "Deep fake", "Face swap", "Faceswap", "Stable Diffusion", "Midjourney", "Nudify",
          // de
          "=KI", "KI generiert", "KI-generiert", "Künstliche Intelligenz",
          // es / fr / it / pt
          "=IA", "Generado por IA", "Generada por IA", "Inteligencia artificial", "Générée par IA",
          "Intelligence artificielle", "Generato da IA", "Intelligenza artificiale", "Gerado por IA",
          "Gerada por IA", "Inteligência artificial",
          // nl
          "AI-gegenereerd", "Kunstmatige intelligentie",
          // ru
          "=ИИ", "Нейросеть", "Нейросети", "Нейросетью", "Искусственный интеллект", "Дипфейк",
          // pl
          "Sztuczna inteligencja", "Wygenerowane przez AI",
          // tr
          "Yapay zeka",
          // ja
          "AI生成", "生成AI", "AIポルノ", "AI画像", "AIエロ", "ディープフェイク",
          // zh
          "人工智能", "AI换脸", "AI換臉", "深度伪造", "深度偽造", "换脸", "換臉", "AI绘画",
          // ko
          "AI생성", "AI 생성", "인공지능", "딥페이크",
          // ar
          "ذكاء اصطناعي",
          // more terms
          "AI nudes", "AI undress", "AI waifu", "NSFW AI", "AI NSFW", "Undress AI", "Undresser", "Deepnude",
          "Deep nude", "Deepfake porn", "Celebrity deepfake", "Fake nudes", "Synthetic porn", "Pony Diffusion",
          "PonyXL", "AI decensor", "AI uncensor", "Crushon", "SpicyChat", "HeraHaven", "Muah.ai", "Seduced AI",
          "Promptchan", "Kupid AI", "FantasyGF", "AI脱衣", "一键脱衣", "ヌードAI", "脱がせるAI", "AI 누드", "AI 벗기기"
        ]
      },
      {
        id: "ai-sites",
        name: "AI: whole sites",
        kind: "sites",
        description: "AI porn generators, deepfake sites and 'nudify' tools. *word* blocks every site whose address contains that word.",
        default: false,
        items: [
          "pornpen.ai", "promptchan.ai", "candy.ai", "dreamgf.ai", "mrdeepfakes.com", "unstability.ai",
          "clothoff.io", "undress.app", "*aiporn*", "*aihentai*", "*nsfwai*", "*pornai*", "*deepfakeporn*",
          "*porngen*", "*nudify*", "*deepnude*",
          // more AI porn and nudify sites
          "seduced.ai", "kupid.ai", "herahaven.com", "ourdream.ai", "secretdesires.ai", "muah.ai", "soulgen.net",
          "pornjourney.ai", "pornx.ai", "nudify.online", "deepnude.cc", "undress.cc", "unclothy.com", "*aigirl*",
          "*aigf*", "*aiwaifu*", "*clothoff*", "*sexai*", "*nsfwgen*"
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────── Hentai
  {
    id: "hentai",
    name: "Hentai & anime",
    description: "Hentai and animated adult content in many languages, studios and sites.",
    lists: [
      {
        id: "hn-terms",
        name: "Hentai: keywords",
        kind: "keywords",
        description: "Hentai and related terms in many languages.",
        default: false,
        items: [
          // en
          "Hentai", "Hentais", "Anime porn", "Anime sex", "Ecchi", "Doujin", "Doujinshi", "Eroge", "Rule 34",
          "Rule34", "R34", "Futanari", "Futa", "Tentacle", "Tentacles", "Yaoi", "Ahegao", "Lolicon", "Shotacon",
          "Loli", "Shota",
          // de / es / fr / it / pt / pl / tr
          "Anime Porno", "Anime porno", "Porno animé", "Hentaí",
          // ru
          "Хентай", "Хэнтай", "Аниме порно", "Додзинси", "Футанари", "Ахегао",
          // ja
          "エロアニメ", "エロ同人", "同人誌", "エロゲ", "触手", "ふたなり", "アヘ顔", "ヘンタイ", "成人アニメ",
          // zh
          "里番", "本子", "工口", "同人志", "成人动画", "成人動畫",
          // ko
          "헨타이", "동인지", "촉수", "야애니",
          // more terms
          "Hentai manga", "Hentai game", "Uncensored hentai", "Hentai sub", "3D hentai", "Hentai 3D", "Hentai CG",
          "Ero-manga", "H-game", "H-manga", "Hentai OVA", "Smut manhwa", "Manhwa smut", "Porn comic", "Sex comic",
          "Adult webtoon", "エロ漫画", "エロ同人誌", "成人漫画", "工口漫画", "里番动漫", "肉番", "18禁", "18禁アニメ", "18禁ゲーム", "成年コミック"
        ]
      },
      {
        id: "hn-studios",
        name: "Hentai: studios & brands",
        kind: "studios",
        description: "Hentai studios and publishers (partial).",
        default: false,
        items: [
          "Pink Pineapple", "Lemon Cream", "Bunnywalker", "Hentai Haven", "HentaiHaven", "Hanime", "Fakku", "nhentai",
          // Wikipedia list of hentai companies
          "AliceSoft", "Arms Corporation", "Cocktail Soft", "ELF Corporation", "Eushully", "Frontwing", "Green Bunny",
          "JAST USA", "ZyX", "Studio Proteus", "Suzuki Mirano", "Himajin Planning", "Kitty Media", "Lune Pictures",
          "Parantan", "Mediabank", "Irodori Comics"
        ]
      },
      {
        id: "hn-sites",
        name: "Hentai: whole sites",
        kind: "sites",
        description: "Hentai streaming, manga and rule-34 sites. *word* blocks every site whose address contains that word.",
        default: false,
        items: [
          "hentaihaven.xxx", "hentaihaven.com", "hanime.tv", "hanime1.me", "fakku.net", "hitomi.la", "pururin.to",
          "tsumino.com", "exhentai.org", "e-hentai.org", "rule34.xxx", "rule34.paheal.net", "rule34video.com",
          "*hentai*", "*rule34*", "*hanime*",
          // more hentai sites
          "hstream.moe", "oppai.stream", "luscious.net", "8muses.com", "*eroge*", "*manhwa18*", "*toonily*"
        ]
      },
      {
        id: "hn-boorus",
        name: "Hentai boorus & Kemono-style archives: whole sites",
        kind: "sites",
        description: "Image boards and fan-art archives with mixed content, so this is a separate opt-in list. *word* blocks every site whose address contains that word.",
        default: false,
        items: [
          "danbooru.donmai.us", "gelbooru.com", "tbib.org", "xbooru.com", "yande.re", "hypnohub.net",
          "chan.sankakucomplex.com", "realbooru.com", "rule34.us", "rule34.world", "konachan.com", "nijie.info",
          "kemono.su", "kemono.party", "coomer.su", "coomer.party", "multporn.net", "*booru*", "*kemono*"
        ]
      }
    ]
  }
);
// ─────────────────────────────────────────────────────────── BDSM & fetish
// One small list per fetish so each can be switched on or off on its own. All are off by default.
// Words that also have an everyday meaning are left out on purpose (plain "feet", "inflation", "trance").
KWF_CATALOG.push({
  id: "fetish",
  name: "BDSM & fetish",
  description: "One list per fetish, all off by default: anal, NTR and cuckold, bondage, femdom, humiliation, feet, pregnancy, lactation, hypno, giantess, inflation, vore, watersports and creampie. Switch on only the ones you want gone.",
  lists: [
    {
      id: "an-terms",
      name: "Anal: keywords",
      kind: "keywords",
      boorus: ["anal", "anal_sex", "anal_penetration", "anal_insertion", "anal_fingering", "anal_beads", "anal_masturbation", "anal_fisting", "anal_creampie", "anal_plug", "rimjob"],
      description: "Anal and related terms in many languages. Terms starting with = are case-sensitive.",
      default: false,
      items: [
        // en
        "Anal", "Anal sex", "Analsex", "Anal fuck", "Anal creampie", "Anal gape", "Anal fisting", "Anal toy",
        "Anal plug", "Anal beads", "Ass fuck", "Assfuck", "Ass to mouth", "A2M", "=DAP", "Double anal",
        "Butt plug", "Buttplug", "Butt fuck", "Buttfuck",
        // de
        "Arschfick", "Arschficken", "Arschgefickt", "In den Arsch",
        // es
        "Sexo anal", "Por el culo", "Enculada",
        // fr
        "Sodomie", "Sodomisée", "Sodomisé", "Enculée", "Enculer", "Sexe anal",
        // it
        "Anale", "Sesso anale", "Sodomia", "Inculata",
        // pt
        "Dando o cu",
        // nl / sv / cs
        "Anaal", "Anale seks", "Anaalseks", "Anální",
        // ru
        "Анал", "Анальный", "Анальная", "Анальное", "Анальные", "Анальный секс", "В попку", "В жопу",
        // pl
        "Analny", "Analna", "Seks analny", "W dupę",
        // tr / id
        "Anal seks", "Seks anal",
        // ja
        "アナル", "アナルセックス", "アナル拡張", "肛門",
        // zh
        "肛交", "后庭", "後庭", "爆菊", "肛门",
        // ko
        "항문", "애널", "애널섹스", "항문섹스",
        // ar
        "شرجي", "الجنس الشرجي",
        // more tags: en
        "Ass fucking", "Anal training", "Anal destruction", "Anal slut", "Anal queen", "Anal addict", "Anal gangbang",
        "Anal casting", "Anal first time", "Rough anal", "Anal dildo", "Anal masturbation", "Anal hook",
        "Anal speculum", "Triple anal", "Anal only", "Rimming", "Rim job", "Rimjob", "Ass licking", "Ass eating",
        "Eating ass", "Ass worship", "Prostate milking",
        // more tags: de
        "In den Arsch gefickt", "Anal gefickt", "Analfick",
        // more tags: es
        "Culeada", "Por el orto", "Rompiendo el culo", "Sexo por el culo", "Anal casero", "Culiada",
        // more tags: pt
        "Cuzinho", "Dando o cuzinho", "Sexo no cu", "Comendo o cu", "Enrabada",
        // more tags: fr
        "Enculage", "Dans le cul", "Par le cul", "Sodomisation",
        // more tags: it
        "Inculare", "Nel culo", "In culo",
        // more tags: nl
        "In de kont", "Anaal neuken",
        // more tags: ru
        "В задницу", "В попу", "В анал", "Анальная пробка", "Анальное проникновение", "Трахнул в жопу",
        // more tags: pl
        "W tyłek", "W dupsko",
        // more tags: tr
        "Anal sikiş", "Anal sikme", "Götten sikiş", "Götüne",
        // more tags: ja
        "アナル開発", "アナルファック", "アナルプラグ", "アナルビーズ", "尻穴",
        // more tags: zh
        "屁眼", "插屁眼", "肛塞"
      ]
    },
    {
      id: "an-studios",
      name: "Anal: studios & series",
      kind: "studios",
      description: "Brands built around anal content (partial).",
      default: false,
      items: [
        "Analvids", "Analized", "Anal Acrobats",
        // Vixen, Analvids and Evil Angel series
        "LegalPorno", "Tushy", "Tushy Raw", "Rocco Siffredi", "Buttman", "Ass Traffic", "Giorgio Grandi"
      ]
    },
    {
      id: "an-sites",
      name: "Anal: whole sites",
      kind: "sites",
      description: "Sites dedicated to anal content. *word* blocks every site whose address contains that word.",
      default: false,
      items: [
        "analvids.com", "analized.com", "*analporn*", "*analsex*", "*analxxx*", "*analtube*", "*analvid*",
        // domains and patterns
        "legalporno.com", "tushy.com", "tushyraw.com", "*buttman*"
      ]
    },
    {
      id: "ft-bondage",
      name: "Bondage & BDSM: keywords",
      kind: "keywords",
      boorus: ["bondage", "bdsm", "shibari", "rope_bondage", "bound", "bound_wrists", "bound_arms", "bound_legs", "bound_ankles", "tied_up", "restrained", "gagged", "ball_gag", "bit_gag", "ring_gag", "cleave_gag", "tape_gag", "hogtie", "spreader_bar", "armbinder", "handcuffs", "bondage_gear"],
      description: "Bondage, BDSM, shibari and gags in many languages. 'Tied up' and 'handcuffed' are broad.",
      default: false,
      items: [
        // en
        "Bondage", "BDSM", "Shibari", "Kinbaku", "Rope bondage", "Tied up", "Bound and gagged", "Gagged", "Ball gag",
        "Hogtied", "Hogtie", "Handcuffed", "Armbinder", "Spreader bar", "Bondage gear", "Sex slave",
        // de
        "Fesselspiele", "Fesselsex", "Gefesselt", "Fesselung", "Knebel", "Geknebelt",
        // es / pt
        "Amordazada", "Amordazado", "Bondagem", "Amordaçada",
        // fr / it
        "Attachée", "Ligotée", "Bâillonnée", "Imbavagliata",
        // nl
        "Vastgebonden", "Geknevelde",
        // ru
        "Бондаж", "Связанная", "Связывание", "Кляп", "Шибари",
        // pl
        "Związana", "Knebel",
        // ja
        "緊縛", "ボンデージ", "猿ぐつわ", "猿轡", "亀甲縛り", "拘束プレイ",
        // zh
        "捆绑", "捆綁", "绑缚", "口球",
        // ko
        "결박", "속박", "본디지", "재갈",
        // th
        "ชิบาริ", "มัดเชือก",
        // more tags: en
        "Bondage porn", "Suspension bondage", "Self bondage", "Breast bondage", "Predicament bondage",
        "Strict bondage", "Metal bondage", "Cuffed and gagged", "Tape gag", "Ring gag", "Bit gag", "Hogtied babe",
        "Bound and helpless", "Slave training", "Dungeon sex", "Rope slave", "Bondage queen",
        // more tags: de
        "Bondagesex", "Gefesselte Frau", "Seilbondage",
        // more tags: es
        "Atada y amordazada", "Esclava sexual", "Sumisa", "Sadomasoquismo",
        // more tags: pt
        "Escrava sexual",
        // more tags: fr
        "Attachée et bâillonnée", "Bondage hardcore", "Esclave sexuelle",
        // more tags: it
        "Legata", "Legata e imbavagliata", "Schiava sessuale", "Sadomaso",
        // more tags: ru
        "БДСМ", "Связанная и обездвиженная", "Секс рабыня", "Садо мазо",
        // more tags: tr
        "BDSM seks", "Esir köle",
        // more tags: ja
        "SMプレイ", "縄縛り", "緊縛調教", "吊り縛り",
        // more tags: zh
        "SM调教", "绳缚", "繩縛", "性奴", "性奴隶"
      ]
    },
    {
      id: "ft-femdom",
      name: "Femdom: keywords",
      kind: "keywords",
      boorus: ["femdom", "female_domination", "dominatrix", "facesitting", "face_sitting", "smothering", "ballbusting", "cock_and_ball_torture", "pegging", "chastity_cage", "chastity_device", "trampling", "financial_domination"],
      description: "Female domination, dominatrix, facesitting, pegging and chastity in many languages.",
      default: false,
      items: [
        // en
        "Femdom", "Female domination", "Female dominance", "Dominatrix", "Domme", "Facesitting", "Face sitting",
        "Smothering", "Ballbusting", "Ball busting", "Cock and ball torture", "Pegging", "Chastity cage",
        "Findom", "Financial domination", "Femdom slave", "Mistress and slave",
        // de
        "Weibliche Dominanz", "Domina", "Keuschhaltung", "Keuschheitskäfig", "Herrin und Sklave",
        // es / pt / fr / it
        "Dominación femenina", "Dominatriz", "Dominação feminina", "Dominadora", "Domination féminine",
        "Dominatrice", "Cage de chasteté", "Dominazione femminile",
        // nl
        "Vrouwelijke dominantie",
        // ru
        "Фемдом", "Женское доминирование", "Доминатрикс", "Фейсситтинг", "Пеггинг",
        // pl / tr
        "Dominacja kobieca", "Kadın egemenliği",
        // ja
        "フェムドム", "女王様", "顔面騎乗", "M男", "ペニバン", "金玉責め",
        // zh
        "女性支配", "坐脸", "坐臉", "女王调教",
        // ko
        "펨돔", "여성 지배", "얼굴 깔고 앉기",
        // th
        "เฟมดอม",
        // more tags: en
        "Femdom pov", "Femdom handjob", "Femdom strapon", "Femdom pegging", "Femdom humiliation", "Femdom worship",
        "Femdom chastity", "Femdom ruined orgasm", "Mistress worship", "Findomme", "Pay pig", "Ass worship",
        "Ruined orgasm", "Orgasm denial", "Orgasm control", "Cum control", "Chastity denial", "Chastity slave",
        "Locked in chastity", "Strapon", "Strap on fuck", "Ball kicking", "Nutbusting", "Bratty domme",
        "Cuckold femdom", "Cock trampling", "Boot worship", "Cuckolding femdom", "Lady domme", "Human ashtray",
        "Human toilet", "Slave training",
        // more tags: de
        "Domina Studio", "Dominante Frau", "Keuschhaltung Anleitung", "Facesitting Domina",
        // more tags: es
        "Mujer dominante", "Amante dominante", "Sumiso",
        // more tags: pt
        "Mulher dominante", "Domínio feminino",
        // more tags: fr
        "Femme dominante", "Esclave masculin",
        // more tags: it
        "Donna dominante", "Mistress italiana",
        // more tags: ru
        "Доминирующая женщина", "Страпон", "Страпон фемдом", "Фейссит",
        // more tags: tr
        "Dominant kadın", "Kadın dominant",
        // more tags: ja
        "痴女", "M男調教", "逆アナル", "ペニスバンド", "フェイスシッティング",
        // more tags: zh
        "女王調教", "女S", "踩踏", "踩脸", "贞操锁", "貞操鎖"
      ]
    },
    {
      id: "ft-humiliation",
      name: "Humiliation: keywords",
      kind: "keywords",
      boorus: ["humiliation", "public_humiliation", "small_penis_humiliation", "sph", "degradation", "verbal_abuse", "forced_humiliation"],
      description: "Humiliation, degradation and SPH in many languages.",
      default: false,
      items: [
        // en
        "Humiliation", "Humiliated", "Humiliating", "Public humiliation", "Degradation", "Degrading",
        "Small penis humiliation", "=SPH", "Sexual humiliation",
        // de
        "Demütigung", "Erniedrigung", "Gedemütigt", "Erniedrigt", "Sexuelle Demütigung",
        // es / pt / fr / it
        "Humillación", "Humillada", "Degradación", "Humilhação", "Humilhada", "Degradação", "Humiliée",
        "Dégradation", "Umiliazione", "Umiliata", "Degradazione",
        // nl
        "Vernedering", "Vernederd",
        // ru
        "Унижение", "Униженная", "Публичное унижение",
        // pl / tr
        "Poniżanie", "Upokorzenie", "Upokorzona", "Aşağılanma",
        // ja
        "屈辱", "羞恥", "辱め", "言葉責め", "公開羞恥",
        // zh
        "羞辱", "凌辱", "公开羞辱", "公開羞辱",
        // ko
        "굴욕", "수치 플레이",
        // ar
        "إذلال",
        // more tags: en
        "Sissy humiliation", "Cuckold humiliation", "Small dick humiliation", "Cock humiliation",
        "Cum eating instruction", "=CEI", "Verbal humiliation", "Verbal degradation", "Humiliation POV",
        "Humiliation fetish", "Sexual degradation", "Degrade me", "Degraded slut", "Slut training", "Whore training",
        "Dirty talk degradation", "Public flashing humiliation", "Forced humiliation", "Piggy humiliation",
        // more tags: de
        "Sexuelle Erniedrigung", "Gedemütigter Mann", "Demütigungsspiel",
        // more tags: es
        "Humillación sexual", "Humillación pública",
        // more tags: pt
        "Humilhação sexual", "Humilhação pública",
        // more tags: fr
        "Humiliation sexuelle", "Humiliation publique",
        // more tags: it
        "Umiliazione sessuale", "Umiliazione pubblica",
        // more tags: ru
        "Сексуальное унижение", "Унижение члена",
        // more tags: tr
        "Cinsel aşağılama",
        // more tags: ja
        "羞恥プレイ", "羞恥責め", "恥辱", "屈辱プレイ",
        // more tags: zh
        "羞辱调教", "羞辱調教", "性羞辱"
      ]
    },
    {
      id: "ft-feet",
      name: "Feet: keywords",
      kind: "keywords",
      boorus: ["feet", "foot_focus", "footjob", "foot_worship", "foot_lick", "toe_sucking", "foot_fetish", "soles", "toes", "sole_focus", "foot_licking", "foot_sniffing", "foot_play"],
      description: "Feet, foot fetish, foot worship and footjob in many languages. Plain 'feet' is included, which is fine on adult sites but would also hit ordinary feet talk on Reddit.",
      default: false,
      items: [
        // en
        "Feet", "Foot", "Toes", "Soles", "Foot fetish", "Feet fetish", "Foot worship", "Feet worship", "Footjob", "Foot job", "Feet pics",
        "Foot pics", "Sole fetish", "Toe sucking", "Foot licking", "Foot play", "Footfetish", "Feetfetish",
        // de
        "Füße", "Fuß", "Fußfetisch", "Fußjob", "Fußanbetung", "Fußerotik", "Fuß Fetisch",
        // es / fr / it / pt / nl
        "Pieds", "Piedi", "Voeten", "Fetichismo de pies", "Fetiche de pies", "Adoración de pies", "Fétichisme des pieds", "Fétiche pieds",
        "Adoration des pieds", "Feticismo dei piedi", "Fetiche de pés", "Fetiche por pés", "Adoração de pés",
        "Voetfetisj", "Voeten fetisj",
        // ru / pl / tr
        "Ступни", "Ножки", "Фетиш ног", "Футфетиш", "Фут фетиш", "Поклонение ногам", "Fetysz stóp", "Fetysz stopy", "Ayak fetişi",
        // ja
        "足フェチ", "足コキ", "足舐め", "足の指舐め",
        // zh
        "恋足", "戀足", "足交", "足控", "足恋",
        // ko
        "발 페티쉬", "풋페티쉬", "족페티쉬", "풋잡",
        // th / ar / id
        "ฟุตเฟติช", "عشق الأقدام", "Fetish kaki",
        // more tags: en
        "Sole worship", "Sole licking", "Foot domination", "Foot slave", "Foot sniffing", "Foot smelling",
        "Sock fetish", "Sock sniffing", "Nylon feet", "Nylon fetish", "Pantyhose feet", "Stockings feet",
        "Shoe fetish", "Shoeplay", "Sneaker fetish", "Heel fetish", "High heels fetish", "Foot goddess",
        "Foot mistress", "Bare feet fetish", "Foot porn", "Feet porn", "Foot sex", "Foot lick", "Foot joi",
        "Foot pov", "Feet joi",
        // more tags: de
        "Füße lecken", "Fußfetischist", "Stinkefüße", "Socken Fetisch", "Nylonfüße", "Fußdomina",
        // more tags: es
        "Pies sucios", "Chupando pies", "Lamiendo pies", "Paja con los pies", "Pajilla con pies",
        "Fetichista de pies",
        // more tags: pt
        "Punheta com os pés", "Chupando pés", "Fetiche em pés", "Pezinho fetiche", "Pés fetiche", "Cheirando pés",
        // more tags: fr
        "Branlette avec les pieds", "Lécher les pieds", "Adoration pieds", "Pieds sales", "Fétichiste des pieds",
        // more tags: it
        "Leccare piedi", "Segone con i piedi", "Feticista dei piedi",
        // more tags: ru
        "Футджоб", "Дрочка ногами", "Лизать ноги", "Фут-фетиш", "Фетишист ног",
        // more tags: tr
        "Ayak yalama", "Ayak koklama", "Ayakla sikiş", "Ayak fetişisti",
        // more tags: ja
        "足責め", "足奴隷", "足嗅ぎ", "足裏舐め", "蒸れた足", "パンスト足", "匂いフェチ", "素足フェチ",
        // more tags: zh
        "足模", "玉足", "丝足", "絲足", "丝袜足", "絲襪足", "舔脚", "脚交", "腳交", "足奴", "闻脚", "嗅脚", "脚控"
      ]
    },
    {
      id: "ft-pregnancy",
      name: "Pregnancy: keywords",
      kind: "keywords",
      boorus: ["pregnant", "pregnant_female", "pregnant_belly", "pregnancy", "impregnation", "impregnation_fetish", "pregnant_sex", "preggo"],
      description: "Pregnancy and impregnation in many languages.",
      default: false,
      items: [
        // en
        "Pregnant", "Pregnancy", "Preggo", "Preggers", "Impregnation", "Impregnated", "Pregnant sex",
        // de
        "Schwanger", "Schwangere", "Schwangeren", "Schwangerschaft",
        // es / fr / it / pt / nl
        "Embarazada", "Embarazadas", "Embarazo", "Enceinte", "Enceintes", "Grossesse", "Incinta", "Incinte",
        "Gravidanza", "Grávida", "Gravida", "Grávidas", "Gravidez", "Zwanger", "Zwangere", "Zwangerschap",
        // ru
        "Беременная", "Беременные", "Беременность", "Беременна",
        // pl / tr / id
        "Ciężarna", "W ciąży", "Ciąża", "Hamile", "Hamilelik", "Hamil",
        // ja
        "妊婦", "妊娠", "孕ませ", "ボテ腹", "種付け",
        // zh
        "孕妇", "孕婦", "怀孕", "懷孕", "大肚子",
        // ko
        "임산부", "임신", "만삭",
        // th / ar
        "ตั้งครรภ์", "คนท้อง", "حامل",
        // more tags: en
        "Pregnant fuck", "Pregnant milf", "Pregnant creampie", "Pregnant wife", "Pregnant anal", "Pregnant bbw",
        "Pregnant hotwife", "Pregnant porn", "Preggo sex", "Preggo porn", "Pregnant belly rub", "Breeding fetish",
        "Breeding kink", "Impregnate me", "Baby bump fetish", "Hyper pregnant",
        // more tags: de
        "Schwanger gefickt", "Schwangerensex", "Schwangeren Porno", "Besamt und schwanger",
        // more tags: es
        "Embarazada follando", "Sexo con embarazada", "Embarazada cogiendo",
        // more tags: pt
        "Grávida transando", "Sexo com grávida",
        // more tags: fr
        "Femme enceinte baisée", "Sexe avec femme enceinte",
        // more tags: it
        "Incinta scopata", "Sesso con incinta",
        // more tags: ru
        "Беременная секс", "Секс с беременной",
        // more tags: pl
        "Ciężarna seks",
        // more tags: tr
        "Hamile sikiş", "Hamile seks",
        // more tags: ja
        "孕ませセックス", "中出し妊娠", "ボテ腹セックス",
        // more tags: zh
        "孕妇性爱", "孕婦性愛", "大肚婆"
      ]
    },
    {
      id: "ft-lactation",
      name: "Lactation: keywords",
      kind: "keywords",
      boorus: ["lactation", "lactating", "breast_milk", "lactation_through_clothes", "hucow", "milking_machine", "breast_pump", "nursing_handjob", "adult_nursing"],
      description: "Lactation, breast milk and hucow in many languages.",
      default: false,
      items: [
        // en
        "Lactation", "Lactating", "Breast milk", "Breastmilk", "Adult breastfeeding", "Adult nursing",
        "Hucow", "Human cow", "Milk boobs",
        // de
        "Laktation", "Muttermilch", "Milchtitten", "Milchbrüste",
        // es / fr / it / pt / nl
        "Lactancia", "Lactante", "Leche materna", "Allaitement", "Lait maternel", "Lattazione", "Latte materno",
        "Lactação", "Leite materno", "Amamentação", "Borstvoeding", "Moedermelk", "Lactatie",
        // ru / pl / tr
        "Лактация", "Лактирующая", "Грудное молоко", "Laktacja", "Mleko z piersi", "Emzirme",
        "Anne sütü", "Laktasyon",
        // ja
        "母乳", "授乳", "搾乳",
        // zh
        "哺乳", "泌乳", "乳汁", "喷奶", "噴奶",
        // ko
        "모유", "수유", "착유",
        // th / ar
        "น้ำนม", "ให้นม", "رضاعة", "حليب الأم",
        // more tags: en
        "Lactating milf", "Lactating tits", "Lactating boobs", "Lactating nipples", "Milk squirt", "Milking tits",
        "Breast milk fetish", "Nursing fetish", "Nursing handjob", "Nursing sex", "Milk fetish", "Milky tits",
        "Milky boobs", "Hucow porn", "Squirting milk",
        // more tags: de
        "Milch spritzen", "Stillen Fetisch", "Milch trinken Brust",
        // more tags: es
        "Leche de teta", "Amamantar fetiche", "Chorros de leche", "Tetas con leche",
        // more tags: pt
        "Leite da teta", "Leite nos peitos", "Peitos com leite",
        // more tags: fr
        "Lait des seins", "Seins qui coulent", "Femme qui allaite fétiche",
        // more tags: it
        "Latte dal seno", "Tette con latte",
        // more tags: ru
        "Грудь с молоком", "Молоко из груди",
        // more tags: tr
        "Memeden süt",
        // more tags: ja
        "母乳プレイ", "母乳フェチ", "搾乳プレイ", "母乳噴射", "母乳ミルク",
        // more tags: zh
        "母乳喷射"
      ]
    },
    {
      id: "ft-hypno",
      name: "Hypno & mind control: keywords",
      kind: "keywords",
      boorus: ["hypnosis", "hypnotized", "mind_control", "brainwashing", "hypnotic_eyes", "hypnofetish", "hypno"],
      description: "Hypnosis, mind control and brainwashing in many languages.",
      default: false,
      items: [
        // en
        "Hypnosis", "Hypnotized", "Hypnotised", "Hypno", "Hypno porn", "Hypnofetish", "Mind control",
        "Brainwashing", "Brainwashed",
        // de
        "Hypnose", "Hypnotisiert", "Gedankenkontrolle", "Gehirnwäsche",
        // es / fr / it / pt / nl
        "Hipnosis", "Hipnotizada", "Control mental", "Lavado de cerebro", "Hypnotisée", "Contrôle mental",
        "Lavage de cerveau", "Ipnosi", "Ipnotizzata", "Controllo mentale", "Hipnose", "Hipnotizada",
        "Controle mental", "Lavagem cerebral", "Gedachtecontrole",
        // ru
        "Гипноз", "Гипнотизированная", "Контроль разума", "Контроль сознания", "Промывание мозгов",
        // pl / tr
        "Hipnoza", "Kontrola umysłu", "Hipnoz", "Zihin kontrolü",
        // ja
        "催眠", "洗脳", "マインドコントロール", "催眠術", "催眠音声",
        // zh
        "洗脑", "洗腦", "精神控制", "心灵控制", "心靈控制",
        // ko
        "최면", "세뇌", "마인드 컨트롤",
        // th / ar
        "สะกดจิต", "تنويم مغناطيسي", "غسيل دماغ",
        // more tags: en
        "Sissy hypno", "Femdom hypno", "Hypno slave", "Hypno fetish", "Hypno kink", "Hypno domination",
        "Hypnotic sex", "Hypnotic porn", "Erotic hypnosis", "Hypnosis fetish", "Hypnosis porn", "Mind control porn",
        "Mind control fetish", "Mind control hentai", "Mind break", "Mindbreak", "Brainwash fetish", "Brainwash porn",
        "Brainwashed slut", "Bimbo hypno", "Bimbofication", "Bimbofy", "Mindless slave", "Mesmerize fetish",
        "Hypno spiral", "Hypno goon", "Hypno trigger", "Triggered hypno", "Hypnotized slut", "Pendulum hypno",
        // more tags: de
        "Hypnose Porno", "Hypnose Fetisch",
        // more tags: es
        "Hipnosis erótica", "Hipnosis sexual",
        // more tags: pt
        "Hipnose erótica", "Hipnose sexual",
        // more tags: fr
        "Hypnose érotique", "Hypnose sexuelle",
        // more tags: it
        "Ipnosi erotica",
        // more tags: ru
        "Эротический гипноз", "Контроль разума порно",
        // more tags: tr
        "Erotik hipnoz",
        // more tags: ja
        "催眠アプリ", "催眠誘導", "催眠調教", "常識改変", "洗脳調教",
        // more tags: zh
        "催眠控制", "催眠色情", "催眠调教"
      ]
    },
    {
      id: "ft-giantess",
      name: "Giantess & macro: keywords",
      kind: "keywords",
      boorus: ["giantess", "macrophilia", "macro", "micro", "shrinking", "giant_woman", "giant_girl"],
      description: "Giantess, macro/micro and shrinking in many languages. The short words macro and micro are only used as image-board tags, not as keywords.",
      default: false,
      items: [
        // en
        "Giantess", "Giantesses", "Giant girl", "Giant woman", "Macrophilia", "Microphilia", "Shrunken man",
        "Shrinking man", "Giantess fetish",
        // de
        "Riesin", "Riesinnen", "Riesenfrau",
        // es / fr / it / pt / nl
        "Giganta", "Gigantas", "Mujer gigante", "Géante", "Femme géante", "Gigantessa", "Donna gigante",
        "Mulher gigante", "Reuzin",
        // ru / pl / tr
        "Гигантша", "Великанша", "Гигантесса", "Gigantka", "Olbrzymka", "Dev kadın",
        // ja
        "巨大娘", "巨人娘", "巨大少女", "ジャイアンテス",
        // zh
        "女巨人", "巨大女",
        // ko
        "거대소녀", "거대녀", "자이언테스",
        // th / ar
        "ยักษ์สาว", "عملاقة",
        // more tags: en
        "Giantess pov", "Giantess crush", "Giantess vore", "Giantess growth", "Giantess stomp", "Giantess stomping",
        "Giantess feet", "Giantess hentai", "Giantess fetish video", "Giant woman fetish", "Size difference sex",
        "Size difference fetish", "Shrinking fetish", "Shrink ray fetish", "GTS fetish", "=GTS", "Macro fetish",
        "Micro fetish", "Micro man", "Micro boyfriend", "Crushed under foot", "Foot crush", "Giant boob",
        "Mega giantess", "Gentle giantess", "Growth fetish", "Growth hentai",
        // more tags: de
        "Riesin Fetisch",
        // more tags: es
        "Giganta fetiche",
        // more tags: pt
        "Gigante fetiche", "Mulher gigante pisando",
        // more tags: fr
        "Géante fétiche",
        // more tags: it
        "Gigantessa feticcio",
        // more tags: ru
        "Женщина-великан", "Женщина великан", "Маленький человечек фетиш",
        // more tags: tr
        "Dev kadın fetişi",
        // more tags: ja
        "縮小フェチ", "巨大娘フェチ",
        // more tags: zh
        "巨人女"
      ]
    },
    {
      id: "ft-inflation",
      name: "Inflation & expansion: keywords",
      kind: "keywords",
      boorus: ["inflation", "belly_inflation", "body_inflation", "cum_inflation", "air_inflation", "breast_expansion", "belly_expansion", "inflation_fetish", "blueberry_inflation", "bloated"],
      description: "Inflation, body and belly inflation, cum inflation and expansion. Plain 'inflation' is included, which is fine on adult sites but would also hit economy posts on Reddit.",
      default: false,
      items: [
        // en
        "Inflation", "Inflated", "Inflate", "Body inflation", "Belly inflation", "Cum inflation", "Air inflation", "Breast expansion",
        "Belly expansion", "Inflation fetish", "Blueberry inflation", "Inflated belly",
        // de
        "Körperaufblähung", "Bauchaufblähung", "Aufblasfetisch",
        // es / fr / it / pt / nl
        "Inflación corporal", "Inflation corporelle", "Gonfiaggio", "Inflação corporal", "Lichaamsopblazing",
        // ru
        "Надувание тела", "Раздувание тела",
        // ja
        "膨腹", "膨張フェチ", "腹部膨張", "風船化",
        // zh
        "身体膨胀", "身體膨脹", "腹部膨胀", "腹部膨脹",
        // ko
        "팽창 페티쉬", "복부 팽창",
        // more tags: en
        "Belly stuffing", "Stuffing fetish", "Cum bloat", "Cum belly", "Cum bellied", "Bloated belly fetish",
        "Hyper inflation", "Hyper belly", "Breast inflation", "Boob inflation", "Butt inflation", "Inflation hentai",
        "Balloon fetish", "Looners", "Balloon popping fetish", "Inflatable fetish", "Inflated slut",
        "Sprinkler inflation", "Inflation kink", "Expansion fetish", "Breast expansion fetish", "Giant belly fetish",
        "Spherical belly",
        // more tags: de
        "Aufblasen Fetisch", "Luftballon Fetisch",
        // more tags: es
        "Inflación de vientre", "Inflación de pechos", "Hinchazón fetiche",
        // more tags: pt
        "Inflação de barriga", "Fetiche de balão",
        // more tags: fr
        "Gonflement fétiche",
        // more tags: ja
        "バルーンフェチ", "膨腹フェチ", "胸膨張", "風船フェチ",
        // more tags: zh
        "气球癖", "氣球癖"
      ]
    },
    {
      id: "ft-vore",
      name: "Vore: keywords",
      kind: "keywords",
      boorus: ["vore", "oral_vore", "anal_vore", "cock_vore", "soft_vore", "hard_vore", "unbirthing", "unbirth", "willing_vore", "same_size_vore", "swallowed_whole"],
      description: "Vore and its variants in many languages. Matched as whole words, so 'carnivore' is not hit.",
      default: false,
      items: [
        // en
        "Vore", "Voreaphilia", "Oral vore", "Anal vore", "Cock vore", "Soft vore", "Hard vore", "Willing vore",
        "Unbirth", "Unbirthing", "Swallowed whole", "Vore fetish",
        // es / fr / it / pt
        "Tragada entera", "Avalée entière", "Inghiottita intera", "Engolida inteira",
        // ru
        "Проглатывание целиком",
        // ja
        "丸呑み", "丸飲み", "捕食", "ヴォア",
        // zh
        "吞食", "吞噬", "活吞",
        // ko
        "보어", "통째로 삼킴",
        // more tags: en
        "Vore porn", "Vore hentai", "Vore art", "Vore game", "Fatal vore", "Endo vore", "Endosoma",
        "Digestion fetish", "Digestion vore", "Belly fetish vore", "Predator prey fetish", "Eaten alive fetish",
        "Swallow whole fetish", "Tail vore", "Breast vore", "Absorption vore", "Unbirth fetish",
        // more tags: de
        "Vore Fetisch", "Verschlungen Fetisch",
        // more tags: es
        "Vore fetiche", "Devorada viva",
        // more tags: pt
        "Engolida viva",
        // more tags: fr
        "Avalée vivante",
        // more tags: it
        "Vore feticcio", "Inghiottita viva",
        // more tags: ru
        "Воре фетиш", "Проглатывание фетиш", "Проглочена целиком",
        // more tags: ja
        "丸呑みフェチ", "丸呑み捕食", "消化フェチ",
        // more tags: zh
        "吞食癖", "活吞入腹", "吞噬癖"
      ]
    },
  {
    id: "ntr-terms",
    name: "NTR & cuckold: keywords",
    kind: "keywords",
    boorus: ["ntr", "netorare", "netori", "netorase", "cuckold", "cuckolding", "cuckquean", "hotwife", "cheating_(relationship)", "cheating_wife", "cheating_girlfriend", "infidelity", "adultery", "wife_sharing", "stag_and_vixen"],
    description: "Terms starting with = are case-sensitive, so '=NTR' does not hit lowercase text.",
    default: false,
    items: [
      // en
      "=NTR", "Netorare", "Netori", "Netorase", "Cuckold", "Cuckolding", "Cuckolded", "Cuck", "Cuckquean",
      "Hotwife", "Hot wife", "Cheating wife", "Cheating girlfriend", "Cheating husband", "Cheating boyfriend",
      "Wife sharing", "Stag and vixen", "Cuckold husband",
      // de
      "Hahnrei", "Fremdgehen", "Fremdgeherin", "Ehefrau betrügt", "Betrügt ihren Mann", "Fremdgehende Ehefrau",
      // es
      "Cornudo", "Cornudos", "Esposa infiel", "Mujer infiel", "Novia infiel", "Marido cornudo", "Compartir esposa",
      // fr
      "Cocu", "Cocus", "Cocufiage", "Épouse infidèle", "Femme infidèle", "Tromper son mari",
      // it
      "Cornuto", "Cornuti", "Moglie infedele", "Moglie che tradisce",
      // pt
      "Corno manso", "Esposa infiel", "Mulher infiel",
      // nl
      "Hoorndrager", "Vreemdgaan", "Vreemdgaande vrouw",
      // ru
      "Рогоносец", "Рогоносцы", "Куколд", "Куколдинг", "Хотвайф", "Нетораре", "Жена изменяет", "Изменяет мужу",
      // pl
      "Rogacz", "Rogacze", "Żona zdradza", "Zdradza męża",
      // tr
      "Boynuzlu", "Aldatılan koca", "Eşini aldatan",
      // ja
      "寝取られ", "寝取り", "寝取らせ", "寝取", "ネトラレ", "ネトリ", "ネトラセ", "浮気妻",
      // zh
      "绿帽", "綠帽", "戴绿帽", "戴綠帽", "绿帽癖", "綠帽癖", "绿奴", "綠奴", "淫妻", "献妻", "獻妻", "妻子出轨",
      // ko
      "네토라레", "네토리", "네토라세",
      // th / ar / id
      "เมียนอกใจ", "สามีนอกใจ", "ديوث", "زوجة خائنة", "Istri selingkuh",
      // more NTR, cuckold and cheating terms
      "Cuckqueaning", "Cuck husband", "Cuckold hubby", "Cuckold wife", "Cuckold story", "Cuckold captions",
      "Cuckold training", "Cuckolding wife", "Cucking", "Cucked", "Cuckold bull", "Bull and cuck", "Bull and wife",
      "Bred by bull", "Hotwifing", "Hot wifing", "Hotwife husband", "=QoS", "=BNWO", "BBC cuckold", "BBC hotwife",
      "Black bull", "White cuckold", "Cuckold humiliation", "Wife shared", "Shared wife", "Sharing my wife",
      "Share my wife", "Sharing wife", "Wife for sharing", "Husband watches", "Hubby watches", "Husband watching",
      "Husband films", "Husband forced to watch", "Cuckold cleanup", "Watching my wife", "Watches wife",
      "Unfaithful wife", "Cheats on husband", "Cheating on husband", "Cheating on boyfriend",
      "Cheating on her husband", "Cheating on him", "Cheats on her boyfriend", "Cheating slut", "Cheating milf",
      "Cheating housewife", "Cheating bride", "Adulterous", "Fucking my wife", "Fucking his wife", "Fuck my wife",
      "Wife fucks", "Girlfriend fucks", "Fucks neighbor's wife", "Stole my wife", "Netoridere", "Cuckold-Ehemann",
      "Ehemann schaut zu", "Ehemann sieht zu", "Mann schaut zu", "Vor den Augen ihres Mannes",
      "Vor den Augen des Ehemannes", "Fremdficken", "Fremdfick", "Frau teilen", "Frau wird geteilt",
      "Untreue Ehefrau", "Untreue Frau", "Betrogener Ehemann", "Gehörnter Ehemann", "Cornuda", "Cornudo consentido",
      "Esposa compartida", "Compartiendo esposa", "Comparte a su esposa", "Cornudo mirando", "Marido mirando",
      "Marido consentidor", "Mi esposa me engaña", "Pone los cuernos", "Poniendo cuernos", "Cachudo",
      "Esposa con su amante", "Amante de mi esposa", "Con mi marido mirando", "Mi mujer con otro",
      "Mi esposa con otro", "Casada infiel", "Marido corno", "Corno assistindo", "Esposa compartilhada",
      "Mulher compartilhada", "Compartilhando esposa", "Marido assistindo", "Traindo o marido", "Traiu o marido",
      "Esposa traindo", "Cornos", "Mari cocu", "Cocu consentant", "Femme trompe son mari", "Trompe son mari",
      "Épouse partagée", "Partage de femme", "Mari voyeur", "Mari complice", "Cocufier", "Marito cornuto",
      "Moglie condivisa", "Condivide la moglie", "Marito guarda", "Tradisce il marito", "Cornificato", "Cornificare",
      "Mogli infedeli", "Mogli che tradiscono", "Mariti cornuti", "Vrouw delen", "Man kijkt", "Bedrogen echtgenoot",
      "Cuckold stel", "Otrogen fru", "Otrogen hustru", "Utro kone", "Aisankannattaja", "Pettävä vaimo",
      "Uskoton vaimo", "Муж рогоносец", "Рогоносец муж", "Куколдизм", "Хотвайфинг", "Неверная жена", "Изменила мужу",
      "Измена жены", "Жена с любовником", "Любовник жены", "Поделился женой", "Делится женой", "Делиться женой",
      "Муж смотрит", "Нетори", "Рогоносець", "Дружина зраджує", "Невірна дружина", "Зраджує чоловікові",
      "Чоловік дивиться", "Zdradziła męża", "Zdradzająca żona", "Niewierna żona", "Dzieli się żoną", "Mąż patrzy",
      "Paroháč", "Paroháči", "Nevěrná manželka", "Podvádí manžela", "Felszarvazott férj", "Felszarvazás",
      "Megcsalja a férjét", "Hűtlen feleség", "Csalfa feleség", "Încornorat", "Cornorat", "Soție infidelă",
      "Își înșală soțul", "Κερατάς", "Κερατωμένος", "Άπιστη γυναίκα", "Невярна жена", "Rogonja", "Nevjerna žena",
      "Aldatan kadın", "Aldatan karı", "Karısını aldatan", "Karısını paylaşıyor", "Karısı başkasıyla", "Kuckold",
      "Sevgilisini aldatan", "ديوثة", "دياثة", "كوكولد", "كاكولد", "هوت وايف", "زوجة تخون زوجها", "سكس خيانة",
      "سكس ديوث", "زوج ديوث", "الزوج يشاهد", "کاکولد", "همسر خیانتکار", "زن خیانتکار", "קקולד", "קאקולד",
      "אשתי בוגדת", "אישה בוגדת", "הוטוויף", "Cheating bhabhi", "寝取られ妻", "寝取られ彼女", "人妻寝取られ", "寝取られもの", "寝取られ性癖",
      "NTRもの", "NTR作品", "他人棒", "他人棒に", "不倫妻", "人妻不倫", "W不倫", "ダブル不倫", "不貞行為", "背徳感", "妻貸し出し", "妻の貸し出し", "貸し出しプレイ",
      "カックオールド", "コキュ", "ホットワイフ", "ネトラセーゼ", "绿帽男", "綠帽男", "绿帽老公", "绿帽文", "淫妻癖", "偷情", "偷腥", "背着老公", "背著老公", "当着老公的面",
      "當著老公的面", "老公在旁边看", "老公看着", "被牛了", "被寝取", "오쟁이", "오쟁이진 남편", "쿠콜드", "핫와이프", "아내 공유", "와이프 공유", "NTR물", "네토라레물",
      "아내 교환", "เย็ดเมียเพื่อน", "แอบมีชู้", "Suami selingkuh", "Istri dibagi", "Berbagi istri",
      "Ngentot istri orang", "Vợ ngoại tình", "Chồng bị cắm sừng", "Đội nón xanh", "Vợ ngoại tình với"
    ]
  }
  ]
});


// ───────────────────────────────────────────────────────────── Whole-site lists for the older topics
// Items are domains (the domain and all its subdomains) or *word* patterns (any site whose
// address contains the word). They are blocked entirely when their list is switched on.

// "boorus": exact tags used by image-board sites (Rule34, Gelbooru, ...), matched exactly there and added to the
// site's own blacklist where that is possible. They are not translations of the keywords; booru tag names differ.
const KWF_SITE_LISTS = {
  "interracial-black": {
    id: "ib-sites",
    name: "Interracial & Black: whole sites",
    kind: "sites",
    description: "Sites dedicated to interracial or Black-performer content. *word* blocks every site whose address contains that word.",
    items: [
      "blacked.com", "blackedraw.com", "dogfartnetwork.com", "dogfart.com", "interracialpass.com",
      "blacksonblondes.com", "blackvalleygirls.com", "*interracial*", "*blackedraw*", "*ebonyporn*", "*blackporn*",
      "*blackxxx*", "*bigblackcock*",
      // Urban X Award page domains, Dogfart brands and patterns
      "ebonyfetishtheater.com", "caramelvixen.com", "breeditraw.com", "sexxyjade.com", "bigdickbitch.com",
      "hotwendywilliams.com", "farrahfoxxx.com", "cottoncandi.com", "pinkyxxx.com", "pinkyfoxxx.com", "katiekox.com",
      "sarajay.com", "bustybabydolls.com", "cuckoldsessions.com", "interracialblowbang.com",
      "gloryholeinitiations.com", "blacksoncougars.com", "blackmeatwhitefeet.com", "flavaworks.com", "*ebonytube*",
      "*ebonyxxx*", "*ebonysex*", "*ebonyfuck*", "*blackpussy*", "*blackpornmovies*", "*bbcporn*", "*bbcxxx*",
      "*bigblackdick*", "*blackdick*", "*blacksonblondes*", "*blacksoncougars*", "*blackmeatwhitefeet*"
    ]
  },
  asian: {
    id: "as-sites-whole",
    name: "Asian: whole sites",
    kind: "sites",
    description: "JAV and other Asian-focused sites. *word* blocks every site whose address contains that word.",
    default: false,
    items: [
      "javhd.com", "javbus.com", "javlibrary.com", "javmost.com", "jav.guru", "javdb.com", "supjav.com",
      "missav.com", "missav.ws", "jable.tv", "njav.tv", "caribbeancom.com", "1pondo.tv", "heyzo.com",
      "pacopacomama.com", "10musume.com", "tokyo-hot.com", "muramura.tv", "*asianporn*", "*asiansex*",
      "*asianxxx*", "*japanporn*", "*javporn*",
      // JAV and Asian tube sites
      "r18.com", "fanza.com", "javfree.me", "javtiful.com", "javgg.net", "javxx.com", "123av.com", "sextb.net",
      "cableav.tv", "thisav.com", "netflav.com", "fc2ppvdb.com", "sukebei.nyaa.si", "javdatabase.com",
      "javtrailers.com", "javmenu.com", "japanhdv.com", "asiansexdiary.com", "91porn.com", "sex8.cc", "madou.club",
      "pinayflix.com", "desi49.com", "masahub.com", "fsiblog.com", "sexkbj.com", "missav.ai", "missav.live",
      "njavtv.com", "*missav*", "*njav*", "*bokep*", "*desisex*", "*desiporn*", "*indiansex*", "*thaiporn*",
      "*thaisex*", "*koreanporn*", "*chineseporn*", "*vnxx*", "*phimsex*"
    ]
  },
  trans: {
    id: "tr-sites",
    name: "Trans: whole sites",
    kind: "sites",
    description: "Sites dedicated to trans performers. *word* blocks every site whose address contains that word.",
    items: [
      "grooby.com", "groobygirls.com", "shemaleyum.com", "ladyboy-ladyboy.com", "transangels.com",
      "transsensual.com", "tgirls.xxx", "tgirls.porn", "transfixed.com", "trans500.com", "tsseduction.com",
      "tspussyhunters.com", "*shemale*", "*tranny*", "*ladyboy*", "*tgirl*",
      // Grooby page
      "shemalejapan.com", "shemale-japan.com"
    ]
  },
  gay: {
    id: "gy-sites",
    name: "Gay: whole sites",
    kind: "sites",
    description: "Sites dedicated to gay content. *word* blocks every site whose address contains that word.",
    items: [
      "nakedsword.com", "corbinfisher.com", "seancody.com", "falconstudios.com", "ragingstallion.com",
      "helixstudios.net", "cockyboys.com", "titanmen.com", "lucasentertainment.com", "belamionline.com",
      "treasureislandmedia.com", "randyblue.com", "men.com", "*gayporn*", "*gaytube*", "*gaysex*", "*gayxxx*",
      "*twinkporn*", "*twinkxxx*",
      // Aylo brand
      "gaytube.com"
    ]
  },
  femboy: {
    id: "fb-sites",
    name: "Femboy: whole sites",
    kind: "sites",
    description: "Sites dedicated to femboy content. *word* blocks every site whose address contains that word.",
    items: ["*femboyporn*", "*femboyxxx*", "*femboysex*"]
  },
  "step-family": {
    id: "sf-sites",
    name: "Step-family: whole sites",
    kind: "sites",
    description: "Sites built around step-family roleplay. *word* blocks every site whose address contains that word.",
    default: false,
    items: [
      "familystrokes.com", "tabooheat.com", "sislovesme.com", "dadcrush.com", "*stepporn*", "*stepsiblingsporn*",
      // domains and patterns
      "puretaboo.com", "sweetsinner.com", "familysinners.com", "myfamilypies.com", "pervmom.com", "momsteachsex.com",
      "brattysis.com", "stepsiblingscaught.com", "mylf.com", "mom4k.com", "*stepmom*", "*stepdad*", "*stepsis*",
      "*stepbro*", "*stepsister*", "*stepbrother*", "*stepdaughter*", "*stepson*", "*stepfamily*", "*stepcest*",
      "*fauxcest*"
    ]
  }
};

for (const [topicId, list] of Object.entries(KWF_SITE_LISTS)) {
  KWF_CATALOG.find((topic) => topic.id === topicId).lists.push(list);
}

// ───────────────────────────────────────────────────────────── Furry / anthro
KWF_CATALOG.push({
  id: "furry",
  name: "Furry / anthro",
  description: "Furry, anthro and related vocabulary in many languages, plus furry-focused sites.",
  lists: [
    {
      id: "fu-terms",
      name: "Furry / anthro: keywords",
      kind: "keywords",
      boorus: ["furry", "anthro", "anthropomorphic", "feral", "furry_only", "furry_female", "furry_male", "anthro_on_anthro", "anthro_on_feral", "scalie", "canine", "canid", "felid", "equine", "lagomorph", "kemono", "protogen", "fursuit", "yiff"],
      description: "Furry and anthropomorphic-animal terms in many languages (booru-style tags included).",
      items: [
        // en
        "Furry", "Furries", "Fursona", "Fursuit", "Fursuiter", "Fursuits", "Yiff", "Yiffy", "Anthro", "Anthros",
        "Anthropomorphic", "Anthropomorphism", "Anthropomorph", "Feral", "Scalie", "Scalies", "Protogen", "Sergal",
        "Kemono", "Anthro male", "Anthro female", "Furry porn", "Furry yiff", "Furry art", "Furry hentai",
        "Furry fandom", "Furry gay", "Furry feral",
        "Zootopia", "Nick Wilde", "Judy Hopps", "Avali", "Digitigrade",
        // booru-style tags
        "Canine", "Canid", "Felid", "Equine", "Lagomorph",
        // de
        "Furrys", "Fursuiten",
        // es / pt / fr / it
        "Antropomórfico", "Antropomórfica", "Antropomorfo", "Antropomorfa", "Antropomorphe",
        // ru
        "Фурри", "Фури", "Йифф", "Антро", "Антропоморфный", "Антропоморфная", "Фурсьют", "Фурсона",
        // pl / tr / nl
        "Antropomorficzny", "Antropomorfik",
        // ja
        "ケモノ", "ケモナー", "獣人", "ファーリー", "ケモショタ",
        // zh
        "兽人", "獸人", "福瑞", "兽控", "獸控", "兽圈", "獸圈",
        // ko
        "퍼리", "수인", "수인물",
        // th / ar
        "เฟอร์รี่", "فيري", "كائن بشري الحيوان",
        // more terms
        "Furry comic", "Furry NSFW", "Furry futa", "Furry vore", "VRChat ERP", "Anthro porn", "Fur Affinity",
        "FurAffinity", "Furry Network", "WikiFur", "Flayrah", "Furcadia", "Furality", "Inkbunny", "SoFurry", "Weasyl",
        "Yiff party"
      ]
    },
    {
      id: "fu-sites",
      name: "Furry: whole sites",
      kind: "sites",
      description: "Sites dedicated to furry content. *word* blocks every site whose address contains that word.",
      items: [
        "e621.net", "furaffinity.net", "inkbunny.net", "furrynetwork.com", "sofurry.com", "weasyl.com",
        "*furry*", "*yiff*", "*e621*", "*fursuit*",
        // more furry sites
        "e926.net", "e6ai.net", "furbooru.org", "baraag.net", "pawoo.net", "yiff.party", "yiff.life", "yiffer.xyz",
        "furry.booru.org", "furaffinity.com", "wikifur.com", "flayrah.com", "furcadia.com", "furality.org",
        "*scalie*", "*furaffinity*", "*e926*"
      ]
    }
  ]
});

// ───────────────────────────────────────────────────────────── More topics (all lists off by default)
KWF_CATALOG.push({
  id: "lesbian",
  name: "Lesbian & yuri",
  description: "Lesbian, girl-on-girl and yuri vocabulary in many languages. Off by default.",
  lists: [
    {
      id: "le-terms",
      name: "Lesbian & yuri: keywords",
      kind: "keywords",
      boorus: ["lesbian", "yuri", "girl_on_girl", "sapphic", "scissoring", "tribadism"],
      description: "Lesbian, girl-on-girl and yuri vocabulary in many languages.",
      default: false,
      items: [
        // en
        "Lesbian", "Lesbians", "Lesbo", "Lesbos", "Lez", "Lezzie", "Lezzies", "Girl on girl", "Girl-on-girl",
        "Girls on girls", "Sapphic", "Scissoring", "Tribbing", "Tribadism", "Yuri", "Dyke", "Dykes",
        // de
        "Lesbisch", "Lesbische", "Lesbischer", "Lesbe", "Lesben", "Lesbierin", "Lesbierinnen",
        // es / pt
        "Lesbiana", "Lesbianas", "Lésbica", "Lésbicas",
        // fr
        "Lesbienne", "Lesbiennes", "Gouine", "Gouines",
        // it
        "Lesbica", "Lesbiche",
        // ru
        "Лесбиянка", "Лесбиянки", "Лесби", "Лесбийский", "Лесбийская", "Лесбийские", "Юри",
        // pl
        "Lesbijka", "Lesbijki", "Lesbijski", "Lesbijskie",
        // tr
        "Lezbiyen", "Lezbiyenler", "Lezbo",
        // ja
        "レズ", "レズビアン", "百合", "ガールズラブ",
        // zh
        "女同", "女同性恋", "女同性戀", "蕾丝边", "蕾絲邊",
        // ko
        "레즈", "레즈비언",
        // th
        "เลสเบี้ยน",
        // ar
        "سحاقيات", "سحاق", "سحاقية", "ليزبيان",
        // id / vi
        "Lesbi", "Đồng tính nữ",
        // Wikipedia lesbian pornography article
        "All girl", "All-girl", "Femslash", "Lesbian porn", "Sapphic erotica"
      ]
    },
    {
      id: "le-studios",
      name: "Lesbian: studios",
      kind: "studios",
      description: "Lesbian-focused studios (partial, from Wikipedia).",
      default: false,
      items: [
        "Girlfriends Films", "Sweetheart Video", "Pink and White Productions", "Fatale Video"
      ]
    }
  ]
});

KWF_CATALOG.push({
  id: "age-family",
  name: "Age & family themes",
  description: "Incest and family taboo, MILF and mature, and teen / schoolgirl framing. All off by default; step-family is its own topic.",
  lists: [
    {
      id: "af-incest",
      name: "Incest & family taboo: keywords",
      kind: "keywords",
      boorus: ["incest", "mother_and_son", "mother_and_daughter", "father_and_daughter", "father_and_son", "brother_and_sister", "twincest"],
      description: "Blood-relation family themes (step-family is a separate topic): incest, taboo, 'mom and son', 'real sister' and so on.",
      default: false,
      items: [
        // en
        "Incest", "Incestuous", "Incest porn", "Taboo", "Taboo sex", "Family taboo", "Taboo family", "Family sex",
        "Family fuck", "Family affair", "Mom and son", "Mother and son", "Mommy and son", "Mom son",
        "Dad and daughter", "Father and daughter", "Daddy and daughter", "Daddy daughter", "Dad daughter",
        "Mom and daughter", "Mother and daughter", "Dad and son", "Father and son", "Brother and sister",
        "Sister and brother", "Brother sister", "Real sister", "Real brother", "Real mom", "Real mother", "Real dad",
        "Real father", "Real daughter", "Real son", "Real family", "Aunt and nephew", "Uncle and niece", "Twincest",
        "Sibling sex", "Fucking my sister", "Fucking my mom", "Fucking my brother", "Fucking my daughter",
        // de
        "Inzest", "Inzestuös", "Familiensex", "Mutter und Sohn", "Vater und Tochter", "Bruder und Schwester",
        "Echte Schwester", "Echter Bruder", "Echte Mutter",
        // es
        "Incesto", "Incestuoso", "Madre e hijo", "Padre e hija", "Hermano y hermana", "Hermana y hermano",
        "Mamá e hijo", "Papá e hija", "Hermana real", "Hermano real",
        // fr
        "Inceste", "Incestueux", "Mère et fils", "Père et fille", "Frère et sœur", "Frère et soeur", "Vraie sœur",
        "Vrai frère", "Vraie mère",
        // it
        "Madre e figlio", "Padre e figlia", "Fratello e sorella", "Sorella vera",
        // pt
        "Mãe e filho", "Pai e filha", "Irmão e irmã", "Irmã de verdade", "Irmão de verdade",
        // nl
        "Moeder en zoon", "Vader en dochter", "Broer en zus", "Echte zus",
        // ru
        "Инцест", "Мать и сын", "Мама и сын", "Отец и дочь", "Папа и дочь", "Мама и дочь", "Брат и сестра",
        "Настоящая сестра", "Реальная сестра", "Родная сестра", "Родной брат", "Родная мать",
        // pl
        "Kazirodztwo", "Kazirodczy", "Matka i syn", "Ojciec i córka", "Brat i siostra", "Prawdziwa siostra",
        // tr
        "Ensest", "Anne ve oğul", "Baba ve kız", "Anne oğul", "Baba kız",
        // ja
        "近親相姦", "近親", "母子相姦", "親子相姦", "兄妹", "姉弟", "実姉", "実妹", "実母",
        // zh
        "乱伦", "亂倫", "近亲相奸", "母子", "父女", "姐弟",
        // ko
        "근친상간", "근친", "모자", "부녀", "남매",
        // ar
        "زنا المحارم", "سكس محارم", "محارم",
        // id
        "Inses", "Ibu dan anak", "Kakak adik",
        // more family-taboo terms
        "Family roleplay", "Family role play", "Taboo roleplay", "Taboo role play", "Taboo porn", "Taboo fantasy",
        "Taboo fuck", "Cousin sex", "Cousin fuck", "Fucking my cousin", "Fuck my cousin", "Fucking my aunt",
        "Fucking my uncle", "Fucking my nephew", "Auntie and nephew", "Aunty and nephew", "Mum and son",
        "Mum and daughter", "Mum son", "Mummy and son", "Mama and son", "Bro and sis", "Brother and sis",
        "Sis and bro", "Sis and brother", "Brother-sister", "Real life siblings", "Real-life family", "Family orgy",
        "Family swap", "Keeping it in the family", "Mutter und Tochter", "Vater und Sohn", "Onkel und Nichte",
        "Tante und Neffe", "Familienficken", "Madre e hija", "Padre e hijo", "Tío y sobrina", "Tía y sobrino",
        "Incesto real", "Familia incestuosa", "Sexo en familia", "Mãe e filha", "Pai e filho", "Tio e sobrinha",
        "Tia e sobrinho", "Sexo em família", "Mère et fille", "Père et fils", "Oncle et nièce", "Tante et neveu",
        "Sexe en famille", "Famille incestueuse", "Madre e figlia", "Padre e figlio", "Zio e nipote", "Zia e nipote",
        "Incesto reale", "Sesso in famiglia", "Famiglia incestuosa", "Sorella e fratello", "Moeder en dochter",
        "Vader en zoon", "Familieseks", "Mor och son", "Far och dotter", "Bror och syster", "Familjesex",
        "Mor og sønn", "Far og datter", "Bror og søster", "Familiesex", "Blodskam", "Insesti", "Sukurutsaus",
        "Äiti ja poika", "Isä ja tytär", "Veli ja sisko", "Мать и дочь", "Отец и сын", "Дядя и племянница",
        "Тётя и племянник", "Кровосмешение", "Брат с сестрой", "Мамка и сын", "Секс в семье", "Семейный секс",
        "Сестра и брат", "Реальный инцест", "Інцест", "Мати і син", "Мама і син", "Батько і донька", "Тато і дочка",
        "Брат і сестра", "Кровозмішення", "Matka i córka", "Ojciec i syn", "Rodzinny seks", "Seks w rodzinie",
        "Matka a syn", "Otec a dcera", "Bratr a sestra", "Rodinný sex", "Vérfertőzés", "Anya és fia", "Apa és lánya",
        "Testvér szex", "Családi szex", "Mamă și fiu", "Tată și fiică", "Frate și soră", "Αιμομιξία",
        "Μητέρα και γιος", "Πατέρας και κόρη", "Αδερφός και αδερφή", "Кръвосмешение", "Майка и син", "Баща и дъщеря",
        "Majka i sin", "Otac i kćer", "Brat i sestra", "Anne ve kız", "Baba ve oğul", "Ensest ilişki",
        "Gerçek ensest", "Amca yeğen", "Aile içi seks", "Kardeş sikiş", "גילוי עריות", "אמא ובן", "אבא ובת",
        "אח ואחות", "زنا با محارم", "سکس با محارم", "مادر و پسر", "پدر و دختر", "برادر و خواهر", "سكس اخ واخته",
        "سكس ام وابنها", "سكس الام والابن", "سكس الاب وبنته", "سكس اخت واخوها", "نيك امي", "نيك اختي", "اغتصاب محارم",
        "سكس عائلي", "Baap beti", "Maa beta", "Maa bete", "इंसेस्ट", "近親もの", "母と息子", "母と娘", "父と娘", "姉と弟", "兄と妹",
        "叔母と甥", "叔父と姪", "亲妹妹", "親妹妹", "亲姐姐", "親姐姐", "伪骨科", "母子乱伦", "父女乱伦", "兄妹乱伦", "姐弟乱伦", "모자상간", "부녀상간", "남매상간",
        "เย็ดแม่", "เย็ดน้องสาว", "เย็ดพี่สาว", "Sedarah", "Bokep sedarah", "Seks sedarah", "Sumbang mahram",
        "Ngentot ibu", "Ngewe adik", "Ngentot kakak", "Anak dan ibu", "Bapak dan anak", "Loạn luân",
        "Loạn luân mẹ con", "Anh trai em gái", "Địt chị"
      ]
    },
    {
      id: "af-milf",
      name: "MILF, mature & granny: keywords",
      kind: "keywords",
      boorus: ["milf", "mature_female", "mature_woman", "gilf", "old_woman", "cougar"],
      description: "MILF, cougar, mature, granny and age-gap terms in many languages.",
      default: false,
      items: [
        // en
        "MILF", "MILFs", "Cougar", "Cougars", "GILF", "GILFs", "DILF", "DILFs", "Granny", "Grannies", "Grandma",
        "Grandmother", "Old woman", "Old women", "Older woman", "Older women", "Mature", "Mature woman",
        "Mature women", "Mature lady", "Mature ladies", "Hot mom", "Hot mother", "Age gap", "Age difference",
        "Old and young", "Old young", "Old man", "Old men", "Grandpa", "Grandpas", "Grandfather", "Silver daddy",
        // de
        "Reife Frau", "Reife Frauen", "Reife", "Oma", "Omas", "Omi", "Opa", "Geile Oma", "Ältere Frau",
        "Ältere Frauen",
        // es
        "Madura", "Maduras", "Abuela", "Abuelas", "Abuelo", "Señora madura", "Mujer madura", "Mujeres maduras",
        // fr
        "Matures", "Mamie", "Mamies", "Vieille", "Vieilles", "Femme mûre", "Femmes mûres", "Grand-mère", "Papy",
        // it
        "Matura", "Nonna", "Nonne", "Nonno", "Donna matura", "Donne mature", "Anziana", "Anziane",
        // pt
        "Coroa", "Coroas", "Vovó", "Vovozinha", "Avó", "Vovô", "Mulher madura", "Mulheres maduras",
        // nl
        "Oma's", "Rijpe vrouw", "Rijpe vrouwen", "Oudere vrouw", "Oudere vrouwen",
        // ru
        "Мамка", "Мамки", "Милф", "Зрелая", "Зрелые", "Зрелая женщина", "Зрелые женщины", "Бабушка", "Бабушки",
        "Старуха", "Дедушка", "Пожилая", "Пожилые", "Возрастная", "Возрастные",
        // pl
        "Dojrzała", "Dojrzałe", "Dojrzałe kobiety", "Babcia", "Babcie", "Dziadek", "Starsza kobieta",
        "Starsze kobiety", "Milfy",
        // tr
        "Olgun", "Olgun kadın", "Olgun kadınlar", "Anneanne", "Büyükanne", "Yaşlı kadın",
        // ja
        "熟女", "美熟女", "超熟女", "熟母", "おばさん", "お婆さん",
        // zh
        "熟妇", "熟婦", "老太", "阿姨", "老奶奶", "中年", "老女人",
        // ko
        "밀프", "아줌마", "중년", "할머니",
        // th
        "สาวใหญ่", "คุณป้า", "ยาย", "มิลฟ์",
        // ar
        "ميلف", "ناضجة", "عجوز", "جدة", "نساء ناضجات",
        // id
        "Tante", "Tante girang", "Nenek",
        // more MILF and mature terms
        "Hot milf", "Busty milf", "Neighbor milf", "Next door milf", "Hot housewife", "Horny housewife", "Cougar mom",
        "Granny sex", "Granny porn", "Grandma sex", "Mature sex", "Mature porn", "Mature milf", "Mature wife",
        "Mature couple", "Reife Mutti", "Reife Oma", "Geile Mutti", "Oma Sex", "Madura sexy", "Coroa gostosa",
        "Madura gostosa", "Vieille salope", "MILF française", "Mature italiane", "Milf italiana", "Rijpe dames",
        "Милфа", "Зрелка", "Зрелые дамы", "Русская мамка", "Мілфа", "Зріла жінка", "Зрілі жінки", "Milfa",
        "Zralá žena", "Zralé ženy", "Milfka", "Érett nő", "Érett nők", "Femei mature", "Femeie matură",
        "Ώριμη γυναίκα", "Ώριμες", "Зряла жена", "Зрели жени", "Zrela žena", "Zrele žene", "Mogen kvinna",
        "Mogna kvinnor", "Kypsä nainen", "Kypsät naiset", "Olgun anne", "מילף", "میلف", "سكس ميلف", "سكس نساء ناضجات",
        "سكس عجوز", "سكس جدة", "मिल्फ", "Aunty sex", "Desi aunty", "Desi milf", "Hot aunty", "人妻熟女", "三十路", "四十路",
        "五十路", "六十路", "七十路", "美魔女", "熟年", "熟年夫婦", "熟れた", "熟れ妻", "巨乳熟女", "=BBA", "豊満熟女", "老妇", "老婦", "老熟女", "丰满熟女",
        "熟妇人妻", "骚妈", "섹시 아줌마", "노출 아줌마", "Bokep tante", "Bokep janda", "Bokep nenek"
      ]
    },
    {
      id: "af-teen",
      name: "Teen & schoolgirl: keywords",
      kind: "keywords",
      description: "Teen, schoolgirl, student and 'barely legal' framing in many languages. Broad on purpose.",
      default: false,
      items: [
        // en
        "Teen", "Teens", "Teenager", "Teenagers", "Teenage", "Teeny", "Teenie", "Barely legal", "Just turned 18",
        "Just 18", "18 year old", "18 years old", "18 y o", "18yo", "18 yo", "18yr", "Freshly 18", "Schoolgirl",
        "Schoolgirls", "School girl", "School girls", "Schoolboy", "Schoolboys", "School boy", "Coed", "Co-ed",
        "College girl", "College girls", "College teen", "Cheerleader", "Cheerleaders", "Student", "Students",
        "Young girl", "Young girls", "Young boy", "Young boys", "Jailbait", "Underage", "Under age", "Lolita", "Loli",
        "Lolis", "Shota", "Daddy's girl", "Daddys girl", "Daddy's little girl",
        // de
        "Schülerin", "Schülerinnen", "Schulmädchen", "Schüler", "Studentin", "Studentinnen", "Minderjährig",
        "Minderjährige", "Frisch 18", "18-jährige", "18 Jahre", "18 Jahre alt",
        // es
        "Adolescente", "Adolescentes", "Colegiala", "Colegialas", "Estudiante", "Estudiantes", "Jovencita",
        "Jovencitas", "Menor de edad", "18 años",
        // fr
        "Ado", "Ados", "Collégienne", "Collégiennes", "Lycéenne", "Lycéennes", "Étudiante", "Étudiantes", "18 ans",
        "Mineure",
        // it
        "Adolescenti", "Liceale", "Liceali", "Studentessa", "Studentesse", "Scolara", "Minorenne", "18 anni",
        "Diciottenne",
        // pt
        "Novinha", "Novinhas", "Colegial", "Colegiais", "Estudante", "Estudantes", "Menor de idade", "18 anos",
        "Ninfeta", "Ninfetas",
        // nl
        "Tiener", "Tieners", "Schoolmeisje", "Schoolmeisjes", "Studente", "Studentes", "Minderjarig", "18 jaar",
        "18 jarige",
        // ru
        "Школьница", "Школьницы", "Школьник", "Школьники", "Студентка", "Студентки", "Тинка", "Тинки", "Тинейджер",
        "Тинейджерка", "Подросток", "Подростки", "Несовершеннолетняя", "Малолетка", "Малолетки", "18 лет", "Юная",
        "Юные", "Молоденькая", "Молоденькие",
        // pl
        "Nastolatka", "Nastolatki", "Uczennica", "Uczennice", "Licealistka", "Licealistki", "Studentka", "Studentki",
        "Niepełnoletnia", "18 lat",
        // tr
        "Genç kız", "Genç kızlar", "Liseli", "Liseliler", "Öğrenci", "Öğrenciler", "Öğrenci kız", "Reşit olmayan",
        "18 yaş", "Ergen", "Ergenler",
        // ja
        "女子校生", "女子高生", "=JK", "学生", "18歳", "18才", "未成年", "ロリ", "ロリータ", "ショタ",
        // zh
        "学生妹", "學生妹", "女学生", "女學生", "學生", "少女", "萝莉", "蘿莉", "正太", "18岁", "18歲", "十八岁", "高中生", "大学生",
        // ko
        "여고생", "여학생", "학생", "10대", "미성년자", "미성년", "로리", "19세", "18세", "소녀", "교복",
        // th
        "นักเรียน", "สาวน้อย", "เด็กนักเรียน", "น้องนักเรียน", "เด็กสาว", "ไม่บรรลุนิติภาวะ",
        // ar
        "مراهقة", "مراهقات", "طالبة", "طالبات", "تلميذة", "قاصر", "قاصرة", "فتاة صغيرة", "18 سنة",
        // id
        "ABG", "Anak sekolah", "Siswi", "Anak SMA", "Anak SMP", "Pelajar", "18 tahun", "Dibawah umur", "Remaja"
      ]
    }
  ]
});

KWF_CATALOG.push({
  id: "nonconsent",
  name: "Non-consent & forced",
  description: "Rape, forced sex, non-con, dubcon, sleep sex and blackmail themes in many languages. Off by default.",
  lists: [
    {
      id: "nc-terms",
      name: "Non-consent & forced: keywords",
      kind: "keywords",
      boorus: ["rape", "forced", "molestation", "sleep_molestation", "drugged", "blackmail", "non-consensual", "dubious_consent"],
      description: "Rape, forced sex, non-con, dubcon, sleep sex, blackmail and similar in many languages.",
      default: false,
      items: [
        // en
        "Rape", "Raped", "Raping", "Rapist", "Rapists", "Rape porn", "Rape fantasy", "Gang rape", "Gangrape",
        "Forced", "Forced sex", "Forced fuck", "Forced anal", "Forced blowjob", "Forced oral", "Forcefully",
        "Non-con", "Noncon", "Non consent", "Non consensual", "Nonconsensual", "Non-consensual", "Dubcon", "Dub-con",
        "Dubious consent", "Dub con", "Coerced", "Coercion", "Blackmail", "Blackmailed", "Drugged", "Roofied",
        "Date rape", "Sleep sex", "Sleeping sex", "Sleep rape", "Sleeping girl", "Sleeping woman", "Passed out",
        "Drunk sex", "Molested", "Molest", "Molestation", "Abused", "Kidnapped", "Kidnap", "Kidnapping", "Abducted",
        "Abduction", "Reluctant", "Unwilling", "Against her will", "Against his will",
        // de
        "Vergewaltigung", "Vergewaltigt", "Vergewaltigen", "Vergewaltiger", "Gruppenvergewaltigung", "Zwang",
        "Erzwungen", "Gezwungen", "Zwangssex", "Betäubt", "Entführt", "Entführung", "Belästigt", "Missbraucht",
        "Missbrauch", "Gegen ihren Willen",
        // es
        "Violación", "Violada", "Violar", "Violador", "Violación grupal", "Forzada", "Forzado", "Forzar",
        "A la fuerza", "Sin consentimiento", "Drogada", "Dormida", "Secuestrada", "Secuestro", "Abusada",
        "Abuso sexual", "Chantaje", "Chantajeada", "Contra su voluntad",
        // fr
        "Viol", "Violée", "Violer", "Violeur", "Viol collectif", "Forcée", "Forcé", "De force", "Sans consentement",
        "Droguée", "Endormie", "Kidnappée", "Enlevée", "Abusée", "Agression sexuelle", "Chantage", "Contre son gré",
        // it
        "Stupro", "Stuprata", "Stuprare", "Stupratore", "Stupro di gruppo", "Forzata", "Forzato", "Con la forza",
        "Senza consenso", "Drogata", "Addormentata", "Rapita", "Rapimento", "Abusata", "Violenza sessuale", "Ricatto",
        "Contro la sua volontà",
        // pt
        "Estupro", "Estuprada", "Estuprar", "Estuprador", "Estupro coletivo", "Forçada", "Forçado", "À força",
        "Sem consentimento", "Dormindo", "Sequestrada", "Sequestro", "Chantagem", "Chantageada", "Contra a vontade",
        // nl
        "Verkrachting", "Verkracht", "Verkrachten", "Verkrachter", "Groepsverkrachting", "Gedwongen", "Dwang",
        "Zonder toestemming", "Gedrogeerd", "Ontvoerd", "Ontvoering", "Misbruikt", "Misbruik", "Tegen haar wil",
        // ru
        "Изнасилование", "Изнасилованная", "Изнасиловал", "Изнасиловали", "Насильник", "Групповое изнасилование",
        "Принуждение", "Принудительно", "Насильно", "Против воли", "Без согласия", "Спящая", "Похищенная", "Шантаж",
        "Шантажом", "Под наркотиками",
        // pl
        "Gwałt", "Zgwałcona", "Gwałcić", "Gwałciciel", "Gwałt zbiorowy", "Zmuszana", "Przymus", "Siłą", "Bez zgody",
        "Odurzona", "Śpiąca", "Porwana", "Szantaż", "Wbrew woli",
        // tr
        "Tecavüz", "Tecavüzcü", "Toplu tecavüz", "Zorla", "Zorlama", "Rızası olmadan", "Uyuyan", "Uyuyan kız",
        "Kaçırılmış", "Şantaj", "İstemeyerek",
        // ja
        "強姦", "レイプ", "輪姦", "無理やり", "無理矢理", "強制", "強制的", "睡眠姦", "眠姦", "寝込み", "薬漬け", "拉致", "監禁", "脅迫", "脅され", "嫌がる",
        "痴漢",
        // zh
        "强奸", "强暴", "強暴", "轮奸", "迷奸", "被迫", "強迫", "强迫", "下药", "下藥", "睡奸", "绑架", "綁架", "胁迫",
        // ko
        "강간", "레이프", "윤간", "강제", "억지로", "수면간", "협박", "납치", "성폭행", "성추행",
        // th
        "ข่มขืน", "รุมโทรม", "บังคับ", "มอมยา", "ลักพาตัว", "ล่วงละเมิด", "ฝืนใจ",
        // ar
        "اغتصاب", "مغتصبة", "اغتصبها", "اغتصاب جماعي", "بالقوة", "بالإكراه", "دون موافقة", "مخدرة", "نائمة", "خطف",
        "ابتزاز", "ضد إرادتها",
        // id
        "Pemerkosaan", "Perkosa", "Diperkosa", "Pemerkosa", "Perkosaan massal", "Paksa", "Dipaksa", "Pemaksaan",
        "Tanpa persetujuan", "Dibius", "Diculik", "Penculikan", "Pelecehan", "Pemerasan", "Diperas",
        // more non-consent terms
        "Rape play", "Rapeplay", "Rape roleplay", "Rape sex", "Rape fuck", "Raped by", "Forced to fuck",
        "Forced to watch", "Forced creampie", "Force fuck", "Forced fucked", "Forces her", "Forces him",
        "Forcefully fucked", "Unconsenting", "Non-consenting", "Nonconsenting", "Consensual non-consent",
        "Drugged and fucked", "Spiked drink", "Roofie", "Ruffies", "Sleep fuck", "Sleepfuck", "Sleep molest",
        "Sleep assault", "Somnophilia", "Wakes up to sex", "Public groping", "Train molester", "Bus molester",
        "Chikan", "Molesters", "Taken by force", "Held at gunpoint", "At knifepoint", "Boss blackmails",
        "Boss forces", "Begs him to stop", "Unwanted sex", "Brutal rape", "Vergewaltigte", "Zwangsficken",
        "Zwangsfick", "Zum Sex gezwungen", "Gegen seinen Willen", "Schlafsex", "Schlafficken", "Violan", "Violó",
        "Violación real", "Obligándola", "Mientras duerme", "Mientras dormía", "Emborrachada", "Droga en la bebida", "Raptada",
        "Manoseada", "Abusador", "Estuprando", "Dopada", "Apalpada", "Molestada", "Forçada a", "Non consentante",
        "Non consentant", "Pendant son sommeil", "Ivre morte", "Séquestrée", "Pelotée", "Violentata", "Violentare",
        "Violenza di gruppo", "Palpeggiata", "Mentre dorme", "Narcotizzata", "Verkrachte", "Gedwongen seks", "Betast", "Våldtäkt",
        "Våldtagen", "Våldta", "Våldtäktsman", "Mot hennes vilja", "Drogad", "Voldtægt", "Voldtekt", "Voldtatt",
        "Voldtaget", "Mod hendes vilje", "Raiskaus", "Raiskattu", "Vasten tahtoaan", "Изнасилована", "Изнасиловать",
        "Силком", "Против её воли", "Накачал", "Подсыпал", "Под наркотой", "Пока спит", "Зґвалтування", "Зґвалтована",
        "Ґвалтує", "Сплячу", "Викрадена", "Zgwałcenie", "Gwałcona", "Zgwałcił", "Wbrew jej woli", "Napastowana",
        "Molestowana", "Uśpiona", "Upita", "Szantażowana", "Znásilnění", "Znásilněná", "Znásilnil", "Proti její vůli",
        "Omámená", "Megerőszakolás", "Megerőszakolt", "Akarata ellenére", "Violată", "Silită", "Împotriva voinței",
        "Βιασμός", "Βιασμένη", "Изнасилване", "Изнасилена", "Против волята", "Silovanje", "Silovana", "Silovatelj",
        "Protiv volje", "Tecavüze uğrayan", "Zorla seks", "Zorla sikiş", "Zorla sikti", "Bayıltıp", "Uyurken sikiş",
        "Rızasız", "אונס", "אנוסה", "אונס קבוצתי", "تجاوز گروهی", "سکس اجباری", "سكس اغتصاب", "نيك اغتصاب", "نيك غصب",
        "بالغصب", "رغماً عنها", "رغما عنها", "نيك وهي نايمة", "نيك نايمة", "اغتصبوها", "تغتصب", "اجبرها", "रेप",
        "Rape sex video", "Real rape", "Jabardasti chudai", "गैंग रेप", "レ●プ", "レ○プ", "レ×プ", "レイプ魔", "強●", "強○", "輪●",
        "輪○", "凌●", "犯●", "陵辱", "凌辱", "陵辱もの", "犯される", "犯された", "夜這い", "夜這", "キメセク", "ムリヤリ", "むりやり", "嫌がるのに", "逆らえない",
        "されるがまま", "弱みを握られ", "弱みにつけ込", "集団レイプ", "肉便器", "痴●", "痴漢電車", "集団痴漢", "药奸", "藥姦", "迷药", "迷藥", "迷晕", "迷暈", "睡姦",
        "强上", "強上", "硬上", "轮暴", "輪暴", "强制口交", "강간범", "집단강간", "겁탈", "능욕", "약 먹이고", "약점 잡혀", "รุมข่มขืน", "ข่มขืนใจ",
        "ขืนใจ", "ชำเรา", "วางยาสลบ", "เย็ดตอนหลับ", "Rogol", "Dirogol", "Merogol", "Perogol", "Rogol berkumpulan",
        "Memperkosa", "Diperkosa ramai-ramai", "Perkosa ramai", "Dicabuli", "Ngerape", "Dipaksa ngentot", "Hiếp dâm",
        "Cưỡng hiếp", "Cưỡng dâm", "Bị hiếp", "Hiếp dâm tập thể", "Chuốc thuốc", "Ginahasa", "Gahasa"
      ]
    }
  ]
});

KWF_CATALOG.push({
  id: "body",
  name: "Body type & hair",
  description: "One list each for BBW, big cock, big breasts, petite, redhead and blonde. All off by default; switch on only what you want gone.",
  lists: [
    {
      id: "bd-bbw",
      name: "BBW & chubby: keywords",
      kind: "keywords",
      boorus: ["fat", "chubby", "plump", "obese", "bbw", "overweight", "ssbbw"],
      description: "BBW, chubby and plus-size terms in many languages.",
      default: false,
      items: [
        // en
        "BBW", "BBWs", "SSBBW", "Chubby", "Fat", "Fatty", "Plump", "Plus size", "Obese", "Thick", "Thicc",
        "Big beautiful woman", "Fat woman", "Fat women",
        // de
        "Moppelig", "Mollig", "Mollige", "Dicke Frau", "Dicke Frauen", "Dickerchen",
        // es
        "Gordita", "Gorditas", "Gordibuena", "Rellenita", "Gorda", "Gordas",
        // fr
        "Grosse", "Grosses", "Ronde", "Rondes", "Pulpeuse", "Potelée",
        // it
        "Grassa", "Grasse", "Formosa", "Cicciona", "Ciccione", "Rotonda",
        // pt
        "Gordinha", "Gordinhas", "Gordona", "Gordonas",
        // nl
        "Dikke vrouw", "Dikke vrouwen", "Mollige vrouw", "Dikkerdje",
        // ru
        "Толстушка", "Толстушки", "Пышка", "Пышки", "Полная", "Полные", "Пышная", "Пышные", "Жирная", "Жирные",
        // pl
        "Gruba", "Grube", "Puszysta", "Puszyste", "Pulchna", "Pulchne", "Otyła", "Otyłe",
        // tr
        "Şişman", "Şişmanlar", "Kilolu", "Tombul", "Tombiş",
        // ja
        "デブ", "ぽっちゃり", "太め", "おデブ", "肥満",
        // zh
        "胖妞", "肥婆", "肥妞", "胖女人", "胖妹", "肥胖",
        // ko
        "뚱뚱", "통통", "뚱녀",
        // th
        "อ้วน", "สาวอวบ", "อวบ",
        // ar
        "سمينة", "سمينات", "بدينة",
        // id
        "Gemuk", "Montok", "Gendut", "Bohay",
        // more tags: en
        "Big beautiful women", "Plus size babe", "Curvy babe", "Curvy milf", "Chubby milf", "Chubby wife",
        "Chubby girlfriend", "Fat pussy", "Fat bbw", "Fat milf", "Fat slut", "Belly worship", "Belly fetish",
        "Fat fetish", "Fat admirer", "Chubby chaser", "FA fetish", "Feederism", "Feeding fetish",
        "Weight gain fetish", "Gaining fetish", "Stuffing belly", "Belly jiggle", "SSBBW hentai", "Super size bbw",
        "Thick babe", "Thick milf", "Thick latina", "Thick ebony", "=PAWG", "Big beautiful man",
        // more tags: es
        "Gorda culona", "Gorda caliente", "Gordita cachonda",
        // more tags: pt
        "Gordinha gostosa", "Gordona gostosa",
        // more tags: fr
        "Grosse cochonne", "BBW française",
        // more tags: it
        "Formosa italiana",
        // more tags: ru
        "Жирная баба", "Толстая баба", "Пухленькая", "Пухляшка", "Жирные тётки",
        // more tags: ja
        "ぽちゃ", "ぽっちゃり熟女", "ぽっちゃり巨乳", "豊満熟女", "爆肉",
        // more tags: zh
        "肥臀", "胖熟女", "胖美女"
      ]
    },
    {
      id: "bd-bigcock",
      name: "Big cock: keywords",
      kind: "keywords",
      boorus: ["huge_penis", "large_penis", "big_penis", "huge_cock", "big_cock", "horse_cock", "hyper_penis", "monster_cock"],
      description: "Big, huge and monster cock terms in many languages. BBC is part of the Interracial list.",
      default: false,
      items: [
        // en
        "Big cock", "Huge cock", "Monster cock", "BWC", "Big dick", "Huge dick", "Giant cock", "Giant dick",
        "Monster dick", "Hung", "Well hung", "Big penis", "Large cock", "Large dick", "Horse cock", "Horsecock",
        "Horse dick", "Huge penis", "Massive cock", "Massive dick", "Thick cock", "Thick dick", "Big black cock",
        "Big white cock", "XXL cock",
        // de
        "Großer Schwanz", "Riesenschwanz", "Riesenschwänze", "Dicker Schwanz", "Großer Penis", "Riesen Schwanz",
        "Fetter Schwanz",
        // es
        "Pollón", "Polla grande", "Pija grande", "Verga grande", "Pene grande", "Pollas grandes", "Pollón enorme",
        // fr
        "Grosse bite", "Grosse queue", "Énorme bite", "Gros pénis", "Grosse verge",
        // it
        "Cazzo grosso", "Cazzone", "Cazzo enorme", "Cazzo gigante", "Grosso cazzo", "Grosso pene",
        // pt
        "Pau grande", "Rola grande", "Pauzão", "Rolão", "Pica grande", "Pau enorme", "Pau gigante",
        // nl
        "Grote lul", "Grote pik", "Enorme lul", "Dikke lul", "Groot lid",
        // ru
        "Большой член", "Огромный член", "Здоровый член", "Огромный хуй", "Большой хуй", "Гигантский член",
        // pl
        "Duży kutas", "Wielki kutas", "Duży penis", "Wielki penis", "Ogromny kutas",
        // tr
        "Büyük sik", "Büyük yarak", "Kocaman sik", "Büyük penis", "Kocaman yarak",
        // ja
        "巨根", "デカチン", "巨大ペニス", "巨大チンポ", "でかちん", "ビッグコック",
        // zh
        "大屌", "大鸡巴", "大雞巴", "大阴茎", "超大屌",
        // ko
        "대물", "거근", "큰 자지", "큰 성기",
        // th
        "ควยใหญ่", "ควยยักษ์", "จู๋ใหญ่",
        // ar
        "قضيب كبير", "زب كبير", "زبر كبير", "قضيب ضخم",
        // id
        "Kontol besar", "Kontol gede", "Penis besar", "Kontol jumbo",
        // more tags: en
        "Hung stud", "Hung monster", "Horse hung", "Horse-hung", "Hyper cock", "Hypercock", "Hyper dick",
        "Hyper penis", "Monster cock tube", "Anaconda dick", "Anaconda cock", "Foot long cock", "Foot long dick",
        "12 inch cock", "12 inch dick", "10 inch cock", "10 inch dick", "Xl dick", "XL cock", "XXL dick",
        "Oversized cock", "Oversized dick", "Biggest cock", "Biggest dick", "Giant penis", "Enormous cock",
        "Enormous dick", "Thick long cock", "Fat dick", "Thick white cock",
        // more tags: de
        "Monsterschwanz", "Riesenpenis", "Monster Schwanz", "Riesenlümmel", "Dicker Pimmel",
        // more tags: es
        "Verga enorme", "Vergón", "Pijón", "Pene enorme", "Pene gigante", "Verga gigante", "Verga gruesa",
        "Pija enorme",
        // more tags: pt
        "Pauzudo", "Rola gigante", "Pica gigante", "Picão", "Pau grosso",
        // more tags: fr
        "Bite énorme", "Bite géante", "Énorme queue", "Grosse bite noire",
        // more tags: it
        "Cazzo da cavallo", "Cazzone nero", "Cazzo gigantesco",
        // more tags: nl
        "Enorme pik", "Reuzenpik",
        // more tags: ru
        "Огромный болт", "Огромный хер", "Гигантский хуй", "Большой хер",
        // more tags: pl
        "Wielki członek", "Duży członek", "Gigantyczny kutas",
        // more tags: tr
        "Koca yarak", "Dev yarak", "Dev sik", "Kalın yarak", "Uzun yarak",
        // more tags: ja
        "超巨根", "巨根男", "デカマラ", "極太ちんぽ", "極太チンポ", "巨大男根", "デカチン男",
        // more tags: zh
        "巨屌", "大吊", "大鸡吧", "超大鸡巴", "大雞吧", "超大雞巴"
      ]
    },
    {
      id: "bd-bigbreasts",
      name: "Big breasts: keywords",
      kind: "keywords",
      boorus: ["large_breasts", "huge_breasts", "gigantic_breasts", "big_breasts", "big_boobs", "busty", "oppai"],
      description: "Big tits, busty and huge breasts in many languages.",
      default: false,
      items: [
        // en
        "Big tits", "Big boobs", "Big breasts", "Huge tits", "Huge boobs", "Huge breasts", "Busty", "Big naturals",
        "Big natural tits", "Giant tits", "Giant boobs", "Massive tits", "Massive boobs", "Juggs", "Melons", "Oppai",
        "Big titties", "Huge titties", "Titty drop", "Big knockers", "Large breasts",
        // de
        "Große Titten", "Dicke Titten", "Riesen Titten", "Riesentitten", "Große Brüste", "Vollbusig", "Dicke Möpse",
        "Große Möpse",
        // es
        "Tetas grandes", "Tetona", "Tetonas", "Pechugona", "Pechugonas", "Tetazas", "Tetas enormes",
        // fr
        "Gros seins", "Gros nichons", "Grosse poitrine", "Gros lolos", "Énormes seins",
        // it
        "Tette grosse", "Tettona", "Tettone", "Grandi tette", "Tettone grosse", "Seno grosso",
        // pt
        "Peitos grandes", "Peituda", "Peitudas", "Peitões", "Peitos enormes", "Seios grandes",
        // nl
        "Grote tieten", "Grote borsten", "Dikke tieten", "Enorme tieten",
        // ru
        "Большая грудь", "Большие сиськи", "Грудастая", "Грудастые", "Огромные сиськи", "Большие сисе",
        // pl
        "Duże cycki", "Duże piersi", "Cycata", "Cycate", "Wielkie cycki", "Ogromne cycki",
        // tr
        "Büyük göğüs", "Büyük memeli", "Iri göğüs", "Büyük memeler", "Kocaman göğüs",
        // ja
        "巨乳", "爆乳", "超乳", "デカパイ", "ボイン",
        // zh
        "大奶", "大乳", "巨奶",
        // ko
        "거유", "큰 가슴", "가슴 큰", "대형 가슴",
        // th
        "นมโต", "นมใหญ่", "หน้าอกใหญ่",
        // ar
        "صدر كبير", "ثدي كبير", "بزاز كبيرة", "بزاز ضخمة",
        // id
        "Dada besar", "Toket besar", "Toket gede", "Payudara besar",
        // more tags: en
        "Busty babe", "Busty milf", "Busty mature", "Busty brunette", "Busty blonde", "Busty ebony", "Busty latina",
        "Busty asian", "Busty wife", "Busty amateur", "Huge naturals", "Big natural boobs", "Natural big tits",
        "Giant naturals", "Mega tits", "Mega boobs", "Mega melons", "Monster tits", "Monster boobs", "Fat tits",
        "Big fat tits", "Bouncing tits", "Bouncing boobs", "Big bouncy tits", "Bouncy boobs", "Big jugs", "Huge jugs",
        "Giant jugs", "Big melons", "Huge melons", "Massive jugs", "Boob worship", "Boobs worship", "Big areolas",
        "Heavy tits", "Saggy tits", "Hanging tits", "Big saggy tits", "Big boob worship", "Tits out", "Big juggs",
        "Huge bust", "Busty fetish", "Breast worship", "Bust fetish",
        // more tags: de
        "Riesenbrüste", "Riesen Möpse", "Mega Titten", "Dicke Euter", "Hängetitten", "Große Naturbrüste",
        "Naturtitten", "Busenwunder", "Wahnsinnsbusen",
        // more tags: es
        "Tetas gigantes", "Tetotas", "Mamas grandes", "Tetas naturales", "Tetazas naturales", "Tetas colgantes",
        // more tags: pt
        "Peitos gigantes", "Peitaço", "Peitão", "Peitões grandes", "Peitos naturais", "Peitos caídos", "Peitudona",
        // more tags: fr
        "Gros seins naturels", "Seins énormes", "Énormes nichons", "Gros nibards",
        // more tags: it
        "Tette giganti", "Tettone naturali", "Tettona matura", "Poppe grosse", "Poppe enormi", "Tettona milf",
        // more tags: nl
        "Enorme borsten", "Reuzentieten", "Grote natuurlijke tieten",
        // more tags: ru
        "Огромная грудь", "Большие натуральные сиськи", "Большие сиськи милф", "Гигантские сиськи", "Грудастая милфа",
        "Большие буфера", "Большие дойки",
        // more tags: pl
        "Wielkie piersi", "Gigantyczne cycki", "Duże naturalne piersi", "Cycata milf",
        // more tags: tr
        "Kocaman meme", "Dev memeler", "Kocaman göğüsler", "Büyük göğüslü", "Büyük göğüslü kadın",
        // more tags: ja
        "爆乳熟女", "巨乳熟女", "乳揺れ",
        // more tags: zh
        "大奶子", "大胸美女", "奶子大", "波霸"
      ]
    },
    {
      id: "bd-petite",
      name: "Petite & small breasts: keywords",
      kind: "keywords",
      boorus: ["small_breasts", "flat_chest", "petite", "skinny", "tiny"],
      description: "Petite, tiny, skinny, flat-chested and small-breast terms in many languages.",
      default: false,
      items: [
        // en
        "Petite", "Tiny", "Tiny tits", "Tiny teen", "Small tits", "Small boobs", "Small breasts", "Flat chest",
        "Flat-chested", "Skinny", "Itty bitty", "Little tits", "Tiny titties", "Small titties", "Tiny girl",
        "Tiny girls", "Pocket size",
        // de
        "Zierlich", "Zierliche", "Kleine Titten", "Kleine Brüste", "Flachbrüstig", "Dünn", "Dünne",
        // es
        "Pequeñita", "Delgadita", "Flaquita", "Tetas pequeñas", "Pechos pequeños", "Chiquita",
        // fr
        "Menue", "Mince", "Petits seins", "Petite poitrine", "Minuscule",
        // it
        "Piccolina", "Minuta", "Magrolina", "Tette piccole", "Seno piccolo", "Esile",
        // pt
        "Pequenina", "Magrinha", "Mignon", "Peitos pequenos", "Seios pequenos", "Baixinha",
        // nl
        "Tengere", "Kleine tieten", "Kleine borsten", "Mager", "Magere",
        // ru
        "Миниатюрная", "Миниатюрные", "Худенькая", "Худые", "Маленькая грудь", "Плоская грудь", "Маленькие сиськи",
        "Крошка",
        // pl
        "Drobna", "Drobne", "Szczupła", "Szczupłe", "Małe cycki", "Małe piersi", "Płaska klatka",
        // tr
        "Minyon", "Zayıf", "Küçük göğüs", "Düz göğüs", "Ufak tefek", "Küçük memeler",
        // ja
        "ちっぱい", "貧乳", "小柄", "ミニマム", "スレンダー", "洗濯板",
        // zh
        "贫乳", "娇小", "嬌小", "平胸", "小奶", "瘦小",
        // ko
        "빈유", "작은 가슴", "아담", "마른",
        // th
        "ตัวเล็ก", "นมเล็ก", "หน้าอกเล็ก", "ตัวจิ๋ว",
        // ar
        "نحيلة", "صغيرة الحجم", "صدر صغير", "ثدي صغير",
        // id
        "Mungil", "Kecil", "Dada kecil", "Toket kecil", "Kurus"
      ]
    },
    {
      id: "bd-redhead",
      name: "Redhead: keywords",
      kind: "keywords",
      boorus: ["red_hair", "redhead", "ginger"],
      description: "Redhead and ginger terms in many languages.",
      default: false,
      items: [
        // en
        "Redhead", "Redheads", "Red head", "Red heads", "Ginger", "Gingers", "Red-haired", "Red hair", "Redheaded",
        "Red headed", "Fire crotch", "Ginger pussy",
        // de
        "Rothaarige", "Rothaarig", "Rote Haare", "Rotschopf", "Rothaarigen",
        // es
        "Pelirroja", "Pelirrojas", "Pelirrojo", "Pelo rojo",
        // fr
        "Rousse", "Rousses", "Cheveux roux",
        // it
        "Rossa", "Rosse", "Capelli rossi",
        // pt
        "Ruiva", "Ruivas", "Cabelo ruivo",
        // nl
        "Roodharige", "Roodharig", "Rood haar",
        // ru
        "Рыжая", "Рыжие", "Рыжеволосая", "Рыжий", "Рыжики",
        // pl
        "Rudowłosa", "Rudowłose", "Ruda", "Rude", "Rudowłosej",
        // tr
        "Kızıl saçlı", "Kızıl", "Kızıl saç", "Kızıllar",
        // ja
        "赤毛", "赤髪", "レッドヘア", "ジンジャー",
        // zh
        "红发", "紅髮", "红头发", "紅頭髮", "红发美女",
        // ko
        "빨간머리", "붉은 머리", "빨강 머리", "레드헤어",
        // th
        "ผมแดง", "ผมสีแดง", "สาวผมแดง",
        // ar
        "حمراء الشعر", "شعر أحمر", "حمراء",
        // id
        "Berambut merah", "Rambut merah", "Si rambut merah",
        // more tags: en
        "Redhead milf", "Redhead wife", "Redhead amateur", "Redhead mature", "Redhead anal", "Ginger milf",
        "Ginger bush", "Ginger fetish", "Firecrotch", "Carpet matches the drapes", "Freckled redhead",
        "Freckled ginger", "Redhead freckles", "Redhead with freckles", "Pale redhead", "Pale ginger", "Ginger pale",
        "Copper redhead",
        // more tags: de
        "Rothaarige Hausfrau",
        // more tags: es
        "Pelirroja caliente", "Pelirroja madura", "Pelirroja madurita", "Pelirroja amateur",
        // more tags: pt
        "Ruiva gostosa", "Ruiva safada", "Ruiva madura",
        // more tags: fr
        "Rousse mature", "Rousse sexy", "Rousse amateur", "Rousse naturelle",
        // more tags: it
        "Rossa sexy", "Rossa matura", "Rossa naturale",
        // more tags: ru
        "Рыжая милф", "Рыжая красотка", "Рыжая сексуальная", "Рыжая зрелая", "Рыжая зрелая женщина",
        // more tags: pl
        "Ruda milf", "Ruda dojrzała", "Ruda seksowna",
        // more tags: tr
        "Kızıl saçlı seksi", "Kızıl olgun",
        // more tags: ja
        "赤毛美女", "赤毛熟女", "ジンジャー美女",
        // more tags: zh
        "紅髮美女", "红发熟女", "紅髮熟女"
      ]
    },
    {
      id: "bd-blonde",
      name: "Blonde: keywords",
      kind: "keywords",
      boorus: ["blonde_hair", "blonde", "blond"],
      description: "Blonde terms in many languages.",
      default: false,
      items: [
        // en
        "Blonde", "Blondes", "Blond", "Blonde hair", "Blondie", "Platinum blonde", "Bleach blonde", "Blonde babe",
        "Blonde teen", "Blonde milf", "Dumb blonde", "Busty blonde",
        // de
        "Blondine", "Blondinen", "Blondes Haar", "Blonder",
        // es
        "Rubia", "Rubias", "Rubio", "Pelo rubio", "Rubita",
        // fr
        "Cheveux blonds",
        // it
        "Bionda", "Bionde", "Capelli biondi", "Biondina",
        // pt
        "Loira", "Loiras", "Loirinha", "Loirinhas", "Cabelo loiro",
        // nl
        "Blonde vrouw", "Blond haar",
        // ru
        "Блондинка", "Блондинки", "Блонд", "Блондиночка", "Светловолосая",
        // pl
        "Blondynka", "Blondynki", "Blondyneczka",
        // tr
        "Sarışın", "Sarışınlar", "Sarı saçlı", "Sarı",
        // ja
        "金髪", "ブロンド", "金髪娘",
        // zh
        "金发", "金髮", "金发美女", "金髮美女", "金发妹",
        // ko
        "금발", "블론드", "금발 미녀",
        // th
        "ผมบลอนด์", "สาวผมทอง", "ผมทอง",
        // ar
        "شقراء", "شقراوات", "شعر أشقر",
        // id
        "Pirang", "Berambut pirang", "Rambut pirang", "Bule pirang",
        // more tags: en
        "Blonde wife", "Blonde amateur", "Blonde mature", "Blonde bimbo", "Blonde slut", "Blonde whore",
        "Blonde anal", "Blonde big tits", "Blonde bbw", "Blonde cougar", "Blonde bombshell", "Blonde hottie",
        "Blonde pawg", "Blonde stepmom", "Blonde hotwife", "Blonde cuckold", "Blonde cheating wife", "Bimbofication",
        "Slutty blonde", "Skinny blonde", "Blonde Latina", "Blonde ebony",
        // more tags: de
        "Blondes Luder", "Blonde Hausfrau", "Blondes Biest", "Blonde Schlampe", "Blonde Reife",
        // more tags: es
        "Rubia caliente", "Rubia madura", "Rubia tetona", "Rubia con tetas grandes", "Rubia casada", "Rubia puta",
        // more tags: pt
        "Loira gostosa", "Loira safada", "Loira madura", "Loira peituda", "Loiraça", "Loirona", "Loira casada",
        // more tags: fr
        "Blonde sexy", "Blonde française", "Blonde pulpeuse",
        // more tags: it
        "Bionda matura", "Bionda tettona", "Bionda sexy", "Bionda italiana", "Biondona", "Bionda milf",
        // more tags: nl
        "Blonde vrouw sex", "Blonde moeder", "Blonde rijpe",
        // more tags: ru
        "Блондинка милф", "Блондинка зрелая", "Блондинка с большими сиськами", "Блондинка красотка",
        "Блондинка домашнее", "Блондинка секс", "Белокурая красотка",
        // more tags: pl
        "Blondynka milf", "Blondynka dojrzała", "Blondynka seks", "Blondynka cycata",
        // more tags: tr
        "Sarışın olgun", "Sarışın seksi", "Sarışın hatun", "Sarışın anne", "Sarışın milf",
        // more tags: ja
        "金髪美女", "金髪熟女", "金髪人妻", "ブロンド美女", "ブロンド熟女",
        // more tags: zh
        "金发熟女", "金髮熟女", "金发少妇", "金髮少婦"
      ]
    },
    {
      id: "bd-bigass",
      name: "Big ass: keywords",
      kind: "keywords",
      description: "Big ass, big booty and PAWG vocabulary in many languages. Off by default.",
      default: false,
      items: [
        "Big ass", "Huge ass", "Big booty", "Phat ass", "=PAWG", "Bubble butt", "Thick ass", "Big round ass",
        "Culona", "Culazo", "Nalgona", "Bundão", "Bunduda", "Rabuda", "Gros cul", "Culone", "Großer Arsch",
        "Dicker Arsch", "Groot kont", "Большая задница", "Большая жопа", "Duży tyłek", "Büyük kalça", "巨尻", "デカ尻",
        "大屁股", "蜜桃臀"
      ]
    },
    {
      id: "bd-hairy",
      name: "Hairy: keywords",
      kind: "keywords",
      description: "Hairy bush and armpit vocabulary in many languages. Plain 'hairy' and 'bush' are left out on purpose.",
      default: false,
      items: [
        "Hairy pussy", "Hairy bush", "Hairy armpits", "Hairy milf", "Natural bush", "Unshaved pussy", "Armpit fetish",
        "Behaarte Muschi", "Coño peludo", "Buceta peluda", "Chatte poilue", "Fica pelosa", "Волосатая киска",
        "Włochata cipa", "Kıllı amcık", "剛毛", "ワキ毛", "腋毛フェチ", "黑森林"
      ]
    }
  ]
});

KWF_CATALOG.push({
  id: "middle-east",
  name: "Arab & Middle Eastern",
  description: "Arab, Muslim, hijab and Middle Eastern terms and nationalities in many languages. Off by default.",
  lists: [
    {
      id: "me-terms",
      name: "Arab & Middle Eastern: keywords",
      kind: "keywords",
      boorus: ["hijab", "arab", "niqab"],
      description: "Arab, Muslim, hijab and Middle Eastern terms and nationalities in many languages.",
      default: false,
      items: [
        // en
        "Arab", "Arabs", "Arabic", "Arabian", "Arab girl", "Arab girls", "Arab babe", "Arab teen", "Arab milf",
        "Middle Eastern", "Middle East", "Muslim", "Muslims", "Muslim girl", "Muslim woman", "Hijab", "Hijabi",
        "Hijabis", "Niqab", "Burqa", "Burka", "Abaya", "Veiled", "Egyptian", "Saudi", "Emirati", "Dubai", "Lebanese",
        "Iraqi", "Iranian", "Persian", "Moroccan", "Algerian", "Tunisian", "Syrian", "Jordanian", "Palestinian",
        "Kuwaiti", "Qatari", "Yemeni", "Sharmota", "Sharmouta", "Sharmuta", "Khaleeji",
        // de
        "Araberin", "Arabisch", "Arabische", "Muslima", "Orientalin", "Kopftuch",
        // es
        "Árabe", "Árabes", "Musulmana", "Musulmanas", "Velo",
        // fr
        "Arabe", "Arabes", "Beurette", "Beurettes", "Maghrébine", "Musulmane", "Voilée",
        // it
        "Araba", "Velata",
        // pt
        "Muçulmana", "Muçulmanas",
        // nl
        "Moslima", "Moslimmeisje", "Hoofddoek",
        // ru
        "Арабка", "Арабки", "Арабская", "Мусульманка", "Мусульманки", "Хиджаб", "Хиджабе",
        // pl
        "Arabka", "Arabki", "Muzułmanka", "Muzułmanki", "Chusta",
        // tr
        "Arap", "Arap kızı", "Arap kadın", "Başörtülü", "Türbanlı", "Tesettürlü",
        // ja
        "アラブ", "アラブ人", "ムスリム", "ヒジャブ", "イスラム",
        // zh
        "阿拉伯", "穆斯林", "头巾", "頭巾", "伊斯兰", "伊斯蘭",
        // ko
        "아랍", "무슬림", "히잡", "이슬람",
        // th
        "อาหรับ", "มุสลิม", "ฮิญาบ",
        // ar
        "عربية", "عربيات", "عربي", "حجاب", "محجبة", "محجبات", "نقاب", "منقبة", "سكس عربي", "خليجية", "مصرية", "سعودية",
        // id
        "Jilbab", "Berjilbab", "Muslimah", "Cewek arab",
        // more English tags
        "Arab mom", "Arab wife", "Arab amateur", "Arab slut", "Arab sex", "Arab porn", "Arab xxx", "Arab hijab",
        "Arab muslim", "Arab anal", "Arab bbw", "Arab cam", "Arab webcam", "Arab gay", "Arab trans", "Arab couple",
        "Arab homemade", "Arab maid", "Arab beauty", "Arab MMF", "Arabic sex", "Arabic girl", "Arabic milf",
        "Arabic wife", "Arabic porn", "Arabic slut", "Araby", "Arabik", "Arabian girl", "Arabian milf",
        "Arabian princess", "Arabian babe", "Arab Hijabi", "Muslim milf", "Muslim wife", "Muslim slut", "Muslim sex",
        "Muslim porn", "Muslim amateur", "Muslim hijab", "Hijab sex", "Hijab porn", "Hijab milf", "Hijab slut",
        "Hijab wife", "Hijab girl", "Hijab amateur", "Hijabi milf", "Hijabi slut", "Hijabi sex", "Hijabi porn",
        "Hijabi wife", "Hijabi girl", "Hijabi amateur", "Niqabi", "Niqab sex", "Niqab porn", "Niqab slut",
        "Burqa sex", "Burqa porn", "Burka sex", "Chadori", "Iranian milf", "Iranian girl", "Persian milf",
        "Persian girl", "Persian babe", "Iraqi milf", "Iraqi girl", "Iraqi sex", "Syrian milf", "Syrian girl",
        "Lebanese milf", "Lebanese girl", "Egyptian milf", "Egyptian girl", "Egyptian sex", "Egyptian wife",
        "Saudi girl", "Saudi milf", "Saudi sex", "Saudi wife", "Emirati girl", "Kuwaiti girl", "Qatari girl",
        "Yemeni girl", "Moroccan milf", "Moroccan girl", "Moroccan sex", "Algerian milf", "Algerian girl",
        "Tunisian milf", "Tunisian girl", "Jordanian girl", "Palestinian girl",
        // more languages
        "Hijab sexo", "Porno árabe", "Sexo árabe", "Mujer árabe", "Chica árabe", "Sexe arabe", "Arabe amateur",
        "Arabe milf", "Musulmane voilée", "Arabisch Porno", "Arabischer Porno", "Kopftuchfrau", "Porno arabo",
        "Sesso arabo", "Арабское порно", "Арабский секс", "Мусульманское порно", "Хиджаб секс", "Паранджа", "Никаб",
        "Хиджабы", "Arabski seks", "Arabskie porno", "Hidżab", "Arap porno", "Arap sex", "Arap sikiş",
        "Başörtülü kız", "Başörtülü porno", "Türbanlı porno", "Arap kadınlar", "アラブ女性", "アラブ人妻", "アラブ系", "ブルカ", "ニカブ",
        "アバヤ", "ヒジャーブ", "阿拉伯女", "阿拉伯妹", "阿拉伯美女", "希贾布", "尼卡布", "아랍녀", "아랍 여자", "니캅", "부르카", "아바야", "히잡녀", "สาวอาหรับ",
        "นิกอบ", "บุรกา", "سكس محجبات", "سكس محجبة", "سكس مصري", "سكس مصريات", "سكس سعودي", "سكس خليجي", "سكس كويتي",
        "سكس اماراتي", "سكس قطري", "سكس عماني", "سكس بحريني", "سكس مغربي", "سكس جزائري", "سكس تونسي", "سكس ليبي",
        "سكس عراقي", "سكس سوري", "سكس لبناني", "سكس اردني", "سكس فلسطيني", "سكس يمني", "سكس سوداني", "سكس تركي",
        "سكس ايراني", "سكس تركية", "سكس ايرانية", "بنات عرب", "فتيات عربيات", "عربيه", "محجبه", "منقبه", "برقع",
        "خمار", "عباية", "عباءة", "بنات محجبات", "अरबी लड़की", "हिजाब", "बुर्का", "बुरका", "नकाब", "Awek tudung",
        "Awek arab", "Bokep arab", "Bokep jilbab", "Bokep hijab", "Tante arab", "Jilboobs", "Janda arab"
      ]
    },
    {
      id: "me-sites",
      name: "Arab & Middle Eastern: whole sites",
      kind: "sites",
      description: "Sites dedicated to Arab and Middle Eastern content. *word* blocks every site whose address contains that word.",
      default: false,
      items: [
        "*arabsex*", "*arabporn*", "*arabxxx*", "*arabtube*", "*arabsexx*", "*arabianporn*", "*arabicporn*",
        "*sexarab*", "*sexarabi*", "*sexaraby*", "*pornarab*", "*xnxxarab*", "*hijabporn*", "*niqabporn*",
        "*seks-arab*", "*sexe-arabe*", "*arabe-sex*", "*arabsexchat*"
      ]
    }
  ]
});

KWF_CATALOG.push({
  id: "eastern-europe",
  name: "Russian & Eastern European",
  description: "Russian, Ukrainian, Slavic and other Eastern European terms plus Czech studios. Off by default.",
  lists: [
    {
      id: "ee-terms",
      name: "Russian & Eastern European: keywords",
      kind: "keywords",
      boorus: ["russian", "ukrainian"],
      description: "Russian, Ukrainian, Slavic and other Eastern European terms and nationalities in many languages. 'Polish' only matches capitalized, so 'nail polish' does not.",
      default: false,
      items: [
        // en
        "Russian", "Russians", "Russian girl", "Russian girls", "Russian babe", "Russian teen", "Russian milf",
        "Russian mom", "Ukrainian", "Ukrainians", "Ukrainian girl", "Belarusian", "=Polish", "Czech", "Czechs",
        "Slovak", "Hungarian", "Romanian", "Bulgarian", "Serbian", "Croatian", "Slovenian", "Latvian", "Lithuanian",
        "Estonian", "Moldovan", "Albanian", "Eastern European", "Eastern Europe", "East European", "Slavic", "Slav",
        "Slavic girl", "Slavic babe", "Siberian", "Moscow", "Kiev", "Kyiv",
        // de
        "Russin", "Russische", "Ukrainerin", "Ukrainische", "Polin", "Polnische", "Tschechin", "Tschechische",
        "Osteuropäerin", "Slawin",
        // es
        "Rusa", "Rusas", "Ucraniana", "Ucranianas", "Polaca", "Polacas", "Checa", "Checas", "Europa del este",
        // fr
        "Russe", "Russes", "Ukrainienne", "Ukrainiennes", "Polonaise", "Tchèque", "Tchèques", "Slave",
        // it
        "Russa", "Ucraina", "Ucraine", "Polacca", "Ceca", "Slava",
        // pt
        "Russas", "Polonesa", "Tcheca", "Eslava",
        // nl
        "Oekraïense", "Poolse", "Tsjechische", "Slavische",
        // ru
        "Русская", "Русские", "Русская девушка", "Украинка", "Украинки", "Полька", "Польки", "Чешка", "Чешки",
        "Славянка", "Славянки", "Белоруска",
        // pl
        "Rosjanka", "Rosjanki", "Ukrainka", "Ukrainki", "Polka", "Polki", "Czeszka", "Czeszki", "Słowianka",
        // tr
        "Rus", "Rus kızı", "Rus kadın", "Ukraynalı", "Polonyalı", "Çek kızı",
        // ja
        "ロシア", "ロシア人", "ウクライナ", "ポーランド", "チェコ", "東欧",
        // zh
        "俄罗斯", "俄羅斯", "乌克兰", "烏克蘭", "东欧", "東歐", "斯拉夫",
        // ko
        "러시아", "러시안", "우크라이나", "동유럽", "슬라브",
        // th
        "รัสเซีย", "ยูเครน", "ยุโรปตะวันออก",
        // ar
        "روسية", "روسيات", "أوكرانية", "أوكرانيات", "سلافية",
        // id
        "Rusia", "Ukraina", "Cewek rusia", "Eropa timur"
      ]
    },
    {
      id: "ee-studios",
      name: "Russian & Eastern European: studios & series",
      kind: "studios",
      description: "Czech and other Eastern European studios and series (partial).",
      default: false,
      items: [
        // Czech
        "Czech Casting", "Czech Streets", "Czech Taxi", "Czech Couples", "Czech Massage", "Czech Cash",
        "Czech Wife Swap", "Czech Bitch", "Czech Fantasy", "Czech Harem", "Czech Mega Swingers", "Czech Parties",
        "Czech Sauna", "Czech Gangbang", "Czech Hunter", "Hunt4K", "Vip4K", "Public Agent", "Fake Taxi",
        "Fake Hostel", "Fake Driving School", "Fake Agent", "Fake Cop", "Fake Hospital", "Fake Boss", "Porn World",
        "Porn Czech", "Czech Experiment", "Czech Soundings", "Czech Superstars",
        // Russian
        "Russian Institute"
      ]
    }
  ]
});

// More fetish lists (off by default), appended to the BDSM & fetish topic
KWF_CATALOG.find((topic) => topic.id === "fetish").lists.push(
  {
    id: "ft-watersports",
    name: "Watersports & scat: keywords",
    kind: "keywords",
    boorus: ["urination", "peeing", "pee", "piss", "watersports", "golden_shower", "scat", "feces", "defecation", "excrement"],
    description: "Pee, piss, golden shower and scat vocabulary. Plain 'shit' and 'poop' are left out on purpose.",
    default: false,
    items: [
      // en
      "Watersports", "Water sports", "Pee", "Peeing", "Piss", "Pissing", "Piss drinking", "Pee drinking",
      "Golden shower", "Golden showers", "Urination", "Urolagnia", "Pissing on", "Peeing on", "Scat", "Scatting",
      "Scat porn", "Coprophilia", "Coprophagia", "Eating shit", "Shit eating", "Brown shower", "Toilet slave",
      "Human toilet", "Omorashi",
      // de
      "Natursekt", "Pinkeln", "Pissen", "Kaviar", "Pisse",
      // es
      "Lluvia dorada", "Mear", "Meada", "Orina", "Coprofagia", "Mear en",
      // fr
      "Pipi", "Urine", "Uro", "Scato", "Pluie dorée",
      // it
      "Pioggia dorata", "Pipì", "Pisciare", "Pisciata", "Piscio", "Urofilia",
      // pt
      "Chuva dourada", "Mijar", "Mijada", "Mijão", "Mijo",
      // nl
      "Plassen", "Plas", "Natte sport", "Plasseks",
      // ru
      "Золотой дождь", "Писсинг", "Писать", "Мочеиспускание", "Копрофилия", "Копрофагия", "Моча",
      // pl
      "Złoty deszcz", "Sikanie", "Szczanie", "Siku", "Mocz",
      // tr
      "Altın duş", "İşemek", "İdrar", "Çiş",
      // ja
      "おしっこ", "飲尿", "聖水", "スカトロ", "放尿", "お漏らし", "おもらし",
      // zh
      "圣水", "尿尿", "排尿", "喝尿", "吃屎", "黄金淋浴",
      // ko
      "오줌", "성수", "소변", "스카톨로지", "배변",
      // th
      "ฉี่", "ดื่มฉี่", "ปัสสาวะ",
      // ar
      "تبول", "بول", "شرب البول", "تبرز",
      // id
      "Kencing", "Minum kencing", "Pipis", "Ngompol", "Buang air kecil"
    ]
  },
  {
    id: "ft-creampie",
    name: "Creampie & cumshots: keywords",
    kind: "keywords",
    boorus: ["creampie", "cum_inside", "cum_in_pussy", "cum_in_mouth", "cum_on_face", "facial", "cumshot", "cum_on_body", "cum_overflow", "internal_cumshot"],
    description: "Creampie, cumshot, facial and cum-play vocabulary. Bukkake is part of the Group sex topic.",
    default: false,
    items: [
      // en
      "Creampie", "Creampies", "Cream pie", "Creampied", "Cumshot", "Cumshots", "Cum shot", "Facial", "Facials",
      "Cum in mouth", "Cum in pussy", "Cum on face", "Cum on tits", "Cum swallow", "Cum swallowing", "Swallowing",
      "Cum", "Cumming", "Cum inside", "Internal cumshot", "Cumpilation", "Cum compilation", "Cum play", "Snowball",
      "Cum dripping", "Cum drip", "Cum filled", "Cum eating", "Cum shower", "Cum covered", "Cum on ass",
      "Cum on pussy", "Pussy cum",
      // de
      "Besamung", "Besamt", "Gesichtsbesamung", "Abspritzen", "Sperma", "Cremepie", "Spermaschlucken", "Absamen",
      // es
      "Eyaculación", "Lechada", "Corrida", "Se corre", "Leche en la cara", "Tragando leche", "Semen", "Acabada",
      // fr
      "Éjaculation", "Éjac", "Sperme", "Gicler", "Éjac faciale", "Sperme dans la bouche",
      // it
      "Sborra", "Sborrata", "Eiaculazione", "Sborrata in faccia", "Sborrate",
      // pt
      "Gozada", "Gozo", "Esperma", "Gozando", "Gozar na boca", "Gozada na cara", "Porra",
      // nl
      "Spuiten", "Klaarkomen", "Spermashot",
      // ru
      "Кончил", "Кончает", "Сперма", "Камшот", "Крем-пай", "Кремпай", "Окончание в рот", "Кончил в рот", "Кончила",
      // pl
      "Wytrysk", "Spuszczanie", "Kremówka", "Spuścił się",
      // tr
      "Boşalma", "Sperm", "Yüze boşalma", "İçine boşalma", "Ağza boşalma",
      // ja
      "中出し", "顔射", "口内発射", "ぶっかけ", "精子", "ごっくん", "射精", "ザーメン",
      // zh
      "中出", "内射", "內射", "颜射", "顏射", "口爆", "射在里面",
      // ko
      "질싸", "중출", "얼싸", "사정", "정액",
      // th
      "น้ำแตก", "แตกใน", "แตกปาก", "น้ำเงี่ยน",
      // ar
      "قذف", "سائل منوي", "قذف داخل", "لبن",
      // id
      "Crot", "Ejakulasi", "Muncrat"
    ]
  }
);

// More fetish lists (off by default)
KWF_CATALOG.find((topic) => topic.id === "fetish").lists.push(
  {
    id: "ft-kink-studios",
    name: "Kink-network studios & channels",
    kind: "studios",
    description: "Kink.com and its channels, plus related BDSM studios. Partial; channel rosters change.",
    default: false,
    items: [
      "Kink.com", "Kink Studios", "Hogtied", "Behind Kink", "Fucking Machines", "Bound Gods", "KinkMen",
      "Public Disgrace", "Bound in Public", "Hardcore Gangbangs", "Divine Bitches", "TS Seduction", "Insex",
      "Device Bondage", "Ultimate Surrender", "Naked Kombat", "Kink On Demand", "Sexually Broken", "Whipped Ass",
      "Electro Sluts", "Upper Floor", "Men On Edge", "Brutal Sessions", "Water Bondage", "Everything Butt",
      "Wired Pussy", "Dungeon Sex", "Hardtied", "The Training of O", "Kink University"
    ]
  },
  {
    id: "ft-fetish-sites",
    name: "Fetish: whole sites",
    kind: "sites",
    description: "Kink-network sites, fetish marketplaces and fetish-word patterns. *word* blocks every site whose address contains that word.",
    default: false,
    items: [
      "kink.com", "hogtied.com", "fuckingmachines.com", "boundgods.com", "publicdisgrace.com", "fetlife.com",
      "wikifeet.com", "feetfinder.com", "hypnotube.com", "*footfetish*", "*feetporn*", "*footjob*", "*femdom*",
      "*bdsm*", "*bondage*", "*hypnoporn*", "*hypnotube*", "*giantess*", "*preggo*", "*pregnantporn*", "*bbwporn*",
      "*bbwtube*", "bbwhighway.com", "plumperpass.com"
    ]
  },
  {
    id: "ft-spanking",
    name: "Spanking & impact play: keywords",
    kind: "keywords",
    description: "Adult spanking and impact-play vocabulary. Punishment-style wording without an adult context is left out on purpose.",
    default: false,
    items: [
      "Spanking", "Spanked", "Spanking porn", "Spanking fetish", "Over the knee spanking", "=OTK",
      "Bare bottom spanking", "Hairbrush spanking", "Belt spanking", "Caning fetish", "Flogger", "Tawse",
      "Impact play", "Ass slapping", "Butt slapping", "Face slapping", "Domestic discipline", "Spanko", "お尻叩き", "尻叩き",
      "スパンキング", "お仕置きスパンキング"
    ]
  },
  {
    id: "ft-latex-hosiery",
    name: "Latex, leather & hosiery fetish: keywords",
    kind: "keywords",
    description: "Fetish-qualified phrases only. Plain 'latex', 'leather', 'pantyhose' and 'cosplay' are left out on purpose.",
    default: false,
    items: [
      "Latex fetish", "Latex catsuit", "Latex bondage", "Rubber fetish", "Rubberist", "Gas mask fetish",
      "Leather fetish", "Pantyhose fetish", "Pantyhose sex", "Nylon fetish", "Stockings fetish", "Lingerie fetish",
      "Corset fetish", "Crotchless panties", "Used panties", "Panty sniffing", "Panty fetish", "Wetlook",
      "Wet and messy", "Sploshing", "Spandex fetish", "Zentai", "Catsuit fetish", "High heel fetish",
      "Stiletto fetish", "Boot fetish", "Boot worship", "Cosplay porn", "Cosplay sex", "Latexfetisch", "Gummifetisch",
      "Strumpfhosen Fetisch", "Dessous Fetisch", "Fetichismo de látex", "Fetiche de medias", "Fétichisme du latex",
      "Fétichisme des bas", "Feticismo del lattice", "Feticismo dei collant", "Латекс фетиш", "Колготки фетиш",
      "Чулки фетиш", "Lateks fetysz", "Rajstopy fetysz", "Lateks fetişi", "Külotlu çorap fetişi", "ラテックスフェチ",
      "ラバーフェチ", "パンストフェチ", "ストッキングフェチ", "ガスマスクフェチ", "コスプレエッチ", "乳胶癖", "橡胶癖", "丝袜癖"
    ]
  },
  {
    id: "ft-voyeur",
    name: "Voyeur & hidden cam: keywords",
    kind: "keywords",
    description: "Voyeur, hidden-camera and upskirt vocabulary in adult context.",
    default: false,
    items: [
      "Voyeur porn", "Hidden cam sex", "Hidden camera sex", "Spy cam sex", "Spycam", "Upskirt", "Downblouse",
      "Toilet cam", "Shower cam", "Window peeping", "Versteckte Kamera Sex", "Spannerei", "Cámara oculta sexo",
      "Cámara espía", "Câmera escondida sexo", "Caméra cachée sexe", "Telecamera nascosta sesso",
      "Скрытая камера секс", "Скрытая камера в туалете", "Вуайеризм", "Ukryta kamera seks", "Gizli kamera seks",
      "Röntgenci", "盗撮", "盗撮動画", "隠し撮り", "パンチラ盗撮", "偷拍", "偷拍视频", "偷窥", "针孔摄像头偷拍"
    ]
  },
  {
    id: "ft-public-exhib",
    name: "Public sex & exhibitionism: keywords",
    kind: "keywords",
    description: "Public, outdoor and exhibitionism phrases. Nudist and naturist vocabulary is not included.",
    default: false,
    items: [
      "Public sex", "Public flashing", "Public blowjob", "Public handjob", "Public masturbation", "Public toilet sex",
      "Beach sex", "Car sex", "Parking lot sex", "Outdoor sex", "Outdoor blowjob", "Exhibitionist", "Exhibitionism",
      "Nude in public", "Naked in public", "Street flashing", "Public Agent", "Public Pickups", "Sexo en público",
      "Sexo en la calle", "Sexo en la playa", "Exhibicionista", "Sexo em público", "Exibicionista", "Sexe en public",
      "Exhibitionniste", "Sesso in pubblico", "Esibizionista", "Öffentlicher Sex", "Sex im Freien", "Exhibitionistin",
      "Seks in het openbaar", "Секс на публике", "Эксгибиционистка", "Seks publiczny", "Ekshibicjonistka",
      "Halka açık seks", "Teşhirci", "野外露出", "野外セックス", "野外フェラ", "露出プレイ", "露出狂", "青姦", "カーセックス", "公共场合性爱", "车震", "露出癖"
    ]
  },
  {
    id: "ft-sissy-feminization",
    name: "Sissy & feminization: keywords",
    kind: "keywords",
    description: "Sissy-training and feminization phrases. Plain 'sissy' and 'crossdresser' are left out on purpose.",
    default: false,
    items: [
      "Sissy slut", "Sissy training", "Sissy trainer", "Sissy hypno", "Sissy humiliation", "Sissy maid",
      "Sissy bimbo", "Sissification", "Sissified", "Sissy caption", "Sissy porn", "Sissy cuckold", "Sissy chastity",
      "Forced feminization", "Forced fem", "Forced crossdressing", "Maid training", "Feminización forzada",
      "Feminização forçada", "Féminisation forcée", "Zwangsfeminisierung", "Принудительная феминизация", "女装M",
      "強制女装", "女装調教", "メス堕ち", "伪娘", "强制女装"
    ]
  }
);

// More acts and categories, cam and creator sites, major tube sites (all lists off by default)
KWF_CATALOG.push({
  id: "categories",
  name: "Acts & categories",
  description: "Oral, squirting and masturbation, amateur and webcam vocabulary, plus casting-series studios. All off by default.",
  lists: [
    {
      id: "ac-oral",
      name: "Oral & blowjob: keywords",
      kind: "keywords",
      description: "Blowjob, deepthroat, cunnilingus and related vocabulary in many languages. Plain 'oral' is left out on purpose.",
      default: false,
      items: [
        "Blowjob", "Sloppy blowjob", "Deepthroat", "Deep throat", "Throat fuck", "Face fuck", "Facefuck",
        "Skull fuck", "Cock sucking", "Cocksucking", "Dick sucking", "Sucking cock", "Sucking dick", "Giving head",
        "Blowbang", "Cunnilingus", "Eating pussy", "Pussy licking", "Oral creampie", "Blowjob compilation",
        "POV blowjob", "Public blowjob", "Car blowjob", "Handjob", "Cock worship", "Garganta profunda", "Sexo oral",
        "Mamada", "Felación", "Boquete", "Fellation", "Gorge profonde", "Pompino", "Gola profonda", "Schwanz blasen",
        "Schwanz lutschen", "Mundfick", "Pijpen", "Dieptekeel", "Минет", "Глубокий минет", "Отсос", "Куннилингус",
        "Obciąganie", "Loda", "Oral seks", "Derin boğaz", "フェラ", "フェラチオ", "ディープスロート", "イラマチオ", "喉奥", "クンニ", "手コキ",
        "口交", "深喉", "口爆"
      ]
    },
    {
      id: "ac-squirt-solo",
      name: "Squirting & masturbation: keywords",
      kind: "keywords",
      description: "Squirting, female ejaculation, masturbation, JOI and edging vocabulary. Plain 'solo', 'edge' and 'vibrator' are left out on purpose.",
      default: false,
      items: [
        "Squirt", "Squirting", "Squirter", "Squirt compilation", "Female ejaculation", "Gushing orgasm",
        "Female masturbation", "Solo female", "Solo masturbation", "Jerking off", "Jerk off instruction", "=JOI",
        "Cum countdown", "Cum on command", "Edging porn", "Gooning", "Gooner", "Goon session", "Wanking",
        "Fingering herself", "Hitachi orgasm", "Magic wand orgasm", "Dildo riding", "Dildo fucking", "Clit rubbing",
        "Remote control vibrator", "Orgasm compilation", "Ruined orgasm", "Orgasm denial", "Chorreando",
        "Eyaculación femenina", "Pajeándose", "Consolador", "Éjaculation féminine", "Se branler", "Branlette",
        "Eiaculazione femminile", "Pugnetta", "Weibliche Ejakulation", "Wichsen", "Wichsanleitung", "Squirten",
        "Vrouwelijke ejaculatie", "Сквирт", "Женская эякуляция", "Дрочит", "Дилдо", "Фаллоимитатор", "Wytrysk żeński",
        "Kadın boşalması", "Parmaklama", "潮吹き", "オナニー", "オナニー指示", "オナサポ", "バイブ", "電マ", "ディルド", "射精管理", "喷潮", "打飞机",
        "跳蛋", "按摩棒"
      ]
    },
    {
      id: "st-amateur-cam",
      name: "Amateur, sextape & webcam: keywords",
      kind: "keywords",
      description: "Homemade, sex tape, leak and webcam-show phrases. Plain 'amateur', 'homemade' and 'POV' are left out on purpose.",
      default: false,
      items: [
        "Homemade porn", "Amateur porn", "Amateur sex", "Amateur couple", "Real amateur", "Sextape", "Sex tape",
        "Leaked sex tape", "Leaked nudes", "OnlyFans leak", "Webcam girl", "Webcam show", "Camgirl", "Cam girl",
        "Cam show", "Camwhore", "Live sex cam", "POV sex", "POV blowjob", "Selfie nudes", "Домашнее порно",
        "Любительское порно", "Вебкам", "Domowe porno", "Amatör porno", "ハメ撮り", "ライブチャット", "裸聊"
      ]
    },
    {
      id: "st-casting",
      name: "Casting & pickup series: studios",
      kind: "studios",
      description: "Casting, pickup and reality series brands (partial). General networks are not listed.",
      default: false,
      items: [
        "Fake Taxi", "Fake Agent", "Fake Hospital", "Fake Cop", "Fake Driving School", "Fake Hostel", "Fake Holiday",
        "Public Agent", "Czech Casting", "Czech Streets", "Czech Couples", "Czech Massage", "Czech Taxi",
        "Czech Wife Swap", "Czech Mega Swingers", "Czech Group Sex", "Czech Orgy", "Czech Fantasy", "Czech Bitch",
        "Czech Hunter", "Money Talks", "Backroom Casting Couch", "Casting Couch X", "Casting Couch HD",
        "Girls Do Porn", "Porn Pros", "Bang Bus"
      ]
    }
  ]
});

KWF_CATALOG.push({
  id: "cam",
  name: "Cam & creator sites",
  description: "Whole-site lists for live-cam sites and adult clip stores, plus a separate opt-in list for mixed creator platforms such as OnlyFans. All off by default.",
  lists: [
    {
      id: "cam-sites",
      name: "Cam & adult-creator: whole sites",
      kind: "sites",
      description: "Live-cam sites and adult clip stores. *word* blocks every site whose address contains that word.",
      default: false,
      items: [
        "chaturbate.com", "stripchat.com", "bongacams.com", "cam4.com", "camsoda.com", "myfreecams.com",
        "livejasmin.com", "flirt4free.com", "streamate.com", "imlive.com", "camwhores.tv", "xhamsterlive.com",
        "superchatlive.com", "manyvids.com", "clips4sale.com", "iwantclips.com", "loyalfans.com", "justfor.fans",
        "*camgirl*", "*webcamsex*", "*livesex*", "*chaturbate*", "*stripchat*"
      ]
    },
    {
      id: "creator-platforms",
      name: "Creator platforms (mixed content): whole sites",
      kind: "sites",
      description: "OnlyFans, Fansly and similar creator platforms. They also host non-explicit content, so this is a separate opt-in list. *word* blocks every site whose address contains that word.",
      default: false,
      items: [
        "onlyfans.com", "fansly.com", "fanvue.com", "*onlyfans*"
      ]
    }
  ]
});

KWF_CATALOG.push({
  id: "tubes",
  name: "Major tube sites",
  description: "A whole-site list for the biggest tube sites, matched by brand name so mirrors are caught too. Off by default.",
  lists: [
    {
      id: "tb-sites",
      name: "Major tube sites: whole sites",
      kind: "sites",
      description: "The biggest tube sites by brand name, so mirrors and new domains are caught too. *word* blocks every site whose address contains that word.",
      default: false,
      items: [
        "xhamster46.desi", "xhaccess.com", "xnxx.es", "faphouse.com", "faphouse2.com", "letsporn.com", "videoxx.com",
        "pimpbunny.com", "qorno.com", "simpcity.cr", "leakgallery.com", "cityheaven.net", "*xhamster*", "*xvideos*",
        "*xnxx*", "*pornhub*", "*redtube*", "*youporn*", "*spankbang*"
      ]
    }
  ]
});

// Tags that do not exist on a given site (checked against its own tag search); skipped when writing that site's blacklist.
const KWF_BOORU_SKIP = {
  "gelbooru.com": ["interracial_yuri", "interracial_couple", "interracial_fellatio", "interracial_yaoi", "interracial_anal", "black_body", "ebony", "asian_male", "asian_futa", "chinese_female", "chinese_male", "korean_female", "korean_male", "filipina", "taiwanese", "indonesian", "indian", "transgender_woman", "transgender_male", "trans_man", "trans_girl", "transfem", "shemale", "gay", "homosexual", "twink", "sissy", "stepmom", "stepdad", "stepfather_and_stepson", "stepsibling", "stepbrother", "stepson", "stepdaughter", "stepcest", "anal_masturbation", "daisy_chain", "mmf", "latina", "latino", "hispanic", "cuban", "venezuelan", "novelai", "feral", "anthro_on_feral", "scalie", "canine", "canid", "felid", "equine", "lagomorph", "kemono", "yiff"]
};
