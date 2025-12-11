export interface Committee {
    id: number;
    slug: string;
    name: string;
    icon: string;
    subtitle: string;
    description: string;
    topics: string[];
    stats: {
        delegates: number;
        language: string;
        difficulty: string;
    };
    specialNote?: {
        title: string;
        text: string;
    };
}

export const committees: Committee[] = [
    {
        id: 1,
        slug: '1',
        name: 'Adalet Komitesi',
        icon: '⚖️',
        subtitle: "Türkiye'nin yargı sistemini ele alan, adalet ve hukuk reformlarını tartışan prestijli komitemiz.",
        description: "Adalet Komitesi’ nde genellikle hukuk, adalet sistemi, insan hakları ve hukukun üstünlüğü konuları hakkında tartışılır.",
        topics: [
            "Yargı bağımsızlığının güçlendirilmesi",
            "Ceza ve infaz sisteminde reform",
            "Siber suçlarla mücadele mevzuatı",
            "Hukuki yardım ve erişim hakları",
            "Alternatif uyuşmazlık çözüm yöntemleri"
        ],
        stats: {
            delegates: 20,
            language: 'TR',
            difficulty: 'Orta'
        }
    },
    {
        id: 2,
        slug: '2',
        name: 'Milli Eğitim Komitesi',
        icon: '🎓',
        subtitle: "Türkiye'nin eğitim sistemini iyileştirmeyi, fırsat eşitliğini ve müfredat reformlarını hedefleyen komitemiz.",
        description: "Milli Eğitim Komitesi, genellikle eğitim politikaları, eğitim sistemi, eğitim kalitesi, öğretmen eğitimi ve eğitimde eşitlik konuları hakkında tartışılır.",
        topics: [
            "Milli Eğitim Akademisi kurularak öğretmenlerin zorunlu eğitime tabii tutulması.",
            "Zorunlu din derslerinin kaldırılması.",
            "Türkiye’de Eğitim Müfredatında Uluslarası standartlara uyum ve yerli-milli içerik arasındaki denge."
        ],
        stats: {
            delegates: 25,
            language: 'TR',
            difficulty: 'Başlangıç'
        }
    },
    {
        id: 3,
        slug: '3',
        name: 'Dış İşleri Komitesi',
        icon: '🌍',
        subtitle: "Türkiye'nin uluslararası ilişkilerini ve dış politikasını şekillendiren stratejik komitemiz.",
        description: "Dışişleri Komitesi’nde genellikle uluslararası ilişkiler, diplomasi, dış politika ve ülkeler arası işbirliği konuları hakkında tartışmalar yapılır.",
        topics: [
            "GKRY’nin KKTC’de Gayrimenkul Alan Şahıslara Yönelik Eylemleri ve Kıbrıs Adasındaki Son Gelişmeler",
            "Türk Devletleri Teşkilatı Üye Devletleri Arasında Dijital Ekonomi Ortaklık Anlaşmasının Onaylanması"
        ],
        stats: {
            delegates: 20,
            language: 'TR',
            difficulty: 'İleri'
        }
    },
    {
        id: 4,
        slug: '4',
        name: 'İç İşleri Komitesi',
        icon: '🏛️',
        subtitle: "Türkiye'nin iç güvenlik, yerel yönetim ve kamu düzeni politikalarını şekillendiren komitemiz.",
        description: "İçişleri Komitesi, genellikle iç güvenlik, kamu düzeni, göç, afet yönetimi ve yerel yönetim konuları hakkında tartışılır.",
        topics: [
            "Afet Yönetimi ve Risk Azaltma Politikaları: Deprem, sel ve diğer afetlere karşı hazırlık, müdahale ve risk azaltma kapasitesinin güçlendirilmesi amacıyla ilgili kurumların koordinasyonu, erken uyarı sistemleri, kentsel dönüşüm ve afet bilinci çalışmalarının değerlendirilmesi.",
            "Asayiş ve İç Güvenliğin Sağlanması: Ülke genelinde kamu düzeninin korunması, suç oranlarının azaltılması, ruhsatsız silahlanma ve organize suçlarla mücadele kapsamında yürütülen faaliyetlerin değerlendirilmesi; ilgili kurumlar arasındaki koordinasyonun güçlendirilmesi ve iç güvenliğe yönelik yeni stratejilerin ele alınması.",
            "Göç Yönetimi ve Entegrasyon: Düzensiz göçle mücadele, yabancıların kayıt ve denetim süreçleri ile entegrasyon çalışmalarının geliştirilmesine yönelik mevcut politikaların ve kurumlar arası koordinasyonun değerlendirilmesi."
        ],
        stats: {
            delegates: 22,
            language: 'TR',
            difficulty: 'Orta'
        }
    },
    {
        id: 5,
        slug: '5',
        name: 'Din İşleri Komitesi',
        icon: '☪️',
        subtitle: "Türkiye'de din özgürlüğü, Diyanet İşleri ve toplumsal uyum konularını inceleyen komitemiz.",
        description: "Din İşleri Komitesi, genellikle din ve devlet ilişkileri, dini özgürlükler, dini eğitim, dini kurumlar ve dini çeşitlilik konuları hakkında tartışılır.",
        topics: [
            "Türkiyede dini eğitim zorunluluğu ve etkileri - İhtiyaç mı baskı mı?",
            "Laiklik düzenlemeleri - Avrupa Tipi Laiklik mi, Fransız Tipi Laiklik mi?",
            "Türkiyede dini toplulukların yeri - Gereksinim mi, kutuplaşma mı?"
        ],
        stats: {
            delegates: 18,
            language: 'TR',
            difficulty: 'Orta'
        }
    },
    {
        id: 6,
        slug: '6',
        name: 'Hazine ve Maliye Komitesi',
        icon: '💰',
        subtitle: "Türkiye'nin ekonomi politikalarını, bütçe yönetimini ve mali reformları şekillendiren komitemiz.",
        description: "Hazine ve Maliye Komitesi’ nde genellikle ekonomi, mali politika, bütçe, vergi, kamu harcamaları ve ekonomik kalkınma konuları hakkında tartışılır.",
        topics: [
            "Enflasyonla mücadele ve Fiyat artışlarının kontrolü.",
            "Yoksulluk/Açlık sınırı ile asgari ücret arasındaki fark.",
            "Alım gücünün korunması ve sosyal refah tedbirleri,vergi düzenlemeleri ve vergi adaletinin güçlendirilmesi."
        ],
        stats: {
            delegates: 20,
            language: 'TR',
            difficulty: 'İleri'
        }
    },
    {
        id: 7,
        slug: '7',
        name: 'Türk Dünyasında Siyaset Tarihi',
        icon: '📜',
        subtitle: "Tarihi kararları yeniden canlandıran, Türk tarihinin önemli anlarını simüle eden özel komitemiz.",
        description: "Türk Dünyasında Siyaset Tarihi Komitesi’ nde genellikle Türk devletlerinin tarihi, Türk milletlerinin siyasi gelişimi, Türk birliği ve işbirliği konuları hakkında tartışılır.",
        topics: [
            "Kurtuluş Savaşı ve stratejik kararlar",
            "Cumhuriyet'in ilanı ve devrim süreçleri",
            "Çok partili hayata geçiş",
            "Soğuk Savaş döneminde Türkiye",
            "Türk Birliği ve Turan ideali"
        ],
        stats: {
            delegates: 15,
            language: 'TR',
            difficulty: 'İleri'
        },
        specialNote: {
            title: "⭐ Özel Komite",
            text: "Bu komite, diğer komitelerden farklı olarak tarihi bir simülasyon formatında çalışır."
        }
    }
];
