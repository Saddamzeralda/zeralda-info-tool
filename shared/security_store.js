/* ZERALDA info TOOL — Security, Networking & IT Storefront Engine (FR / AR) */
(function () {
  "use strict";

  const WHATSAPP_NUMBER = "213559666951";

  const WILAYAS = [
    "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna",
    "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira",
    "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou",
    "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
    "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine",
    "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
    "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arréridj", "35 - Boumerdès",
    "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
    "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma",
    "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar",
    "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah", "54 - In Guezzam", "55 - Touggourt",
    "56 - Djanet", "57 - El M'Ghair", "58 - El Meniaa"
  ];

  const CATEGORIES = [
    { id: "cameras", icon: "fa-video", fr: "Caméras de surveillance", ar: "كاميرات المراقبة" },
    { id: "enregistreurs", icon: "fa-server", fr: "Enregistreurs DVR / NVR", ar: "أجهزة التسجيل DVR / NVR" },
    { id: "kits", icon: "fa-box-open", fr: "Kits complets surveillance", ar: "باقات مراقبة كاملة" },
    { id: "alarme", icon: "fa-bell", fr: "Alarmes sans fil", ar: "أنظمة الإنذار اللاسلكية" },
    { id: "videophone", icon: "fa-door-open", fr: "Vidéophone & VoIP", ar: "فيديوفون وهواتف IP" },
    { id: "pointeuse", icon: "fa-fingerprint", fr: "Pointeuse & Contrôle d'accès", ar: "البصمة والتحكم في الدخول" },
    { id: "reseau", icon: "fa-network-wired", fr: "Switchs PoE, Routeurs & SFP", ar: "سويتش PoE، راوترات و SFP" },
    { id: "fibre", icon: "fa-diagram-project", fr: "Fibre Optique & FTTX", ar: "الألياف البصرية والملحقات" },
    { id: "cablage", icon: "fa-ethernet", fr: "Câblage, Armoires & Legrand", ar: "الكابلات، الخزائن و Legrand" },
    { id: "onduleurs", icon: "fa-bolt", fr: "Onduleurs (UPS) & Alimentation", ar: "أجهزة UPS ومحولات الطاقة" },
    { id: "mesure", icon: "fa-screwdriver-wrench", fr: "Appareils de mesure & Outillage", ar: "أجهزة القياس وأدوات التركيب" },
    { id: "stockage", icon: "fa-hard-drive", fr: "Stockage & Accessoires CCTV", ar: "التخزين وملحقات الكاميرات" },
    { id: "ai_tools", icon: "fa-robot", fr: "Abonnements IA (ChatGPT, Claude, Gemini)", ar: "اشتراكات الذكاء الاصطناعي" },
    { id: "software_os", icon: "fa-laptop-code", fr: "Windows, Office & Logiciels Pro", ar: "ويندوز، أوفيس وبرامج احترافية" },
    { id: "adobe_design", icon: "fa-wand-magic-sparkles", fr: "Adobe, Design & Création", ar: "برامج التصميم والمونتاج" },
    { id: "antivirus_sec", icon: "fa-shield-virus", fr: "Antivirus & Sécurité PC", ar: "برامج الحماية والأنتي فيروس" },
    { id: "vpn_cloud", icon: "fa-cloud", fr: "VPN, Cloud & Services Numériques", ar: "خدمات VPN والسحابة والاشتراكات" }
  ];

  let PRODUCTS = [
    {
      id: "zt-intercom-ip7",
      sku: "ZT-VDP-702IP",
      cat: "videophone",
      featured: true,
      promo: true,
      price: 24500,
      oldPrice: 28000,
      img: "/assets/security/intercom.jpg",
      fr: {
        title: "Kit Vidéophone IP 7\" Tactile + Platine Extérieure",
        desc: "Écran tactile HD 7 pouces, platine métallique anti-vandale IP65 avec vision nocturne, ouverture de gâche à distance via smartphone."
      },
      ar: {
        title: "طقم فيديوفون IP شاشة لمس 7 بوصة + وحدة خارجية",
        desc: "شاشة لمس عالية الدقة 7 بوصة مع وحدة خارجية معدنية مقاومة للماء IP65 ورؤية ليلية وإمكانية فتح الباب عن بعد عبر الهاتف."
      }
    },
    {
      id: "zt-cam-dome-5mp",
      sku: "ZT-DM-5MP-IR",
      cat: "cameras",
      featured: true,
      promo: false,
      price: 5500,
      oldPrice: null,
      img: "/assets/security/dome-cam.jpg",
      fr: {
        title: "Caméra Dôme 5MP Full HD Vision Nocturne 30m",
        desc: "Caméra dôme anti-vandale haute définition 5MP, objectif grand angle 2.8mm, micro intégré et infrarouge intelligent 30 mètres."
      },
      ar: {
        title: "كاميرا قبة Dome بدقة 5 ميغابيكسل رؤية ليلية 30م",
        desc: "كاميرا مراقبة داخلية وخارجية عالية الدقة 5MP بزاوية واسعة 2.8 مم وميكروفون مدمج ورؤية ليلية ذكية حتى 30 متر."
      }
    },
    {
      id: "zt-cam-bullet-fc",
      sku: "ZT-BL-5MP-FC",
      cat: "cameras",
      featured: true,
      promo: true,
      price: 7800,
      oldPrice: 9200,
      img: "/assets/security/bullet-cam.jpg",
      fr: {
        title: "Caméra Bullet Extérieure 5MP Full-Color IP67",
        desc: "Vision nocturne en couleur 24h/24 grâce aux LED chaudes intégrées, boîtier métal étanche IP67 résistant à la pluie et la poussière."
      },
      ar: {
        title: "كاميرا خارجية Bullet بدقة 5MP ألوان ليلية IP67",
        desc: "رؤية ليلية بالألوان الكاملة 24/24 بفضل إضاءة LED مدمجة وهيكل معدني مقاوم للأمطار والغبار IP67."
      }
    },
    {
      id: "zt-alarm-smart",
      sku: "ZT-ALM-WPRO",
      cat: "alarme",
      featured: true,
      promo: true,
      price: 29500,
      oldPrice: 34000,
      img: "/assets/security/alarm-kit.jpg",
      fr: {
        title: "Kit Alarme Sans Fil WiFi/GSM + Capteurs PIR & Porte",
        desc: "Centrale intelligente avec alertes instantanées sur smartphone, détecteur de mouvement immunisé animaux, contact magnétique et télécommande."
      },
      ar: {
        title: "طقم إنذار لاسلكي WiFi/GSM + حساس حركة وباب",
        desc: "وحدة تحكم ذكية مع إشعارات فورية على الهاتف، كاشف حركة، حساس فتح الأبواب والنوافذ، وجهاز تحكم عن بعد."
      }
    },
    {
      id: "zt-pointeuse-bio",
      sku: "ZT-BIO-F300",
      cat: "pointeuse",
      featured: true,
      promo: false,
      price: 18500,
      oldPrice: null,
      img: "/assets/security/pointeuse.jpg",
      fr: {
        title: "Pointeuse Biométrique Visage + Empreinte + RFID",
        desc: "Terminal de pointage et contrôle d'accès professionnel (reconnaissance faciale, empreinte, badge RFID) avec export Excel et logiciel inclus."
      },
      ar: {
        title: "جهاز بصمة ووجه وبطاقة RFID للتحكم والحضور",
        desc: "جهاز احترافي لتسجيل الحضور والتحكم في الأبواب بالوجه والبصمة والبطاقة مع استخراج التقارير عبر USB والشبكة."
      }
    },
    {
      id: "zt-cam-wifi360",
      sku: "ZT-WF-360PT",
      cat: "cameras",
      featured: false,
      promo: true,
      price: 6900,
      oldPrice: 8200,
      img: "/assets/security/ptz-cam.jpg",
      fr: {
        title: "Caméra WiFi 360° Motorisée Audio Bidirectionnel",
        desc: "Rotation panoramique 360°, suivi intelligent de mouvement, micro & haut-parleur intégrés, enregistrement carte SD et consultation mobile."
      },
      ar: {
        title: "كاميرا واي فاي ذكية 360 درجة متحركة بالصوت",
        desc: "دوران كامل 360 درجة مع تتبع ذكي للحركة، محادثة صوتية ثنائية الاتجاه، تسجيل على بطاقة ذاكرة ومشاهدة مباشرة من الهاتف."
      }
    },
    {
      id: "zt-kit-4cam",
      sku: "ZT-KIT-4X5MP",
      cat: "kits",
      featured: false,
      promo: true,
      price: 38900,
      oldPrice: 44500,
      img: "/assets/security/bullet-cam.jpg",
      fr: {
        title: "Pack Complet 4 Caméras 5MP + DVR 4CH + HDD 1To + Câbles",
        desc: "Kit complet prêt à installer : 4 caméras extérieures/intérieures, enregistreur 4 canaux accès mobile, disque dur 1To, alimentation et fiches BNC."
      },
      ar: {
        title: "باقة كاملة 4 كاميرات 5MP + DVR + قرص 1 تيرا + كابلات",
        desc: "طقم كامل جاهز للتركيب: 4 كاميرات مراقبة، جهاز تسجيل 4 قنوات للمشاهدة بالهاتف، قرص صلب 1 تيرا، محول طاقة ووصلات."
      }
    },
    {
      id: "zt-kit-8cam",
      sku: "ZT-KIT-8XIP",
      cat: "kits",
      featured: false,
      promo: true,
      price: 76000,
      oldPrice: 86000,
      img: "/assets/security/dome-cam.jpg",
      fr: {
        title: "Pack Pro 8 Caméras IP PoE + NVR 8CH + HDD 2To",
        desc: "Solution complète pour commerces, dépôts et entreprises : 8 caméras IP haute précision, NVR 8 canaux PoE et disque dur 2To spécial surveillance."
      },
      ar: {
        title: "باقة احترافية 8 كاميرات IP PoE + NVR + قرص 2 تيرا",
        desc: "حل متكامل للمحلات والمستودعات والشركات: 8 كاميرات IP عالية الدقة مع مسجل NVR بثماني قنوات وقرص تخزين 2 تيرا."
      }
    },
    {
      id: "zt-nvr-8ch",
      sku: "ZT-NVR-4208",
      cat: "enregistreurs",
      featured: false,
      promo: false,
      price: 11000,
      oldPrice: null,
      img: "/assets/security/nvr-dvr.jpg",
      fr: {
        title: "Enregistreur XVR / HDCVI 8 Canaux Full HD + App Mobile",
        desc: "Compatible caméras HDCVI/AHD/TVI/IP, compression H.265+ économique, sortie HDMI/VGA et visualisation à distance gratuite."
      },
      ar: {
        title: "جهاز تسجيل XVR / HDCVI 8 قنوات عالي الدقة",
        desc: "متوافق مع جميع أنواع الكاميرات مع ضغط فيديو H.265+ ومخرج HDMI ومشاهدة مجانية عن بعد عبر الهاتف."
      }
    },
    {
      id: "zt-nvr-16ch",
      sku: "ZT-NVR-5216",
      cat: "enregistreurs",
      featured: false,
      promo: false,
      price: 21500,
      oldPrice: null,
      img: "/assets/security/nvr-dvr.jpg",
      fr: {
        title: "Enregistreur NVR 16 Canaux 4K Ultra HD 2 Baies SATA",
        desc: "Enregistreur réseau IP 16 canaux supportant jusqu'à 8MP 4K, 2 emplacements disques durs jusqu'à 20To, détection intelligente."
      },
      ar: {
        title: "جهاز تسجيل شبكي NVR 16 قناة بدقة 4K مدخلي أقراص",
        desc: "يدعم حتى 16 كاميرا IP بدقة 4K مع منفذين للأقراص الصلبة حتى 20 تيرا وكشف ذكي للحركة."
      }
    },
    {
      id: "zt-hdd-1tb",
      sku: "ZT-HDD-1TB-SV",
      cat: "stockage",
      featured: false,
      promo: false,
      price: 6500,
      oldPrice: null,
      img: "/assets/security/hdd-purple.jpg",
      fr: {
        title: "Disque Dur Surveillance 1 To 3.5\" — Usage Continu 24/7",
        desc: "Conçu spécialement pour les systèmes de vidéosurveillance fonctionnant 24h/24 et 7j/7 sans perte d'images."
      },
      ar: {
        title: "قرص صلب مخصص للمراقبة 1 تيرابايت عمل متواصل 24/7",
        desc: "مصمم خصيصاً لأجهزة تسجيل كاميرات المراقبة للعمل المتواصل دون انقطاع أو فقدان للتسجيلات."
      }
    },
    {
      id: "zt-hdd-4tb",
      sku: "ZT-HDD-4TB-SV",
      cat: "stockage",
      featured: false,
      promo: true,
      price: 17500,
      oldPrice: 19800,
      img: "/assets/security/hdd-purple.jpg",
      fr: {
        title: "Disque Dur Surveillance 4 To 3.5\" — Haute Endurance",
        desc: "Grande capacité 4To pour conserver jusqu'à 45 jours d'enregistrements haute définition sur installations 8 à 16 caméras."
      },
      ar: {
        title: "قرص صلب مخصص للمراقبة 4 تيرابايت عالي التحمل",
        desc: "سعة كبيرة 4 تيرابايت لحفظ التسجيلات عالية الدقة لفترات طويلة لأنظمة 8 إلى 16 كاميرا."
      }
    }
  ];

  const I18N = {
    fr: {
      lang_btn: "العربية",
      top_badge: "Étude & Installation Pro — Zéralda & 58 Wilayas",
      top_installer: "Espace Installateurs & Gros",
      brand_sub: "ZERALDA info TOOL · Sécurité, Réseaux & Informatique",
      cat_all: "Tout",
      search_ph: "Rechercher caméra, NVR, alarme, vidéophone...",
      search_btn: "Rechercher",
      pro_small: "Tarif Gros",
      pro_strong: "Installateurs",
      cart_total_lbl: "Panier",
      all_categories: "Catalogue par Catégorie",
      nav_home: "Accueil",
      nav_shop: "Boutique",
      nav_promos: "Packs & Promos",
      nav_contact: "Contact & Devis",
      nav_quote_btn: "Devis Installation Gratuit",
      hero1_kicker: "ZERALDA info TOOL · SÉCURITÉ & RÉSEAUX PRO",
      hero1_title: "Protégez vos biens avec nos <span>Caméras HD & IP</span>",
      hero1_desc: "Vente et installation clé en main de systèmes de vidéosurveillance, enregistreurs NVR/HDCVI et vision nocturne couleur avec accès direct sur smartphone.",
      hero_cta_shop: "Explorer le Catalogue",
      hero_cta_quote: "Demander un Devis",
      stat_garantie: "Garantie 12 Mois",
      stat_install: "Pose Pro Zéralda / Alger",
      stat_58: "Livraison 58 Wilayas",
      hero2_kicker: "SOLUTIONS COMPLÈTES MAISON & ENTREPRISE",
      hero2_title: "Alarmes Sans Fil, <span>Vidéophones & Contrôle d'Accès</span>",
      hero2_desc: "Kits complets prêts à poser, pointeuses biométriques et disques durs haute endurance 24/7 avec paiement à la livraison partout en Algérie.",
      hero2_cta: "Voir les Packs Complets",
      hero2_pro: "Tarifs Installateurs",
      hero3_kicker: "RÉSEAUX, FIBRE & SERVICES NUMÉRIQUES",
      hero3_title: "Switchs PoE, Fibre Optique & <span>Abonnements Pro</span>",
      hero3_desc: "Équipements réseaux professionnels, onduleurs UPS, licences Windows/Office et abonnements IA & logiciels avec support dédié.",
      hero3_cta: "Découvrir tous les produits",
      trust1_t: "Livraison 58 Wilayas",
      trust1_s: "Expédition rapide domicile ou Stop Desk",
      trust2_t: "Installation & SAV",
      trust2_s: "Équipe technique dédiée à Zéralda & Alger",
      trust3_t: "Paiement à la réception",
      trust3_s: "Vérifiez votre matériel avant de payer",
      trust4_t: "Garantie & Tarifs Gros",
      trust4_s: "Remises spéciales kits & professionnels",
      discover_our: "Gamme Vidéo",
      discover_our_2: "Gestion & Enregistrement",
      discover_our_3: "Protection Active",
      from_price: "À partir de",
      pcat1_t: "Caméras de surveillance",
      pcat2_t: "Enregistreurs HDCVI / NVR",
      pcat3_t: "Alarmes & Stockage 24/7",
      sec_recommended: "Arrivages Récents & Sélection Pro",
      price_on_request: "Prix sur demande",
      wa_ask_price: "Prix WhatsApp",
      new_badge: "NOUVEAU",
      stock_updated: "Arrivages mis à jour",
      view_all: "Tout voir",
      see_more: "Voir plus",
      coupon_title: "Offre Lancement : -10% sur votre premier Kit Complet",
      coupon_sub: "Cliquez sur le code pour l'appliquer automatiquement dans votre panier (Valable sur tous nos packs caméras & alarmes).",
      sec_cameras: "Caméras & Packs Complets",
      srv_heading: "Comment nous sécurisons votre site en 3 étapes",
      srv1_t: "Étude & Conseil Sur Mesure",
      srv1_p: "Nous choisissons avec vous le nombre de caméras, les angles de vue et la capacité de stockage adaptés à votre commerce, villa ou entreprise.",
      srv2_t: "Installation Pro & Accès Smartphone",
      srv2_p: "Câblage propre, fixation sécurisée et configuration complète de l'application mobile pour surveiller votre local en direct de partout.",
      srv3_t: "Garantie & Suivi Technique Rapide",
      srv3_p: "Support réactif par téléphone/WhatsApp et maintenance sur Zéralda, Sidi Abdellah et Grand Alger avec matériel garanti.",
      sec_systems: "Enregistreurs, Alarmes, Vidéophones & Stockage",
      boutique_title: "Boutique — Tous nos équipements de sécurité",
      sort_featured: "Tri : Recommandés",
      sort_asc: "Prix : Croissant",
      sort_desc: "Prix : Décroissant",
      promos_banner_t: "Packs & Promotions de la Semaine",
      promos_banner_s: "Profitez de nos kits complets prêts à installer + code promo ZERALDA10 (-10% supplémentaires).",
      contact_h1: "Parlons de votre projet de sécurité",
      contact_sub: "Devis d'installation gratuit, commande de matériel ou tarifs revendeurs : notre équipe à Zéralda vous accompagne 6j/7.",
      contact_addr_h: "Adresse & Point de Contact",
      open_maps: "Itinéraire Google Maps →",
      contact_phone_h: "Téléphone & WhatsApp",
      contact_wholesale: "Direct & Tarifs Gros : +213 559 66 69 51",
      contact_email_h: "Email & Horaires",
      contact_hours: "Sam – Jeu : 09h00 – 19h00",
      form_title: "Demander un devis ou envoyer un message",
      form_sub: "Décrivez votre besoin (nombre de caméras, maison, magasin ou dépôt) et nous vous rappelons rapidement.",
      zone_title: "Zone d'intervention & Livraison",
      zone_desc: "Installation sur site à Zéralda, Sidi Abdellah, Staouéli, Mahelma et Grand Alger — Expédition rapide avec paiement à la livraison vers les 58 Wilayas.",
      lbl_name: "Nom *",
      lbl_email: "Email *",
      lbl_phone: "Téléphone *",
      lbl_subject: "Objet *",
      lbl_message: "Détails de votre projet / Message",
      btn_send: "Envoyer ma demande",
      btn_wa_direct: "WhatsApp Direct",
      nl_title: "Recevez nos promotions & nouveaux arrivages",
      nl_sub: "Inscrivez-vous pour recevoir nos <span>offres exclusives</span> sur les kits caméras et alarmes.",
      nl_ph: "Votre adresse Email",
      nl_btn: "S'inscrire",
      ft_about_p: "ZERALDA info TOOL : votre partenaire en équipements de vidéosurveillance, réseaux, fibre optique, onduleurs, alarmes et contrôle d'accès en Algérie.",
      ft_cats_h: "Équipements",
      ft_account_h: "Navigation",
      ft_contact_h: "Nous Joindre",
      ft_loc: "Zéralda, Alger · Systèmes de Protection & Vidéosurveillance",
      wa_fab: "WhatsApp · +213 559 66 69 51",
      cart_title: "Mon Panier & Commande",
      apply_btn: "Appliquer",
      subtotal_lbl: "Sous-total",
      total_lbl: "Total à payer",
      lbl_fullname: "Nom et Prénom *",
      lbl_wilaya: "Wilaya *",
      lbl_commune: "Commune / Adresse",
      lbl_need_install: "Je souhaite aussi un devis d'installation sur site",
      lbl_delivery_mode: "Mode de livraison *",
      del_domicile_t: "Livraison à domicile",
      del_domicile_s: "Livré chez vous sous 24-72h",
      del_desk_t: "Point relais / Stop-Desk",
      del_desk_s: "Retrait au bureau du transporteur",
      del_pickup_t: "Retrait au magasin (Zéralda)",
      del_pickup_s: "Récupération directe sur place",
      free_lbl: "Gratuit",
      lbl_payment_method: "Mode de paiement *",
      pay_cod_t: "Paiement à la livraison",
      pay_cod_s: "Payez en espèces à la réception",
      pay_cib_t: "Carte CIB / Edahabia",
      pay_cib_s: "Paiement par carte interbancaire ou Poste",
      pay_bm_t: "BaridiMob / CCP",
      pay_bm_s: "Virement CCP ou BaridiMob",
      pay_bank_t: "Virement Bancaire (Banques DZ)",
      pay_bank_s: "BNA, BADR, BEA, CPA, BDL, SGA, AGB, Al Salam...",
      lbl_choose_bank: "Choisissez votre banque :",
      pay_store_t: "Paiement au magasin",
      pay_store_s: "Espèces ou carte lors du retrait",
      pay_bm_info: "Effectuez le virement puis indiquez la référence (ou envoyez le reçu sur WhatsApp après confirmation) :",
      pay_ref_ph: "Référence de transaction (optionnel)",
      shipping_lbl: "Livraison",
      btn_confirm_order: "Confirmer la commande",
      inst_title: "Espace Installateurs & Revendeurs",
      inst_sub: "Vous êtes installateur de caméras ou revendeur ? Recevez notre grille tarifaire gros et remises spéciales professionnels.",
      inst_needs: "Produits recherchés / Volume mensuel",
      inst_btn: "Demander le tarif Installateur",
      add_cart: "Ajouter",
      in_stock: "En stock",
      out_of_stock: "Rupture de stock",
      dev_price_ph: "Prix DZD",
      dev_save_price: "Enregistrer le prix",
      dev_mark_out: "Marquer rupture",
      dev_reactivate_stock: "Rupture (Réactiver)",
      empty_cart: "Votre panier est vide. Ajoutez des caméras ou packs depuis la boutique.",
      added_toast: "Produit ajouté au panier !",
      coupon_copied: "Code ZERALDA10 copié et appliqué (-10%) !"
    },
    ar: {
      lang_btn: "Français",
      top_badge: "دراسة وتركيب احترافي — زرالدة و 58 ولاية",
      top_installer: "فضاء المركّبين وتجار الجملة",
      brand_sub: "ZERALDA info TOOL · الحماية، الشبكات والمعلوماتية",
      cat_all: "الكل",
      search_ph: "ابحث عن كاميرا، NVR، إنذار، فيديوفون...",
      search_btn: "بحث",
      pro_small: "أسعار الجملة",
      pro_strong: "للمركّبين",
      cart_total_lbl: "السلة",
      all_categories: "تصفّح حسب التصنيف",
      nav_home: "الرئيسية",
      nav_shop: "المتجر",
      nav_promos: "الباقات والتخفيضات",
      nav_contact: "اتصل بنا وطلب عرض سعر",
      nav_quote_btn: "طلب عرض سعر تركيب مجاني",
      hero1_kicker: "ZERALDA info TOOL · حلول الحماية والشبكات الاحترافية",
      hero1_title: "احمِ ممتلكاتك بأحدث <span>كاميرات المراقبة HD و IP</span>",
      hero1_desc: "بيع وتركيب متكامل لأنظمة كاميرات المراقبة وأجهزة التسجيل NVR/HDCVI بالرؤية الليلية الملونة مع المتابعة المباشرة من هاتفك.",
      hero_cta_shop: "استكشف الكتالوج",
      hero_cta_quote: "اطلب عرض سعر (Devis)",
      stat_garantie: "ضمان 12 شهراً",
      stat_install: "تركيب في زرالدة والعاصمة",
      stat_58: "توصيل 58 ولاية",
      hero2_kicker: "حلول شاملة للمنازل والمحلات والشركات",
      hero2_title: "أنظمة الإنذار اللاسلكية، <span>الفيديوفون والتحكم في الدخول</span>",
      hero2_desc: "باقات كاملة جاهزة للتركيب، أجهزة بصمة وحضور وأقراص تخزين أصلية 24/7 مع الدفع عند الاستلام في كافة ولايات الوطن.",
      hero2_cta: "تصفّح الباقات الكاملة",
      hero2_pro: "أسعار الجملة والمركّبين",
      hero3_kicker: "الشبكات، الألياف البصرية والخدمات الرقمية",
      hero3_title: "سويتشات PoE، الألياف البصرية و<span>الاشتراكات الاحترافية</span>",
      hero3_desc: "معدات شبكات احترافية، أجهزة UPS، تفعيلات ويندوز وأوفيس واشتراكات الذكاء الاصطناعي والبرامج مع دعم مباشر.",
      hero3_cta: "استكشف جميع المنتجات",
      trust1_t: "توصيل 58 ولاية",
      trust1_s: "شحن سريع للمنزل أو لمكتب Stop Desk",
      trust2_t: "التركيب وخدمة ما بعد البيع",
      trust2_s: "فريق تقني مختص في زرالدة والعاصمة",
      trust3_t: "الدفع عند الاستلام",
      trust3_s: "عاين معداتك بأمان قبل الدفع",
      trust4_t: "ضمان وأسعار الجملة",
      trust4_s: "تخفيضات خاصة للباقات والمهنيين",
      discover_our: "تشكيلة الفيديو",
      discover_our_2: "التسجيل والإدارة",
      discover_our_3: "الحماية النشطة",
      from_price: "ابتداءً من",
      pcat1_t: "كاميرات المراقبة",
      pcat2_t: "أجهزة التسجيل HDCVI / NVR",
      pcat3_t: "الإنذار والتخزين 24/7",
      sec_recommended: "أحدث الوصولات واختياراتنا الاحترافية",
      price_on_request: "السعر عند الطلب",
      wa_ask_price: "استفسر بواتساب",
      new_badge: "وصل حديثاً",
      stock_updated: "تحديث المخزون",
      view_all: "عرض الكل",
      see_more: "عرض المزيد",
      coupon_title: "عرض الانطلاق: تخفيض 10% على أول باقة كاملة",
      coupon_sub: "اضغط على الكود لتطبيقه تلقائياً في سلتك (صالح على جميع باقات الكاميرات والإنذار).",
      sec_cameras: "كاميرات المراقبة والباقات الكاملة",
      srv_heading: "كيف نؤمّن موقعك في 3 خطوات بسيطة",
      srv1_t: "دراسة واستشارة مجانية",
      srv1_p: "نختار معك عدد الكاميرات المناسب وزوايا الرؤية وسعة التخزين الملائمة لمحلك، منزلك أو مستودعك.",
      srv2_t: "تركيب احترافي وربط بالهاتف",
      srv2_p: "تمديد نظيف للكابلات وتثبيت آمن مع ضبط تطبيق الهاتف لمراقبة موقعك بالصوت والصورة من أي مكان.",
      srv3_t: "ضمان ومتابعة تقنية سريعة",
      srv3_p: "دعم تقني عبر الهاتف وواتساب وصيانة سريعة في زرالدة وسيدي عبد الله والجزائر العاصمة.",
      sec_systems: "أجهزة التسجيل، الإنذار، الفيديوفون والتخزين",
      boutique_title: "المتجر — جميع معدات الحماية والمراقبة",
      sort_featured: "الترتيب: الموصى به",
      sort_asc: "السعر: من الأقل للأعلى",
      sort_desc: "السعر: من الأعلى للأقل",
      promos_banner_t: "باقات وتخفيضات الأسبوع",
      promos_banner_s: "استفد من باقات المراقبة الجاهزة للتركيب + كود التخفيض ZERALDA10 (خصم إضافي 10%).",
      contact_h1: "تحدّث معنا حول مشروع الحماية الخاص بك",
      contact_sub: "عرض سعر مجاني للتركيب، طلب معدات أو أسعار الجملة للمركّبين: فريقنا في زرالدة يرافقك 6 أيام في الأسبوع.",
      contact_addr_h: "العنوان ونقطة التواصل",
      open_maps: "الاتجاهات على خرائط Google ←",
      contact_phone_h: "الهاتف وواتساب",
      contact_wholesale: "مباشر وأسعار الجملة: +213 559 66 69 51",
      contact_email_h: "البريد وساعات العمل",
      contact_hours: "السبت – الخميس: 09:00 – 19:00",
      form_title: "اطلب عرض سعر أو أرسل رسالة",
      form_sub: "اشرح لنا احتياجك (عدد الكاميرات، منزل، محل أو مستودع) وسنتصل بك في أسرع وقت.",
      zone_title: "نطاق التركيب والتوصيل",
      zone_desc: "تركيب في الموقع في زرالدة، سيدي عبد الله، سطاوالي، محالمة والجزائر العاصمة — وشحن سريع مع الدفع عند الاستلام لـ 58 ولاية.",
      lbl_name: "الاسم الكامل *",
      lbl_email: "البريد الإلكتروني *",
      lbl_phone: "رقم الهاتف *",
      lbl_subject: "الموضوع *",
      lbl_message: "تفاصيل مشروعك / الرسالة",
      btn_send: "إرسال الطلب",
      btn_wa_direct: "واتساب مباشر",
      nl_title: "اشترك لتصلك عروضنا والوصول الجديد",
      nl_sub: "سجّل بريدك لتتوصل بأحدث <span>التخفيضات الحصرية</span> على باقات الكاميرات والإنذار.",
      nl_ph: "أدخل بريدك الإلكتروني",
      nl_btn: "اشتراك",
      ft_about_p: "ZERALDA info TOOL: شريككم في بيع وتركيب كاميرات المراقبة، معدات الشبكات والألياف البصرية، أنظمة الإنذار، الفيديوفون والتحكم في الدخول في الجزائر.",
      ft_cats_h: "المعدات",
      ft_account_h: "روابط سريعة",
      ft_contact_h: "تواصل معنا",
      ft_loc: "زرالدة، الجزائر · أنظمة الحماية والمراقبة",
      wa_fab: "واتساب · +213 559 66 69 51",
      cart_title: "سلة المشتريات والطلب",
      apply_btn: "تطبيق",
      subtotal_lbl: "المجموع الفرعي",
      total_lbl: "المجموع للدفع",
      lbl_fullname: "الاسم واللقب *",
      lbl_wilaya: "الولاية *",
      lbl_commune: "البلدية / العنوان",
      lbl_need_install: "أرغب أيضاً في عرض سعر للتركيب في الموقع",
      lbl_delivery_mode: "طريقة التوصيل *",
      del_domicile_t: "التوصيل للمنزل",
      del_domicile_s: "يصلك لباب المنزل خلال 24-72 ساعة",
      del_desk_t: "نقطة استلام (Stop-Desk)",
      del_desk_s: "الاستلام من مكتب شركة التوصيل",
      del_pickup_t: "الاستلام من المحل (زرالدة)",
      del_pickup_s: "استلام مباشر من مقرنا",
      free_lbl: "مجاني",
      lbl_payment_method: "طريقة الدفع *",
      pay_cod_t: "الدفع عند الاستلام",
      pay_cod_s: "ادفع نقداً عند استلام طلبيتك",
      pay_cib_t: "بطاقة CIB / الذهبية",
      pay_cib_s: "الدفع بالبطاقة البنكية CIB أو الذهبية",
      pay_bm_t: "BaridiMob / بريدي موب أو CCP",
      pay_bm_s: "تحويل بريدي أو عبر تطبيق BaridiMob",
      pay_bank_t: "تحويل بنكي (البنوك الجزائرية)",
      pay_bank_s: "BNA, BADR, BEA, CPA, BDL, SGA, AGB, السلام...",
      lbl_choose_bank: "اختر البنك:",
      pay_store_t: "الدفع في المحل",
      pay_store_s: "نقداً أو بالبطاقة عند الاستلام",
      pay_bm_info: "قم بالتحويل ثم أدخل رقم المرجع (أو أرسل الوصل عبر واتساب بعد تأكيد الطلب):",
      pay_ref_ph: "مرجع العملية (اختياري)",
      shipping_lbl: "التوصيل",
      btn_confirm_order: "تأكيد الطلب",
      inst_title: "فضاء المركّبين وتجار الجملة",
      inst_sub: "هل أنت مركّب كاميرات مراقبة أو تاجر؟ احصل على قائمة أسعار الجملة وتخفيضات المهنيين.",
      inst_needs: "المنتجات المطلوبة / الكمية الشهرية",
      inst_btn: "طلب قائمة أسعار الجملة",
      add_cart: "أضف للسلة",
      in_stock: "متوفر",
      out_of_stock: "نفد المخزون",
      dev_price_ph: "السعر دج",
      dev_save_price: "حفظ السعر",
      dev_mark_out: "تعيين: نفد المخزون",
      dev_reactivate_stock: "نفد المخزون (إعادة تفعيل)",
      empty_cart: "سلة المشتريات فارغة حالياً. أضف منتجات من المتجر للطلب.",
      added_toast: "تمت إضافة المنتج إلى السلة!",
      coupon_copied: "تم نسخ وتطبيق كود التخفيض ZERALDA10 (-10%)!"
    }
  };

  let state = {
    lang: "fr",
    view: "home",
    selectedCat: "all",
    searchQuery: "",
    boutiquePage: 1,
    heroIdx: 0,
    couponApplied: false,
    deliveryType: "domicile",
    paymentMethod: "cod",
    shippingConfig: null,
    lastOrderSuccess: null,
    isDevMode: false,
    cart: []
  };

  try {
    const saved = JSON.parse(localStorage.getItem("zmt_sec_state_v1") || "{}");
    if (Array.isArray(saved.cart)) state.cart = saved.cart;
    if (saved.lang === "ar" || saved.lang === "fr") state.lang = saved.lang;
    if (saved.couponApplied) state.couponApplied = true;
  } catch (e) {}

  function persistState() {
    try {
      localStorage.setItem("zmt_sec_state_v1", JSON.stringify({
        cart: state.cart,
        lang: state.lang,
        couponApplied: state.couponApplied
      }));
    } catch (e) {}
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.fr[key] || key;
  }

  function formatDZD(num) {
    return Number(num || 0).toLocaleString("fr-FR") + (state.lang === "ar" ? " دج" : " DZD");
  }

  function getCatName(catId) {
    const found = CATEGORIES.find(c => c.id === catId);
    if (!found) return catId;
    return state.lang === "ar" ? found.ar : found.fr;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(u, fallback = "/assets/security/switch-poe.jpg") {
    const s = String(u || "").trim();
    if (!s) return fallback;
    if (s.startsWith("/") || /^https?:\/\//i.test(s)) return s;
    return fallback;
  }

  function showToast(msg) {
    const el = document.getElementById("toastMsg");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function applyLanguage() {
    const isAr = state.lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "fr";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    const lbl = document.getElementById("langToggleLabel");
    if (lbl) lbl.textContent = t("lang_btn");

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      const val = t(k);
      if (val.includes("<span>")) el.innerHTML = val;
      else el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    populateCategoriesUI();
    renderAllProductGrids();
    renderCart();
    if (typeof updateSyncBadge === "function") updateSyncBadge();
  }

  function populateCategoriesUI() {
    const sel = document.getElementById("headerCatSelect");
    const dd = document.getElementById("allCatsDropdown");
    const fl = document.getElementById("footerCatsList");
    const chips = document.getElementById("boutiqueFilterChips");

    if (sel) {
      sel.innerHTML = `<option value="all">${t("cat_all")}</option>` +
        CATEGORIES.map(c => `<option value="${c.id}" ${state.selectedCat === c.id ? "selected" : ""}>${state.lang === "ar" ? c.ar : c.fr}</option>`).join("");
    }
    if (dd) {
      dd.innerHTML = CATEGORIES.map(c => `
        <div class="cat-drop-item" onclick="openCategory('${c.id}')">
          <span><i class="fa-solid ${c.icon}"></i> ${state.lang === "ar" ? c.ar : c.fr}</span>
          <i class="fa-solid fa-chevron-${state.lang === "ar" ? "left" : "right"}" style="font-size:11px;"></i>
        </div>
      `).join("");
    }
    if (fl) {
      fl.innerHTML = CATEGORIES.map(c => `<li><a onclick="openCategory('${c.id}')">${state.lang === "ar" ? c.ar : c.fr}</a></li>`).join("");
    }
    if (chips) {
      chips.innerHTML = `<button type="button" class="filter-chip ${state.selectedCat === "all" ? "active" : ""}" onclick="setBoutiqueCategory('all')">${t("cat_all")}</button>` +
        CATEGORIES.map(c => `<button type="button" class="filter-chip ${state.selectedCat === c.id ? "active" : ""}" onclick="setBoutiqueCategory('${c.id}')">${state.lang === "ar" ? c.ar : c.fr}</button>`).join("");
    }
  }

  function productCardHTML(p, showStar) {
    const info = p[state.lang] || p.fr;
    const hasPrice = Number(p.price || 0) > 0;
    const safeId = esc(p.id);
    const safeTitle = esc(info.title);
    const safeSku = esc(p.sku);
    const safeBrandTag = p.brand ? `${esc(p.brand)} · ` : "";
    const safeImg = esc(safeUrl(p.img));
    const safeFallbackImg = esc(safeUrl(p.fallbackImg));
    const waAskMsg = state.lang === "ar"
      ? `سلام ZERALDA info TOOL، أرغب في معرفة سعر وتوفر هذا المنتج: ${info.title} (${p.sku})`
      : `Bonjour ZERALDA info TOOL, quel est le prix et la disponibilité pour : ${info.title} (${p.sku}) ?`;
    const isOut = Boolean(p.outOfStock);
    return `
      <article class="product-card${isOut ? " out-of-stock" : ""}">
        ${p.promo ? `<span class="promo-tag">PROMO</span>` : (p.isNew ? `<span class="new-tag">${t("new_badge")}</span>` : "")}
        <span class="stock-pill${isOut ? " out" : ""}">${isOut ? t("out_of_stock") : t("in_stock")}</span>
        <div class="product-thumb" onclick="openQuickView('${safeId}')">
          <img src="${safeImg}" alt="${safeTitle}" loading="lazy" onerror="this.onerror=null;this.src='${safeFallbackImg}';">
        </div>
        <div class="product-cat-lbl">${safeBrandTag}${esc(getCatName(p.cat))} · ${safeSku}</div>
        <h3 class="product-title" onclick="openQuickView('${safeId}')">${safeTitle}</h3>
        <div class="product-price-row">
          ${state.isDevMode
            ? `<div class="dev-inline-price-box" onclick="event.stopPropagation()">
                 <input type="number" min="0" step="100" id="inlinePrice_${safeId}" value="${Number(p.price) || ""}" placeholder="${t("dev_price_ph")}" onkeydown="if(event.key==='Enter'){event.preventDefault();saveInlineProductPrice('${safeId}');}">
                 <button type="button" onclick="saveInlineProductPrice('${safeId}')" title="${t("dev_save_price")}"><i class="fa-solid fa-check"></i></button>
               </div>`
            : (hasPrice
                ? `<span class="product-price">${formatDZD(p.price)}</span>${p.oldPrice ? `<span class="product-old-price">${formatDZD(p.oldPrice)}</span>` : ""}`
                : `<span class="product-price" style="color:var(--color-accent-hover);font-size:14px;">${t("price_on_request")}</span>`)
          }
        </div>
        <div class="product-actions">
          ${state.isDevMode
            ? `<button type="button" class="btn-stock-toggle${isOut ? " out" : ""}" style="flex:1;" onclick="toggleProductOutOfStock('${safeId}')">
                 <i class="fa-solid ${isOut ? "fa-ban" : "fa-box-check"}"></i>
                 <span>${isOut ? t("dev_reactivate_stock") : t("dev_mark_out")}</span>
               </button>`
            : (isOut
                ? `<button type="button" class="btn-add-cart disabled" disabled><i class="fa-solid fa-ban"></i><span>${t("out_of_stock")}</span></button>`
                : (hasPrice
                    ? `<button type="button" class="btn-add-cart" onclick="addToCart('${safeId}')"><i class="fa-solid fa-cart-plus"></i><span>${t("add_cart")}</span></button>`
                    : `<a class="btn-wa-price" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waAskMsg)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp" style="font-size:15px;"></i><span>${t("wa_ask_price")}</span></a>`))
          }
          <button type="button" class="btn-quick-view" onclick="openQuickView('${safeId}')" title="Détails">
            <i class="fa-regular fa-eye"></i>
          </button>
        </div>
      </article>
    `;
  }

  function pickRandomDiverseProducts(count) {
    const pool = PRODUCTS.filter(p => !p.outOfStock);
    if (!pool.length) return [];
    const byCat = new Map();
    for (const p of pool) {
      const c = p.cat || "other";
      if (!byCat.has(c)) byCat.set(c, []);
      byCat.get(c).push(p);
    }
    const cats = [...byCat.keys()];
    for (let i = cats.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cats[i], cats[j]] = [cats[j], cats[i]];
    }
    const picked = [];
    const usedIds = new Set();
    let round = 0;
    while (picked.length < count && round < 5) {
      for (const c of cats) {
        if (picked.length >= count) break;
        const arr = byCat.get(c);
        if (!arr || !arr.length) continue;
        const item = arr[Math.floor(Math.random() * arr.length)];
        if (item && !usedIds.has(item.id)) {
          usedIds.add(item.id);
          picked.push(item);
        }
      }
      round++;
    }
    return picked;
  }

  function renderAllProductGrids() {
    const recEl = document.getElementById("homeRecommendedGrid");
    if (recEl) {
      const recItems = pickRandomDiverseProducts(5);
      recEl.innerHTML = recItems.map(p => productCardHTML(p, true)).join("");
    }
    const camEl = document.getElementById("homeCamerasGrid");
    if (camEl) {
      const cams = PRODUCTS.filter(p => p.cat === "cameras" || p.cat === "kits").slice(0, 4);
      camEl.innerHTML = cams.map(p => productCardHTML(p, false)).join("");
    }
    const sysEl = document.getElementById("homeSystemsGrid");
    if (sysEl) {
      const sys = PRODUCTS.filter(p => ["enregistreurs", "alarme", "videophone", "stockage", "pointeuse", "reseau", "fibre", "onduleurs"].includes(p.cat)).slice(0, 8);
      sysEl.innerHTML = sys.map(p => productCardHTML(p, false)).join("");
    }
    const promoEl = document.getElementById("promotionsGrid");
    if (promoEl) {
      promoEl.innerHTML = PRODUCTS.filter(p => p.promo).map(p => productCardHTML(p, true)).join("");
    }
    renderBoutique();
  }

  const PAGE_SIZE = 24;

  window.setBoutiquePage = function (pg) {
    state.boutiquePage = Math.max(1, parseInt(pg, 10) || 1);
    renderBoutique();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.renderBoutique = function () {
    const grid = document.getElementById("boutiqueProductsGrid");
    const pagEl = document.getElementById("boutiquePagination");
    const countEl = document.getElementById("boutiqueCount");
    const sortSel = document.getElementById("boutiqueSortSelect");
    if (!grid) return;

    const _normSearch = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const q = _normSearch(state.searchQuery).trim();
    let list = PRODUCTS.filter(p => {
      const catOk = state.selectedCat === "all" || p.cat === state.selectedCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = _normSearch(`${p.sku} ${p.brand || ""} ${p.subCat || ""} ${p.fr.title} ${p.fr.desc} ${p.ar.title} ${p.ar.desc} ${getCatName(p.cat)}`);
      return hay.includes(q);
    });

    const sortVal = sortSel ? sortSel.value : "featured";
    if (sortVal === "price_asc") {
      list.sort((a, b) => (a.price > 0 ? a.price : 9e9) - (b.price > 0 ? b.price : 9e9));
    } else if (sortVal === "price_desc") {
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (state.boutiquePage > totalPages) state.boutiquePage = totalPages;
    const start = (state.boutiquePage - 1) * PAGE_SIZE;
    const pageSlice = list.slice(start, start + PAGE_SIZE);

    if (countEl) {
      countEl.textContent = state.lang === "ar"
        ? `${list.length} منتج (صفحة ${state.boutiquePage} من ${totalPages})`
        : `${list.length} produit(s) (Page ${state.boutiquePage} / ${totalPages})`;
    }
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:42px;color:var(--color-text-light);">
        ${state.lang === "ar" ? "لا توجد منتجات مطابقة لبحثك حالياً." : "Aucun produit ne correspond à votre recherche."}
      </div>`;
      if (pagEl) pagEl.innerHTML = "";
      return;
    }
    grid.innerHTML = pageSlice.map(p => productCardHTML(p, p.featured)).join("");

    if (pagEl) {
      if (totalPages <= 1) {
        pagEl.innerHTML = "";
      } else {
        let btns = [];
        const prevDis = state.boutiquePage <= 1 ? "disabled style='opacity:0.4;'" : "";
        const nextDis = state.boutiquePage >= totalPages ? "disabled style='opacity:0.4;'" : "";
        btns.push(`<button type="button" class="filter-chip" ${prevDis} onclick="setBoutiquePage(${state.boutiquePage - 1})">${state.lang === "ar" ? "السابق" : "Précédent"}</button>`);
        const winStart = Math.max(1, state.boutiquePage - 2);
        const winEnd = Math.min(totalPages, state.boutiquePage + 2);
        if (winStart > 1) btns.push(`<button type="button" class="filter-chip" onclick="setBoutiquePage(1)">1</button><span style="color:var(--color-text-light);">...</span>`);
        for (let i = winStart; i <= winEnd; i++) {
          btns.push(`<button type="button" class="filter-chip ${i === state.boutiquePage ? "active" : ""}" onclick="setBoutiquePage(${i})">${i}</button>`);
        }
        if (winEnd < totalPages) btns.push(`<span style="color:var(--color-text-light);">...</span><button type="button" class="filter-chip" onclick="setBoutiquePage(${totalPages})">${totalPages}</button>`);
        btns.push(`<button type="button" class="filter-chip" ${nextDis} onclick="setBoutiquePage(${state.boutiquePage + 1})">${state.lang === "ar" ? "التالي" : "Suivant"}</button>`);
        pagEl.innerHTML = btns.join("");
      }
    }
  };

  window.navigateView = function (viewName, skipHistory) {
    const allowed = ["home", "boutique", "promotions", "contact"];
    const target = allowed.includes(viewName) ? viewName : "home";
    state.view = target;

    allowed.forEach(v => {
      const sec = document.getElementById("view-" + v);
      if (sec) sec.classList.toggle("active", v === target);
      const nav = document.getElementById("nav-" + v);
      if (nav) nav.classList.toggle("active", v === target);
      const mb = document.getElementById("mb-" + v);
      if (mb) mb.classList.toggle("active", v === target);
    });

    const dd = document.getElementById("allCatsWrap");
    if (dd) dd.classList.remove("open");
    const mnav = document.getElementById("mainHeaderNav");
    if (mnav) mnav.classList.remove("mobile-open");

    if (!skipHistory && window.history && window.history.pushState) {
      const baseHome = window.location.pathname.toLowerCase().startsWith("/offer") ? "/offer" : "/";
      const newUrl = target === "contact" ? "/contact" : (target === "home" ? baseHome : `${baseHome}#${target}`);
      if (window.location.pathname + window.location.hash !== newUrl) {
        try { window.history.pushState({ view: target }, "", newUrl); } catch (e) {}
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.openCategory = function (catId) {
    state.selectedCat = catId || "all";
    state.searchQuery = "";
    state.boutiquePage = 1;
    const inp = document.getElementById("headerSearchInput");
    if (inp) inp.value = "";
    populateCategoriesUI();
    renderBoutique();
    navigateView("boutique");
  };

  window.setBoutiqueCategory = function (catId) {
    state.selectedCat = catId;
    state.boutiquePage = 1;
    populateCategoriesUI();
    renderBoutique();
  };

  window.handleHeaderSearch = function (ev) {
    ev.preventDefault();
    const sel = document.getElementById("headerCatSelect");
    const inp = document.getElementById("headerSearchInput");
    state.selectedCat = sel ? sel.value : "all";
    state.searchQuery = inp ? inp.value : "";
    state.boutiquePage = 1;
    populateCategoriesUI();
    renderBoutique();
    navigateView("boutique");
  };

  window.toggleLanguage = function () {
    state.lang = state.lang === "fr" ? "ar" : "fr";
    persistState();
    applyLanguage();
  };

  window.toggleCatsDropdown = function () {
    const wrap = document.getElementById("allCatsWrap");
    if (wrap) wrap.classList.toggle("open");
  };

  window.toggleMobileNav = function () {
    const nav = document.getElementById("mainHeaderNav");
    if (nav) nav.classList.toggle("mobile-open");
  };

  window.goHeroSlide = function (idx) {
    const slides = document.querySelectorAll(".hero-slide");
    const total = slides.length || 3;
    state.heroIdx = ((idx % total) + total) % total;
    slides.forEach((s, i) => s.classList.toggle("active", i === state.heroIdx));
    document.querySelectorAll(".hero-dot").forEach((d, i) => d.classList.toggle("active", i === state.heroIdx));
  };

  /* ================= CART & CHECKOUT ================= */
  const ZONE_2_CODES = new Set(["09", "35", "42"]);
  const ZONE_4_CODES = new Set(["03", "07", "17", "30", "32", "39", "45", "47", "51", "55", "57"]);
  const ZONE_5_CODES = new Set(["01", "08", "11", "33", "37", "49", "50", "52", "53", "54", "56", "58"]);

  function extractWilayaCode(wilayaStr) {
    const m = String(wilayaStr || "").match(/^\s*(\d{1,2})\b/);
    if (!m) return "16";
    const num = Math.max(1, Math.min(58, parseInt(m[1], 10)));
    return String(num).padStart(2, "0");
  }

  function getWilayaShippingFees(wilayaStr) {
    const code = extractWilayaCode(wilayaStr);
    const custom = state.shippingConfig && state.shippingConfig.rates && state.shippingConfig.rates[code];
    if (custom) {
      return {
        domicile: Number(custom.domicile) || 0,
        stop_desk: Number(custom.stop_desk) || 0,
        pickup: 0
      };
    }
    if (code === "16") return { domicile: 300, stop_desk: 200, pickup: 0 };
    if (ZONE_2_CODES.has(code)) return { domicile: 500, stop_desk: 350, pickup: 0 };
    if (ZONE_4_CODES.has(code)) return { domicile: 950, stop_desk: 600, pickup: 0 };
    if (ZONE_5_CODES.has(code)) return { domicile: 1400, stop_desk: 900, pickup: 0 };
    return { domicile: 700, stop_desk: 450, pickup: 0 };
  }

  function getSelectedWilaya() {
    const sel = document.getElementById("ordWilaya");
    return (sel && sel.value) || "16 - Alger";
  }

  function computeShippingFee(afterDiscount) {
    if (state.deliveryType === "pickup") return 0;
    const freeTh = (state.shippingConfig && Number(state.shippingConfig.freeThreshold)) || 0;
    if (freeTh > 0 && afterDiscount >= freeTh) return 0;
    const fees = getWilayaShippingFees(getSelectedWilaya());
    return state.deliveryType === "stop_desk" ? fees.stop_desk : fees.domicile;
  }

  async function loadShippingRates() {
    try {
      const resp = await fetch("/api/public/shipping-rates");
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.success && data.rates) {
        state.shippingConfig = data;
        renderCart();
      }
    } catch (e) {}
  }

  const UTM_STORAGE_KEY = "zmt_utm_attr_v1";
  function getActiveUtm() {
    try {
      const raw = localStorage.getItem(UTM_STORAGE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || !obj.campaign) return null;
      // 7-day click attribution window (matching Meta Pixel standard)
      if (Date.now() - Number(obj.ts || 0) > 7 * 24 * 3600 * 1000) return null;
      return obj;
    } catch (_) {
      return null;
    }
  }

  function sendUtmBeacon(eventType, value) {
    try {
      const u = getActiveUtm();
      if (!u || !u.campaign) return;
      const body = JSON.stringify({
        source: u.source || "fb_group",
        campaign: u.campaign,
        content: u.content || "",
        event: eventType,
        value: Number(value || 0)
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon("/api/public/track-utm", new Blob([body], { type: "application/json" }));
      } else {
        fetch("/api/public/track-utm", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
      }
    } catch (_) {}
  }

  (function captureUtmFromUrl() {
    try {
      const sp = new URLSearchParams(window.location.search || "");
      const camp = (sp.get("utm_campaign") || sp.get("grp") || "").trim().slice(0, 96);
      const src = (sp.get("utm_source") || sp.get("src") || "fb_group").trim().slice(0, 48);
      const cnt = (sp.get("utm_content") || sp.get("ad") || "").trim().slice(0, 64);
      if (camp) {
        localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify({ source: src, campaign: camp, content: cnt, ts: Date.now() }));
        if (!sessionStorage.getItem("zmt_utm_visited_" + camp)) {
          sessionStorage.setItem("zmt_utm_visited_" + camp, "1");
          sendUtmBeacon("visit", 0);
        }
      }
    } catch (_) {}
  })();

  function trackFbEvent(eventName, params) {
    try {
      if (typeof window.fbq === "function") {
        window.fbq("track", eventName, params || {});
      }
      const evMap = { ViewContent: "view", AddToCart: "cart", Contact: "whatsapp" };
      if (evMap[eventName]) {
        sendUtmBeacon(evMap[eventName], params && params.value ? params.value : 0);
      }
    } catch (_) {}
  }

  document.addEventListener("click", function (ev) {
    const waLink = ev.target && ev.target.closest ? ev.target.closest('a[href*="wa.me"]') : null;
    if (waLink) {
      trackFbEvent("Contact", { content_name: "WhatsApp Inquiry" });
    }
  });

  window.addToCart = function (prodId) {
    state.lastOrderSuccess = null;
    const existing = state.cart.find(item => item.id === prodId);
    if (existing) existing.qty += 1;
    else state.cart.push({ id: prodId, qty: 1 });
    const p = PRODUCTS.find(x => x.id === prodId);
    if (p) {
      trackFbEvent("AddToCart", {
        content_ids: [p.sku || p.id],
        content_name: (p.fr && p.fr.title) || p.id,
        content_type: "product",
        value: Number(p.price || 0),
        currency: "DZD"
      });
    }
    persistState();
    renderCart();
    showToast(t("added_toast"));
  };

  window.updateCartQty = function (prodId, delta) {
    state.lastOrderSuccess = null;
    const item = state.cart.find(i => i.id === prodId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter(i => i.id !== prodId);
    persistState();
    renderCart();
  };

  function getCartTotals() {
    let count = 0;
    let subtotal = 0;
    state.cart.forEach(item => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (p) {
        count += item.qty;
        subtotal += p.price * item.qty;
      }
    });
    const discount = state.couponApplied ? Math.round(subtotal * 0.10) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shippingFee = count > 0 ? computeShippingFee(afterDiscount) : 0;
    return { count, subtotal, discount, shippingFee, total: afterDiscount + shippingFee };
  }

  function syncCheckoutChoiceUI() {
    const fees = getWilayaShippingFees(getSelectedWilaya());
    const freeTh = (state.shippingConfig && Number(state.shippingConfig.freeThreshold)) || 0;
    const totals = getCartTotals();
    const afterDisc = Math.max(0, totals.subtotal - totals.discount);
    const isFreeTh = freeTh > 0 && afterDisc >= freeTh;

    const domBadge = document.getElementById("feeDomicileBadge");
    const deskBadge = document.getElementById("feeStopDeskBadge");
    if (domBadge) {
      domBadge.textContent = isFreeTh ? t("free_lbl") : formatDZD(fees.domicile);
      domBadge.classList.toggle("free", isFreeTh);
    }
    if (deskBadge) {
      deskBadge.textContent = isFreeTh ? t("free_lbl") : formatDZD(fees.stop_desk);
      deskBadge.classList.toggle("free", isFreeTh);
    }

    document.querySelectorAll("#deliveryModeGrid .checkout-choice-card").forEach(card => {
      const val = card.getAttribute("data-delivery");
      card.classList.toggle("selected", val === state.deliveryType);
      const radio = card.querySelector("input[type='radio']");
      if (radio) radio.checked = (val === state.deliveryType);
    });

    const storeCashCard = document.getElementById("payStoreCashCard");
    if (storeCashCard) {
      storeCashCard.style.display = state.deliveryType === "pickup" ? "flex" : "none";
      if (state.deliveryType !== "pickup" && state.paymentMethod === "store_cash") {
        state.paymentMethod = "cod";
      }
    }

    document.querySelectorAll("#paymentMethodGrid .checkout-choice-card").forEach(card => {
      const val = card.getAttribute("data-payment");
      card.classList.toggle("selected", val === state.paymentMethod);
      const radio = card.querySelector("input[type='radio']");
      if (radio) radio.checked = (val === state.paymentMethod);
    });

    const infoBox = document.getElementById("paymentInstructionsBox");
    const bankWrap = document.getElementById("paymentBankSelectWrap");
    const accDetails = document.getElementById("paymentAccountDetails");
    const needsInfo = (state.paymentMethod === "baridimob" || state.paymentMethod === "bank_transfer" || state.paymentMethod === "cib_edahabia");
    if (infoBox) {
      infoBox.style.display = needsInfo ? "block" : "none";
    }
    if (bankWrap) {
      bankWrap.style.display = state.paymentMethod === "bank_transfer" ? "block" : "none";
    }
    if (accDetails && needsInfo) {
      const pInfo = (state.shippingConfig && state.shippingConfig.paymentInfo) || {};
      const lines = [];
      if (state.paymentMethod === "baridimob") {
        if (pInfo.baridimobRip) lines.push(`<strong>RIP BaridiMob:</strong> ${esc(pInfo.baridimobRip)}`);
        if (pInfo.ccp) lines.push(`<strong>CCP:</strong> ${esc(pInfo.ccp)}`);
        if (!lines.length) {
          lines.push(state.lang === "ar"
            ? "سيتم تزويدكم برقم RIP / CCP فور تأكيد الطلب عبر الهاتف أو واتساب."
            : "Le numéro RIP / CCP vous sera communiqué dès la confirmation par téléphone ou WhatsApp.");
        }
      } else if (state.paymentMethod === "bank_transfer") {
        if (pInfo.bankRib) lines.push(`<strong>RIB:</strong> ${esc(pInfo.bankRib)}`);
        else {
          lines.push(state.lang === "ar"
            ? "سيتم إرسال رقم الحساب البنكي (RIB) للبنك المختار فور تأكيد الطلب."
            : "Le RIB du compte bancaire vous sera envoyé dès la confirmation de la commande.");
        }
      } else if (state.paymentMethod === "cib_edahabia") {
        lines.push(state.lang === "ar"
          ? "سيتم إرسال رابط الدفع الآمن CIB / الذهبية فور تأكيد الطلب."
          : "Le lien de paiement sécurisé CIB / Edahabia vous sera envoyé dès confirmation.");
      }
      accDetails.innerHTML = lines.join("<br>");
    }
  }

  window.onCheckoutWilayaChange = function () {
    renderCart();
  };

  window.onDeliveryTypeChange = function (type) {
    state.deliveryType = (type === "stop_desk" || type === "pickup") ? type : "domicile";
    if (state.deliveryType === "pickup" && state.paymentMethod === "cod") {
      state.paymentMethod = "store_cash";
    }
    renderCart();
  };

  window.onPaymentMethodChange = function (method) {
    const allowed = new Set(["cod", "cib_edahabia", "baridimob", "ccp", "bank_transfer", "store_cash"]);
    state.paymentMethod = allowed.has(method) ? method : "cod";
    syncCheckoutChoiceUI();
  };

  window.resetOrderSuccess = function () {
    state.lastOrderSuccess = null;
    renderCart();
    closeAllOverlays();
  };

  function renderOrderSuccessCard(summary) {
    const box = document.getElementById("cartOrderSuccess");
    if (!box || !summary) return;
    const isAr = state.lang === "ar";
    const delLabels = {
      domicile: isAr ? "التوصيل للمنزل" : "Livraison à domicile",
      stop_desk: isAr ? "نقطة استلام Stop-Desk" : "Point relais / Stop-Desk",
      pickup: isAr ? "استلام من المحل (زرالدة)" : "Retrait magasin (Zéralda)"
    };
    const payLabels = {
      cod: isAr ? "الدفع عند الاستلام" : "Paiement à la livraison",
      cib_edahabia: isAr ? "بطاقة CIB / الذهبية" : "Carte CIB / Edahabia",
      baridimob: "BaridiMob / CCP",
      ccp: "CCP",
      bank_transfer: (isAr ? "تحويل بنكي" : "Virement Bancaire") + (summary.bankName ? " — " + summary.bankName : ""),
      store_cash: isAr ? "الدفع في المحل" : "Paiement au magasin"
    };
    const waText = `Bonjour ZERALDA info TOOL, nouvelle commande ${summary.orderId || ""} :\nNom: ${summary.name}\nTél: ${summary.phone}\nWilaya: ${summary.wilaya} ${summary.commune || ""}\nLivraison: ${delLabels[summary.deliveryType] || summary.deliveryType}\nPaiement: ${payLabels[summary.paymentMethod] || summary.paymentMethod}${summary.paymentRef ? " (Réf: " + summary.paymentRef + ")" : ""}\nArticles: ${(summary.items || []).map(x => x.title + " x" + x.qty).join(" | ")}\nLivraison: ${formatDZD(summary.shippingFee)}\nTotal: ${formatDZD(summary.total)}`;
    box.innerHTML = `
      <div class="order-success-card">
        <div class="order-success-icon"><i class="fa-solid fa-circle-check"></i></div>
        <h4 style="margin:0 0 6px;font-size:17px;color:var(--color-primary);">
          ${isAr ? "تم تسجيل طلبك بنجاح!" : "Commande confirmée avec succès !"}
        </h4>
        <p style="margin:0;font-size:13px;color:var(--color-text-light);">
          ${isAr ? "رقم الطلب:" : "N° de commande :"} <strong style="color:var(--color-accent-hover);">${esc(summary.orderId || "")}</strong>
        </p>
        <div class="order-receipt-rows">
          <div class="order-receipt-row"><span>${isAr ? "العميل" : "Client"}</span><strong>${esc(summary.name)}</strong></div>
          <div class="order-receipt-row"><span>${isAr ? "الهاتف" : "Téléphone"}</span><strong>${esc(summary.phone)}</strong></div>
          <div class="order-receipt-row"><span>${isAr ? "الولاية" : "Wilaya"}</span><strong>${esc(summary.wilaya)}${summary.commune ? " — " + esc(summary.commune) : ""}</strong></div>
          <div class="order-receipt-row"><span>${isAr ? "التوصيل" : "Livraison"}</span><strong>${esc(delLabels[summary.deliveryType] || summary.deliveryType)} (${summary.shippingFee > 0 ? formatDZD(summary.shippingFee) : t("free_lbl")})</strong></div>
          <div class="order-receipt-row"><span>${isAr ? "الدفع" : "Paiement"}</span><strong>${esc(payLabels[summary.paymentMethod] || summary.paymentMethod)}</strong></div>
          <div class="order-receipt-row" style="border-top:1px solid var(--color-border);padding-top:6px;margin-top:2px;font-size:14px;">
            <strong>${t("total_lbl")}</strong>
            <strong style="color:var(--color-accent-hover);">${formatDZD(summary.total)}</strong>
          </div>
        </div>
        <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener" class="btn-accent" style="width:100%;justify-content:center;margin-bottom:8px;text-decoration:none;">
          <i class="fa-brands fa-whatsapp"></i>
          <span>${isAr ? "تأكيد أو إرسال الوصل عبر واتساب" : "Confirmer / Envoyer reçu via WhatsApp"}</span>
        </a>
        <button type="button" class="btn-navy" style="width:100%;justify-content:center;" onclick="resetOrderSuccess()">
          ${isAr ? "متابعة التسوق" : "Continuer mes achats"}
        </button>
      </div>
    `;
  }

  function renderCart() {
    const totals = getCartTotals();
    const countBadge = document.getElementById("headerCartCount");
    const totalEl = document.getElementById("headerCartTotal");
    if (countBadge) countBadge.textContent = String(totals.count);
    if (totalEl) totalEl.textContent = formatDZD(totals.total);

    const wrap = document.getElementById("cartItemsContainer");
    const checkoutSec = document.getElementById("cartCheckoutSection");
    const successBox = document.getElementById("cartOrderSuccess");
    if (!wrap || !checkoutSec) return;

    if (state.lastOrderSuccess && !state.cart.length) {
      if (successBox) {
        renderOrderSuccessCard(state.lastOrderSuccess);
        successBox.style.display = "block";
      }
      wrap.style.display = "none";
      checkoutSec.style.display = "none";
      return;
    }

    if (successBox) successBox.style.display = "none";
    wrap.style.display = "block";

    if (!state.cart.length) {
      wrap.innerHTML = `<div style="text-align:center;padding:34px 10px;color:var(--color-text-light);">
        <i class="fa-solid fa-cart-shopping" style="font-size:34px;margin-bottom:10px;opacity:0.4;"></i>
        <p>${t("empty_cart")}</p>
      </div>`;
      checkoutSec.style.display = "none";
      return;
    }

    checkoutSec.style.display = "block";
    wrap.innerHTML = state.cart.map(item => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p) return "";
      const info = p[state.lang] || p.fr;
      const safeId = esc(p.id);
      const safeTitle = esc(info.title);
      return `
        <div class="cart-item">
          <img src="${esc(safeUrl(p.img))}" alt="${safeTitle}">
          <div style="flex:1;min-width:0;">
            <div style="font-weight:700;font-size:13px;line-height:1.35;">${safeTitle}</div>
            <div style="color:var(--color-primary);font-weight:800;font-size:13.5px;margin-top:3px;">${formatDZD(p.price * item.qty)}</div>
            <div class="cart-qty-bar">
              <button type="button" onclick="updateCartQty('${safeId}', -1)">-</button>
              <span>${Number(item.qty) || 0}</span>
              <button type="button" onclick="updateCartQty('${safeId}', 1)">+</button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    document.getElementById("cartSubtotal").textContent = formatDZD(totals.subtotal);
    const dRow = document.getElementById("cartDiscountRow");
    if (dRow) {
      dRow.style.display = state.couponApplied ? "flex" : "none";
      document.getElementById("cartDiscountAmt").textContent = "-" + formatDZD(totals.discount);
    }
    const shipEl = document.getElementById("cartShippingFee");
    if (shipEl) {
      shipEl.textContent = totals.shippingFee > 0 ? formatDZD(totals.shippingFee) : t("free_lbl");
      shipEl.style.color = totals.shippingFee > 0 ? "" : "var(--color-success)";
    }
    document.getElementById("cartGrandTotal").textContent = formatDZD(totals.total);
    const cinp = document.getElementById("cartCouponInput");
    if (cinp && state.couponApplied && !cinp.value) cinp.value = "ZERALDA10";
    syncCheckoutChoiceUI();
  }

  window.copyCouponCode = function () {
    state.couponApplied = true;
    persistState();
    renderCart();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText("ZERALDA10").catch(() => {});
    }
    showToast(t("coupon_copied"));
  };

  window.applyCartCoupon = function () {
    const val = (document.getElementById("cartCouponInput")?.value || "").trim().toUpperCase();
    if (val === "ZERALDA10") {
      state.couponApplied = true;
      persistState();
      renderCart();
      showToast(t("coupon_copied"));
    } else {
      showToast(state.lang === "ar" ? "كود التخفيض غير صالح (جرّب ZERALDA10)" : "Code invalide (Essayez ZERALDA10)");
    }
  };

  window.openCartDrawer = function () {
    closeAllOverlays();
    renderCart();
    if (state.cart.length > 0) {
      const totals = getCartTotals();
      trackFbEvent("InitiateCheckout", {
        num_items: totals.count,
        value: Number(totals.total || 0),
        currency: "DZD"
      });
    }
    document.getElementById("overlayBackdrop").classList.add("open");
    document.getElementById("cartDrawer").classList.add("open");
  };

  window.openQuickView = function (prodId) {
    const p = PRODUCTS.find(x => x.id === prodId);
    if (!p) return;
    trackFbEvent("ViewContent", {
      content_ids: [p.sku || p.id],
      content_name: (p.fr && p.fr.title) || p.id,
      content_type: "product",
      value: Number(p.price || 0),
      currency: "DZD"
    });
    closeAllOverlays();
    const info = p[state.lang] || p.fr;
    const hasPrice = Number(p.price || 0) > 0;
    const waMsg = hasPrice
      ? `Bonjour ZERALDA info TOOL, je suis intéressé par : ${info.title} (${formatDZD(p.price)})`
      : `Bonjour ZERALDA info TOOL, quel est le prix pour : ${info.title} (${p.sku}) ?`;
    const safeId = esc(p.id);
    const safeTitle = esc(info.title);
    const safeDesc = esc(info.desc);
    const safeImg = esc(safeUrl(p.img));
    const safeFallbackImg = esc(safeUrl(p.fallbackImg));
    document.getElementById("qvCategory").textContent = `${p.brand ? p.brand + " · " : ""}${getCatName(p.cat)} · ${p.sku}`;
    document.getElementById("qvBody").innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:22px;align-items:center;">
        <div style="border:1px solid var(--color-border);border-radius:10px;padding:18px;display:flex;justify-content:center;">
          <img src="${safeImg}" alt="${safeTitle}" style="max-height:240px;object-fit:contain;" onerror="this.onerror=null;this.src='${safeFallbackImg}';">
        </div>
        <div>
          <h3 style="margin:0 0 10px;font-size:20px;line-height:1.3;">${safeTitle}</h3>
          <div style="font-size:22px;font-weight:800;color:var(--color-primary);margin-bottom:12px;">
            ${hasPrice
              ? `${formatDZD(p.price)}${p.oldPrice ? `<span style="font-size:14px;color:var(--color-text-light);text-decoration:line-through;margin-inline-start:8px;">${formatDZD(p.oldPrice)}</span>` : ""}`
              : `<span style="color:var(--color-accent-hover);font-size:17px;">${t("price_on_request")}</span>`
            }
          </div>
          <p style="color:#465362;font-size:13.5px;line-height:1.65;margin:0 0 18px;">${safeDesc}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${p.outOfStock
              ? `<button type="button" class="btn-add-cart disabled" style="padding:0 16px;height:40px;" disabled><i class="fa-solid fa-ban"></i> ${t("out_of_stock")}</button>`
              : (hasPrice ? `<button type="button" class="btn-navy" onclick="addToCart('${safeId}');openCartDrawer();"><i class="fa-solid fa-cart-shopping"></i> ${state.lang === "ar" ? "اطلب الآن" : "Commander maintenant"}</button>` : "")
            }
            <a class="btn-accent" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener">
              <i class="fa-brands fa-whatsapp"></i> ${hasPrice ? "WhatsApp" : t("wa_ask_price")}
            </a>
          </div>
        </div>
      </div>
    `;
    document.getElementById("overlayBackdrop").classList.add("open");
    document.getElementById("quickViewModal").classList.add("open");
  };

  window.openInstallerModal = function () {
    closeAllOverlays();
    document.getElementById("overlayBackdrop").classList.add("open");
    document.getElementById("installerModal").classList.add("open");
  };

  window.closeAllOverlays = function () {
    document.getElementById("overlayBackdrop")?.classList.remove("open");
    document.getElementById("cartDrawer")?.classList.remove("open");
    document.getElementById("quickViewModal")?.classList.remove("open");
    document.getElementById("installerModal")?.classList.remove("open");
    document.getElementById("catalogAdminModal")?.classList.remove("open");
  };

  /* ================= PROTECTED DEVELOPER PRICE & SYNC PANEL (GOOGLE AUTHENTICATOR) ================= */
  function setDevModeActive(active) {
    const next = Boolean(active);
    const changed = state.isDevMode !== next;
    state.isDevMode = next;
    const btn = document.getElementById("devLockBtn");
    if (btn) {
      btn.innerHTML = next ? '<i class="fa-solid fa-lock-open"></i>' : '<i class="fa-solid fa-lock"></i>';
      btn.style.background = next ? "var(--color-accent)" : "rgba(255,255,255,0.12)";
      btn.style.borderColor = next ? "var(--color-accent)" : "rgba(255,255,255,0.22)";
      btn.title = next ? "وضع المطور مفعّل — اضغط للإدارة أو تسجيل الخروج" : "دخول المطور — إدارة الأسعار والمزامنة (Google Authenticator)";
    }
    if (changed) renderAllProductGrids();
  }

  async function checkDevAuthOnLoad() {
    try {
      const resp = await fetch("/api/auth/dev-totp/status", { cache: "no-store" });
      if (!resp.ok) return;
      const data = await resp.json().catch(() => ({}));
      setDevModeActive(Boolean(data && data.totpVerified));
    } catch (e) {}
  }

  window.saveInlineProductPrice = async function (prodId) {
    const inp = document.getElementById("inlinePrice_" + prodId);
    const val = Math.max(0, parseInt(inp?.value || "0", 10) || 0);
    try {
      const resp = await fetch("/api/security-catalog/update-item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: prodId, price: val })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.status === 401 && data.devAuthRequired) {
        setDevModeActive(false);
        openCatalogAdminModal();
        showToast("انتهت جلسة المطور، يرجى إعادة التحقق");
        return;
      }
      if (!resp.ok || !data.success) throw new Error(data.error || "تعذر الحفظ");
      const target = PRODUCTS.find(x => x.id === prodId);
      if (target) target.price = val;
      if (typeof renderCatalogAdminList === "function") renderCatalogAdminList();
      showToast(val > 0
        ? (state.lang === "ar" ? `✅ تم حفظ السعر: ${formatDZD(val)}` : `✅ Prix enregistré : ${formatDZD(val)}`)
        : (state.lang === "ar" ? "✅ تمت إزالة السعر (السعر عند الطلب)" : "✅ Prix retiré (Prix sur demande)"));
    } catch (err) {
      showToast(err.message || "تعذر الحفظ");
    }
  };

  async function refreshDevAuthModalState() {
    const gate = document.getElementById("devAuthGate");
    const ws = document.getElementById("devAdminWorkspace");
    const loading = document.getElementById("devAuthLoading");
    const tStep = document.getElementById("devTotpStep");
    const setupBox = document.getElementById("devTotpSetupBox");
    if (!gate || !ws) return;

    gate.style.display = "block";
    ws.style.display = "none";
    if (loading) loading.style.display = "block";
    if (tStep) tStep.style.display = "none";

    try {
      const resp = await fetch("/api/auth/dev-totp/status", { cache: "no-store" });
      const data = await resp.json().catch(() => ({}));
      if (loading) loading.style.display = "none";

      if (resp.ok && data.totpVerified) {
        setDevModeActive(true);
        gate.style.display = "none";
        ws.style.display = "block";
        const lbl = document.getElementById("devVerifiedEmailLabel");
        if (lbl) lbl.textContent = data.label || "Zeralda Developer";
        renderCatalogAdminList();
        return;
      }

      setDevModeActive(false);
      if (tStep) tStep.style.display = "block";
      if (setupBox) {
        if (resp.ok && !data.totpConfirmed && data.setupUri && data.setupSecret) {
          setupBox.style.display = "block";
          const qr = document.getElementById("devTotpQrImg");
          const secTxt = document.getElementById("devTotpSecretText");
          if (qr) qr.src = "https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=" + encodeURIComponent(data.setupUri);
          if (secTxt) secTxt.textContent = data.setupSecret;
        } else {
          setupBox.style.display = "none";
        }
      }
      setTimeout(() => document.getElementById("devTotpCodeInput")?.focus(), 80);
    } catch (e) {
      if (loading) loading.style.display = "none";
      if (tStep) tStep.style.display = "block";
    }
  }

  window.openCatalogAdminModal = function () {
    closeAllOverlays();
    document.getElementById("overlayBackdrop").classList.add("open");
    document.getElementById("catalogAdminModal").classList.add("open");
    refreshDevAuthModalState();
  };

  window.startDeveloperGoogleLogin = function () {
    const nextUrl = (window.location.pathname || "/") + "#admin";
    window.location.href = "/auth/google/start?next=" + encodeURIComponent(nextUrl);
  };

  window.verifyDevTotp = async function (ev) {
    ev.preventDefault();
    const inp = document.getElementById("devTotpCodeInput");
    const fb = document.getElementById("devTotpFeedback");
    const btn = document.getElementById("devTotpSubmitBtn");
    const code = (inp?.value || "").replace(/\D/g, "");
    if (code.length !== 6) {
      if (fb) { fb.className = "form-feedback err"; fb.textContent = "يرجى إدخال الرمز المكون من 6 أرقام."; }
      return;
    }
    if (btn) btn.disabled = true;
    if (fb) fb.className = "form-feedback";
    try {
      const resp = await fetch("/api/auth/dev-totp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.success) throw new Error(data.error || "رمز Google Authenticator غير صحيح");
      if (inp) inp.value = "";
      await refreshDevAuthModalState();
    } catch (err) {
      if (fb) { fb.className = "form-feedback err"; fb.textContent = err.message || "تعذر التحقق"; }
    } finally {
      if (btn) btn.disabled = false;
    }
  };

  window.logoutDeveloperAdmin = async function () {
    try {
      await fetch("/api/auth/dev-totp/logout", { method: "POST" });
    } catch (e) {}
    setDevModeActive(false);
    await refreshDevAuthModalState();
    closeAllOverlays();
    showToast("تم تسجيل خروج المطور — تم تحديث عرض الأسعار");
  };

  window.toggleProductOutOfStock = async function (prodId) {
    const target = PRODUCTS.find(x => x.id === prodId);
    if (!target) return;
    const nextOut = !Boolean(target.outOfStock);
    try {
      const resp = await fetch("/api/security-catalog/update-item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: prodId, outOfStock: nextOut })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.status === 401 && data.devAuthRequired) {
        setDevModeActive(false);
        openCatalogAdminModal();
        showToast("انتهت جلسة المطور، يرجى إعادة التحقق");
        return;
      }
      if (!resp.ok || !data.success) throw new Error(data.error || "تعذر تحديث حالة المخزون");
      target.outOfStock = nextOut;
      renderAllProductGrids();
      if (typeof renderCatalogAdminList === "function") renderCatalogAdminList();
      showToast(nextOut
        ? (state.lang === "ar" ? "⛔ تم تعيين المنتج: نفد المخزون" : "⛔ Produit marqué en rupture de stock")
        : (state.lang === "ar" ? "✅ تم إعادة تفعيل المنتج: متوفر" : "✅ Produit remis en stock"));
    } catch (err) {
      showToast(err.message || "تعذر التحديث");
    }
  };

  window.renderCatalogAdminList = function () {
    const wrap = document.getElementById("catalogAdminList");
    if (!wrap) return;
    const onlyUnpriced = Boolean(document.getElementById("adminOnlyUnpriced")?.checked);
    const q = (document.getElementById("adminSearchInput")?.value || "").trim().toLowerCase();
    const filtered = PRODUCTS.filter(p => {
      if (onlyUnpriced && Number(p.price || 0) > 0) return false;
      if (!q) return true;
      return `${p.sku} ${p.brand || ""} ${p.fr.title} ${p.ar.title}`.toLowerCase().includes(q);
    });
    const items = filtered.slice(0, 60);
    if (!items.length) {
      wrap.innerHTML = `<div style="text-align:center;padding:24px;color:var(--color-text-light);">لا توجد منتجات مطابقة حالياً.</div>`;
      return;
    }
    const headerNote = filtered.length > 60
      ? `<div style="font-size:12px;color:var(--color-text-light);padding:4px 2px;">عرض أول 60 من أصل ${filtered.length} منتج — استخدم خانة البحث أعلاه للوصول لأي موديل فوراً.</div>`
      : `<div style="font-size:12px;color:var(--color-text-light);padding:4px 2px;">العدد المعروض: ${filtered.length} منتج</div>`;
    wrap.innerHTML = headerNote + items.map(p => `
      <div style="display:grid;grid-template-columns:54px 1fr 120px 76px 104px;gap:8px;align-items:center;padding:10px;border:1px solid var(--color-border);border-radius:10px;background:#fff;">
        <img src="${esc(safeUrl(p.img))}" alt="${esc(p.sku)}" style="width:50px;height:50px;object-fit:contain;border-radius:6px;border:1px solid var(--color-border);padding:3px;" onerror="this.onerror=null;this.src='${esc(safeUrl(p.fallbackImg))}';">
        <div style="min-width:0;">
          <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(p.fr && p.fr.title)}</div>
          <div style="font-size:11.5px;color:var(--color-text-light);">${esc(p.brand || "")} · <strong>${esc(p.sku)}</strong> ${p.price > 0 ? "" : "· <span style='color:#ea580c;font-weight:700;'>بدون سعر</span>"} ${p.outOfStock ? "· <span style='color:#dc2626;font-weight:700;'>نفد المخزون</span>" : ""}</div>
        </div>
        <input type="number" min="0" step="100" id="admPrice_${esc(p.id)}" class="form-control" style="height:36px;padding:0 10px;" value="${Number(p.price) || ""}" placeholder="السعر دج">
        <button type="button" class="btn-accent" style="height:36px;padding:0 10px;justify-content:center;font-size:12.5px;" onclick="saveAdminProductPrice('${esc(p.id)}')">حفظ</button>
        <button type="button" class="btn-stock-toggle${p.outOfStock ? " out" : ""}" onclick="toggleProductOutOfStock('${esc(p.id)}')">${p.outOfStock ? t("out_of_stock") : t("in_stock")}</button>
      </div>
    `).join("");
  };

  window.saveAdminProductPrice = async function (prodId) {
    const fb = document.getElementById("adminSyncFeedback");
    const inp = document.getElementById("admPrice_" + prodId);
    const val = Math.max(0, parseInt(inp?.value || "0", 10) || 0);
    fb.className = "form-feedback";
    try {
      const resp = await fetch("/api/security-catalog/update-item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: prodId, price: val })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.status === 401 && data.devAuthRequired) {
        await refreshDevAuthModalState();
        throw new Error(data.error || "انتهت جلسة المطور، يرجى إعادة التحقق.");
      }
      if (!resp.ok || !data.success) throw new Error(data.error || "تعذر الحفظ");
      const target = PRODUCTS.find(x => x.id === prodId);
      if (target) target.price = val;
      renderAllProductGrids();
      renderCatalogAdminList();
      fb.className = "form-feedback ok";
      fb.textContent = val > 0 ? `تم حفظ السعر بنجاح (${formatDZD(val)}) وأصبح ظاهراً للزبائن فوراً!` : "تمت إزالة السعر (يظهر الآن: السعر عند الطلب).";
    } catch (err) {
      fb.className = "form-feedback err";
      fb.textContent = err.message || "تعذر الحفظ";
    }
  };

  window.triggerManualSupplierSync = async function () {
    const fb = document.getElementById("adminSyncFeedback");
    fb.className = "form-feedback";
    try {
      const resp = await fetch("/api/security-catalog/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pushRender: true })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.status === 401 && data.devAuthRequired) {
        await refreshDevAuthModalState();
        throw new Error(data.error || "انتهت جلسة المطور، يرجى إعادة التحقق.");
      }
      if (!resp.ok || !data.success) throw new Error(data.error || data.message || "تعذر إطلاق المزامنة");
      fb.className = "form-feedback ok";
      fb.textContent = "تم إطلاق سحب المنتجات الجديدة من صفحة المورد! أعد تحميل الصفحة بعد 20 ثانية لرؤية الإضافات الجديدة.";
      setTimeout(() => loadLiveCatalog().then(() => renderCatalogAdminList()), 18000);
    } catch (err) {
      fb.className = "form-feedback err";
      fb.textContent = err.message || "تعذر إطلاق المزامنة";
    }
  };

  /* ================= API SUBMISSIONS ================= */
  window.submitContactForm = async function (ev) {
    ev.preventDefault();
    const fb = document.getElementById("cfFeedback");
    const btn = document.getElementById("cfSubmitBtn");
    const payload = {
      name: document.getElementById("cfName").value.trim(),
      email: document.getElementById("cfEmail").value.trim(),
      phone: document.getElementById("cfPhone").value.trim(),
      subject: document.getElementById("cfSubject").value.trim(),
      message: document.getElementById("cfMessage").value.trim(),
      source: "Security Contact Page"
    };
    if (btn) btn.disabled = true;
    fb.className = "form-feedback";
    try {
      const resp = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.success) {
        fb.className = "form-feedback ok";
        fb.textContent = state.lang === "ar"
          ? "تم إرسال رسالتك بنجاح! سيتصل بك فريقنا التقني في أقرب وقت."
          : "Merci ! Votre message a bien été envoyé. Notre équipe vous contactera très rapidement.";
        document.getElementById("contactForm").reset();
      } else {
        throw new Error(data.error || "Erreur d'envoi");
      }
    } catch (err) {
      fb.className = "form-feedback err";
      fb.textContent = err.message || "Erreur réseau";
    } finally {
      if (btn) btn.disabled = false;
    }
  };

  window.submitOrder = async function (ev) {
    ev.preventDefault();
    const fb = document.getElementById("ordFeedback");
    const btn = document.getElementById("ordSubmitBtn");
    const totals = getCartTotals();
    const itemsList = state.cart.map(i => {
      const p = PRODUCTS.find(x => x.id === i.id);
      return p ? { id: p.id, sku: p.sku, title: p.fr.title, qty: i.qty, price: p.price } : null;
    }).filter(Boolean);

    const rawPhone = document.getElementById("ordPhone").value.trim();
    const normPhone = rawPhone.replace(/[^\d+]/g, "").replace(/^(\+213|00213)/, "0");
    if (!/^0[567]\d{8}$/.test(normPhone) && !/^0[234]\d{7}$/.test(normPhone)) {
      fb.className = "form-feedback err";
      fb.textContent = state.lang === "ar"
        ? "رقم الهاتف غير صالح (يرجى إدخال رقم جزائري صحيح مثل 05/06/07xxxxxxxx)"
        : "Numéro de téléphone invalide (ex: 05/06/07 XX XX XX XX)";
      return;
    }

    const payload = {
      name: document.getElementById("ordName").value.trim(),
      phone: normPhone,
      wilaya: document.getElementById("ordWilaya").value,
      commune: document.getElementById("ordCommune").value.trim(),
      deliveryType: state.deliveryType,
      paymentMethod: state.paymentMethod,
      bankName: state.paymentMethod === "bank_transfer" ? (document.getElementById("ordBankName")?.value || "").trim() : "",
      paymentRef: (document.getElementById("ordPaymentRef")?.value || "").trim(),
      needInstall: document.getElementById("ordNeedInstall").checked,
      coupon: state.couponApplied ? "ZERALDA10" : "",
      utm: getActiveUtm() || {},
      total: totals.total,
      items: itemsList
    };

    if (btn) btn.disabled = true;
    fb.className = "form-feedback";
    try {
      const resp = await fetch("/api/public/security-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.success) {
        trackFbEvent("Purchase", {
          content_ids: itemsList.map(i => i.sku || i.id),
          content_type: "product",
          num_items: totals.count,
          value: Number(totals.total || 0),
          currency: "DZD"
        });
        state.lastOrderSuccess = data.summary || {
          orderId: data.orderId || "",
          name: payload.name,
          phone: payload.phone,
          wilaya: payload.wilaya,
          commune: payload.commune,
          deliveryType: payload.deliveryType,
          paymentMethod: payload.paymentMethod,
          bankName: payload.bankName,
          paymentRef: payload.paymentRef,
          shippingFee: totals.shippingFee,
          total: totals.total,
          items: itemsList
        };
        state.cart = [];
        persistState();
        renderCart();
      } else {
        throw new Error(data.error || "Erreur commande");
      }
    } catch (err) {
      fb.className = "form-feedback err";
      fb.textContent = err.message || "Erreur réseau";
    } finally {
      if (btn) btn.disabled = false;
    }
  };

  window.submitInstallerForm = async function (ev) {
    ev.preventDefault();
    const fb = document.getElementById("instFeedback");
    const payload = {
      name: document.getElementById("instName").value.trim(),
      phone: document.getElementById("instPhone").value.trim(),
      email: "installateur@pro.dz",
      subject: "Demande Tarif Installateur / Revendeur — " + document.getElementById("instWilaya").value,
      message: document.getElementById("instNotes").value.trim(),
      source: "Espace Installateur/Revendeur"
    };
    fb.className = "form-feedback";
    try {
      const resp = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.success) {
        fb.className = "form-feedback ok";
        fb.textContent = state.lang === "ar"
          ? "تم تسجيل طلبك بنجاح! سنرسل لك قائمة أسعار الجملة عبر الهاتف/واتساب."
          : "Demande envoyée ! Nous vous transmettons notre grille tarifaire gros très rapidement.";
        document.getElementById("installerForm").reset();
      } else {
        throw new Error(data.error || "Erreur");
      }
    } catch (err) {
      fb.className = "form-feedback err";
      fb.textContent = err.message || "Erreur réseau";
    }
  };

  window.submitNewsletter = async function (ev) {
    ev.preventDefault();
    const inp = document.getElementById("nlEmail");
    const email = (inp?.value || "").trim();
    if (!email) return;
    try {
      await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Abonné Newsletter",
          email,
          phone: "-",
          subject: "Inscription Newsletter Sécurité",
          message: "Nouvel inscrit aux offres spéciales",
          source: "Newsletter Sécurité"
        })
      });
    } catch (e) {}
    inp.value = "";
    showToast(state.lang === "ar" ? "تم الاشتراك في النشرة البريدية بنجاح!" : "Inscription à la newsletter confirmée !");
  };

  function populateWilayas() {
    const opts = WILAYAS.map(w => `<option value="${w}" ${w.startsWith("16 -") ? "selected" : ""}>${w}</option>`).join("");
    const w1 = document.getElementById("ordWilaya");
    const w2 = document.getElementById("instWilaya");
    if (w1) w1.innerHTML = opts;
    if (w2) w2.innerHTML = opts;
  }

  function detectInitialView() {
    const p = (window.location.pathname || "").toLowerCase();
    const h = (window.location.hash || "").replace("#", "").toLowerCase();
    if (p.includes("/contact") || h === "contact") return "contact";
    if (h === "boutique" || h === "shop") return "boutique";
    if (h === "promotions" || h === "promo") return "promotions";
    return "home";
  }

  document.addEventListener("click", function (ev) {
    const wrap = document.getElementById("allCatsWrap");
    if (wrap && !wrap.contains(ev.target)) wrap.classList.remove("open");
  });

  window.addEventListener("popstate", function () {
    navigateView(detectInitialView(), true);
  });

  let lastCatalogSyncIso = "";

  function updateSyncBadge() {
    const pill = document.getElementById("catalogSyncBadge");
    const txt = document.getElementById("catalogSyncText");
    if (!pill || !txt || !lastCatalogSyncIso) return;
    const d = lastCatalogSyncIso.slice(0, 10);
    txt.textContent = `${t("stock_updated")} · ${d}`;
    pill.style.display = "inline-flex";
  }

  async function loadLiveCatalog() {
    try {
      const resp = await fetch("/api/public/security-catalog", { cache: "no-store" });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.success && Array.isArray(data.products) && data.products.length > 0) {
        PRODUCTS = data.products;
        lastCatalogSyncIso = data.lastSyncedAt || data.updatedAt || "";
        updateSyncBadge();
        renderAllProductGrids();
        renderCart();
      }
    } catch (e) {}
  }

  populateWilayas();
  applyLanguage();
  loadShippingRates();
  checkDevAuthOnLoad();
  goHeroSlide(Math.floor(Math.random() * 3));
  navigateView(detectInitialView(), true);
  loadLiveCatalog().then(() => {
    if ((window.location.hash || "").toLowerCase() === "#admin") openCatalogAdminModal();
  });

  setInterval(() => {
    if (state.view === "home") goHeroSlide(state.heroIdx + 1);
  }, 6500);
})();
