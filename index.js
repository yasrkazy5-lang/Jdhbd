/*  ========================================
    Z7 Store — index.js
    ========================================
    ✅ هنا تحط جميع الروابط والإعدادات
    ✅ غيّر الروابط حسب ما تبي
    ========================================  */

const Z7_CONFIG = {

    // ===== روابط تحميل التطبيق =====
    // غيّر كل رابط لرابطك الفعلي
    downloadLinks: {
        android: {
            url: "https://play.google.com/store/apps/details?id=com.z7store.app",
            label: "Google Play",
            icon: "fab fa-google-play",
            class: "android"
        },
        ios: {
            url: "https://apps.apple.com/app/z7-store/id123456789",
            label: "App Store",
            icon: "fab fa-apple",
            class: "ios"
        },
        windows: {
            url: "https://z7store.com/download/Z7Store-Setup.exe",
            label: "Windows",
            icon: "fab fa-windows",
            class: "windows"
        },
        apk: {
            url: "https://z7store.com/download/Z7Store.apk",
            label: "تحميل APK",
            icon: "fas fa-download",
            class: "apk"
        }
    },

    // ===== روابط التواصل الاجتماعي =====
    socialLinks: {
        whatsapp:  "https://wa.me/966500000000",
        telegram:  "https://t.me/z7store",
        discord:   "https://discord.gg/z7store",
        instagram: "https://instagram.com/z7store",
        twitter:   "https://twitter.com/z7store",
        tiktok:    "https://tiktok.com/@z7store",
        youtube:   "https://youtube.com/@z7store"
    },

    // ===== بيانات الخدمات =====
    services: [
        {
            icon: "fas fa-shopping-cart",
            title: "شراء حسابات",
            desc: "آلاف الحسابات المضمونة لأشهر الألعاب بأسعار تنافسية مع ضمان كامل."
        },
        {
            icon: "fas fa-hand-holding-usd",
            title: "بيع حسابات",
            desc: "عندك حساب تبي تبيعه؟ سجله عندنا ونوصلك بأفضل المشترين."
        },
        {
            icon: "fas fa-coins",
            title: "شحن الألعاب",
            desc: "شحن فوري ومضمون لجميع الألعاب بأسعار أقل من السوق."
        },
        {
            icon: "fas fa-gift",
            title: "بطاقات هدايا",
            desc: "بطاقات رقمية فورية لجميع المنصات — Google Play, iTunes, PSN."
        },
        {
            icon: "fas fa-exchange-alt",
            title: "تبادل حسابات",
            desc: "بادل حسابك بحساب ثاني بأمان عبر نظام المبادلة المحمي."
        },
        {
            icon: "fas fa-level-up-alt",
            title: "رفع مستوى",
            desc: "خدمة بوست لحسابك بواسطة محترفين مع الحفاظ على أمان حسابك."
        }
    ],

    // ===== بيانات الحسابات =====
    accounts: [
        {
            game: "Fortnite",
            category: "fortnite",
            emoji: "🎮",
            bg: "linear-gradient(135deg, #1a1a2e, #16213e)",
            desc: "+150 سكن نادر — باتل باس كامل",
            price: 49.99,
            oldPrice: 80,
            tag: "hot",
            tagText: "🔥 الأكثر مبيعاً"
        },
        {
            game: "PUBG Mobile",
            category: "pubg",
            emoji: "🔫",
            bg: "linear-gradient(135deg, #2d1b00, #1a1100)",
            desc: "مستوى 70+ — أسلحة وملابس نادرة",
            price: 35.99,
            oldPrice: 60,
            tag: "new",
            tagText: "✨ جديد"
        },
        {
            game: "Free Fire",
            category: "freefire",
            emoji: "🔥",
            bg: "linear-gradient(135deg, #1a0000, #2d0a0a)",
            desc: "V-Badge — شخصيات Elite كاملة",
            price: 19.99,
            oldPrice: 40,
            tag: "sale",
            tagText: "💰 خصم 50%"
        },
        {
            game: "Valorant",
            category: "valorant",
            emoji: "🎯",
            bg: "linear-gradient(135deg, #1a0020, #2d0035)",
            desc: "Immortal — سكنات نادرة + عملاء كاملين",
            price: 89.99,
            oldPrice: 120,
            tag: "hot",
            tagText: "🔥 حصري"
        },
        {
            game: "Roblox",
            category: "roblox",
            emoji: "🧊",
            bg: "linear-gradient(135deg, #1a1a1a, #2a2a2a)",
            desc: "+5000 روبوكس — أيتمات ليمتد نادرة",
            price: 24.99,
            oldPrice: 45,
            tag: "new",
            tagText: "✨ جديد"
        },
        {
            game: "Genshin Impact",
            category: "genshin",
            emoji: "⚔️",
            bg: "linear-gradient(135deg, #0d1b2a, #1b2838)",
            desc: "AR 55+ — شخصيات 5 نجوم متعددة",
            price: 69.99,
            oldPrice: 100,
            tag: "hot",
            tagText: "🔥 مميز"
        },
        {
            game: "Clash of Clans",
            category: "coc",
            emoji: "🏰",
            bg: "linear-gradient(135deg, #002200, #003300)",
            desc: "تاون هول 15 ماكس — أبطال كاملة",
            price: 29.99,
            oldPrice: 55,
            tag: "sale",
            tagText: "💰 عرض خاص"
        },
        {
            game: "EA FC 25",
            category: "fifa",
            emoji: "⚽",
            bg: "linear-gradient(135deg, #001a00, #002200)",
            desc: "لاعبين أيقونات — +2 مليون كوينز",
            price: 44.99,
            oldPrice: 70,
            tag: "hot",
            tagText: "🔥 مطلوب"
        }
    ],

    // ===== بيانات الشحن =====
    topups: [
        {
            emoji: "🎮",
            game: "شحن PUBG Mobile",
            desc: "شحن UC فوري",
            options: ["60 UC", "325 UC", "660 UC", "1800 UC", "3850 UC", "8100 UC"]
        },
        {
            emoji: "🔥",
            game: "شحن Free Fire",
            desc: "شحن جواهر فوري",
            options: ["100 جوهرة", "310 جوهرة", "520 جوهرة", "1060 جوهرة", "2180 جوهرة"]
        },
        {
            emoji: "🏗️",
            game: "شحن Fortnite",
            desc: "شحن V-Bucks فوري",
            options: ["1000 V-Bucks", "2800 V-Bucks", "5000 V-Bucks", "13500 V-Bucks"]
        },
        {
            emoji: "⚽",
            game: "شحن EA FC",
            desc: "شحن FC Points",
            options: ["100 Points", "500 Points", "1050 Points", "2200 Points", "5900 Points"]
        },
        {
            emoji: "🧊",
            game: "شحن Roblox",
            desc: "شحن Robux فوري",
            options: ["400 Robux", "800 Robux", "1700 Robux", "4500 Robux", "10000 Robux"]
        },
        {
            emoji: "⚔️",
            game: "شحن Clash of Clans",
            desc: "شحن جمز فوري",
            options: ["80 جمز", "500 جمز", "1200 جمز", "2500 جمز", "6500 جمز"]
        }
    ],

    // ===== آراء العملاء =====
    reviews: [
        {
            stars: 5,
            text: "اشتريت حساب فورتنايت وتم التسليم بأقل من 5 دقائق. تعامل ممتاز ومضمون 100%.",
            name: "أحمد محمد",
            role: "لاعب محترف",
            avatar: "أ",
            color: "#0077b6"
        },
        {
            stars: 5,
            text: "شحنت ببجي عدة مرات والشحن دايم فوري. أسعارهم أفضل شي بالسوق والدعم ممتاز.",
            name: "خالد العتيبي",
            role: "يوتيوبر ألعاب",
            avatar: "خ",
            color: "#00b4d8"
        },
        {
            stars: 4.5,
            text: "بعت حسابي كلاش بسعر ممتاز بدون أي مشاكل. المنصة سهلة والتعامل احترافي.",
            name: "نورة السالم",
            role: "من السعودية",
            avatar: "ن",
            color: "#0096c7"
        }
    ]
};