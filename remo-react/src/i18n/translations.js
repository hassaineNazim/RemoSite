export const translations = {
  fr: {
    nav: {
      independence: 'Indépendance',
      food: 'Alimentaire',
      cosmetics: 'Cosmétique',
      support: 'Support',
      download: 'Télécharger',
      menuClose: 'Fermer le menu',
      menuOpen: 'Ouvrir le menu',
      backHome: 'Retour à l’accueil'
    },
    hero: {
      eyebrow: 'Produits algériens · Gratuit',
      titleLine1: 'Manger mieux,',
      titleLine2: 'scan par scan.',
      lead: 'Un code-barres, deux secondes : vous savez ce que contient le produit que vous tenez. Aliments et cosmétiques, avec les marques qu’on trouve vraiment en Algérie.',
      ctaDownload: 'Télécharger sur iOS',
      ctaPlayStore: 'Google Play',
      comingSoon: 'À venir',
      ctaIndependence: 'Notre indépendance',
      stat1Number: 'A → E',
      stat1Label: 'Score par produit',
      stat2Number: '2 s',
      stat2Label: 'Pour lire une étiquette',
      stat3Number: '0 DA',
      stat3Label: 'Toujours gratuit',
      noteScoreTitle: 'Score moyen',
      noteFastTitle: 'et c’est scanné'
    },
    ticker: [
      'Sucres cachés',
      'Additifs E-numéros',
      'Huile de palme',
      'Perturbateurs endocriniens',
      'Étiquettes en arabe'
    ],
    independence: {
      eyebrow: 'Notre promesse',
      titleMain: 'Personne ne peut',
      titleEm: 'acheter sa note.',
      lead: 'Le score sort de la composition du produit, point. Voici les trois règles qui tiennent l’app droite.',
      principles: [
        { number: '01', title: 'Le même barème pour tous', text: 'Grande marque ou petit producteur : mêmes critères, même calcul, aucun passe-droit.' },
        { number: '02', title: 'Zéro produit sponsorisé', text: 'Rien à vendre dans les résultats : l’app affiche l’étiquette, pas une campagne.' },
        { number: '03', title: 'Une base ouverte', text: 'La base est enrichie par les utilisateurs : un produit manquant s’ajoute en 30 secondes.' }
      ]
    },
    food: {
      eyebrow: 'Alimentaire',
      titleMain: 'Le rayon devient',
      titleEm: 'lisible.',
      lead: 'Une note sur 100, puis le détail ligne par ligne : sucres, sel, matières grasses, additifs. Chaque point est expliqué en une phrase — vous décidez, l’app ne fait pas la morale.',
      features: [
        'Un score clair de A à E',
        'Chaque alerte expliquée',
        'Des produits vraiment locaux'
      ],
      productName: 'Soummam Fort',
      productScore: 'Bon · 62/100',
      signalAdditives: '0 additif à déclarer',
      signalFat: 'Faible en gras saturés (1g)',
      signalCalories: 'Faible en calories (76 kcal)'
    },
    cosmetics: {
      eyebrow: 'Cosmétique',
      titleMain: 'La salle de bain aussi',
      titleEm: 'y passe.',
      lead: 'Un onglet, et le même scan lit les listes INCI : shampooings, crèmes, déodorants. Les ingrédients sensibles sont signalés, avec la raison, sans jargon de laboratoire.',
      productName: 'Shampooing familial',
      productScore: 'Médiocre · 48/100',
      risks: [
        ['Perturbateur endocrinien', '1', 'red'],
        ['Ingrédients irritants', '3', 'orange'],
        ['Allergènes identifiés', '8', 'orange']
      ]
    },
    alternatives: {
      eyebrow: 'Alternatives',
      titleMain: 'Mal noté ?',
      titleEm: 'Voilà quoi prendre.',
      lead: 'L’app ne se contente pas de dire non : elle propose un produit équivalent, trouvable dans le même rayon, mieux composé.',
      item1From: 'Ramy Orange',
      item1FromScore: '28',
      item1To: 'Rouiba Excellence',
      item1ToScore: '86',
      item2From: 'Danette Chocolat',
      item2FromScore: '24',
      item2To: 'Yaourt Nature',
      item2ToScore: '88',
      badLabel: 'Mauvais',
      goodLabel: 'Excellent'
    },
    progress: {
      eyebrow: 'Votre bilan',
      titleMain: 'Vos courses,',
      titleEm: 'mois après mois.',
      lead: 'Chaque scan se range tout seul dans le carnet. Le bilan mensuel montre la répartition de vos notes et les additifs qui reviennent le plus souvent dans votre panier.',
      metric1Number: '58',
      metric1Label: 'score moyen',
      metric2Number: '+4',
      metric2Label: 'vs le mois dernier',
      metric3Number: '28',
      metric3Label: 'produits scannés'
    },
    download: {
      eyebrow: 'Disponible maintenant',
      titleMain: 'Télécharger sur',
      titleSub: 'l’App Store ou iOS.',
      lead: 'Scannez et déchiffrez les étiquettes de vos produits en quelques secondes. L’application est disponible gratuitement pour iPhone et iPad.',
      storeSubtitle: 'Télécharger sur',
      storeTitle: 'App Store · iOS',
      playStoreSubtitle: 'Bientôt sur',
      playStoreTitle: 'Google Play · Android',
      comingSoon: 'À venir'
    },
    support: {
      eyebrow: 'Assistance & FAQ',
      titleMain: 'Support',
      titleEm: 'Remo Scan',
      lead: 'Besoin d’aide avec Remo Scan ? Nous sommes là pour vous aider.',
      contactTitle: 'Nous contacter',
      contactText: 'Pour toute question, problème technique, suggestion ou demande concernant Remo Scan :',
      contactSub: 'Réponse sous 24 à 48h ouvrées.',
      viewHelpCenter: 'Voir le centre d’aide complet',
      faqTitle: 'Questions fréquentes',
      faqList: [
        {
          q: 'Comment scanner un produit ?',
          a: 'Ouvrez Remo Scan, appuyez sur « Scanner » puis placez le code-barres du produit devant la caméra.'
        },
        {
          q: 'Pourquoi un produit n’est-il pas reconnu ?',
          a: 'Certains produits peuvent ne pas encore être présents dans notre base de données. Celle-ci est régulièrement enrichie.'
        },
        {
          q: 'Comment est calculée la note d’un produit ?',
          a: 'Remo Scan analyse les informations disponibles sur le produit afin de fournir une évaluation simple permettant de mieux comprendre sa composition.'
        },
        {
          q: 'Comment modifier mon profil alimentaire ?',
          a: 'Rendez-vous dans votre profil puis dans « Profil Santé » pour modifier vos préférences alimentaires et vos informations.'
        },
        {
          q: 'Comment supprimer mon compte ?',
          a: 'Directement dans l’application : Profil > Paramètres > Supprimer mon compte, ou par e-mail à remoscansupport@gmail.com.'
        }
      ],
      privacyLink: 'Politique de confidentialité',
      termsLink: 'Conditions d’utilisation',
      appVersion: 'Remo Scan — Version 1.0.0'
    },
    footer: {
      brandDesc: 'Déchiffrer les étiquettes des produits algériens, un scan à la fois.',
      madeIn: 'Conçu à Alger, pour les rayons algériens.',
      projectTitle: 'Projet',
      supportTitle: 'Assistance',
      legalTitle: 'Documents légaux',
      contactEmail: 'Nous contacter',
      faq: 'Questions fréquentes',
      accountDeletion: 'Suppression de compte',
      rightsReserved: '© 2026 Remo Scan · Alger'
    }
  },

  ar: {
    nav: {
      independence: 'استقلالية',
      food: 'الغذائي',
      cosmetics: 'مستحضرات التجميل',
      support: 'الدعم والمساعدة',
      download: 'تحميل التطبيق',
      menuClose: 'إغلاق القائمة',
      menuOpen: 'فتح القائمة',
      backHome: 'العودة إلى الرئيسية'
    },
    hero: {
      eyebrow: 'منتجات جزائرية · مجاني 100%',
      titleLine1: 'تغذية أفضل،',
      titleLine2: 'بمسحة واحدة.',
      lead: 'رمز شريطي واحد وثانيتان فقط: ستعرف بدقة ما يحتويه المنتج بين يديك. للمنتجات الغذائية ومستحضرات التجميل المتوفرة فعلياً في الجزائر.',
      ctaDownload: 'تحميل لنظام iOS',
      ctaPlayStore: 'Google Play',
      comingSoon: 'قريباً',
      ctaIndependence: 'استقلاليتنا التامة',
      stat1Number: 'A ← E',
      stat1Label: 'تقييم لكل منتج',
      stat2Number: '2 ثا',
      stat2Label: 'لقراءة المكونات',
      stat3Number: '0 دج',
      stat3Label: 'مجاني دائماً',
      noteScoreTitle: 'معدل نقاطك',
      noteFastTitle: 'وفُحص المنتج'
    },
    ticker: [
      'السكريات الخفية',
      'المضافات الغذائية E-numbers',
      'زيت النخيل',
      'المواد المسببة لاضطراب الغدد',
      'ملصقات باللغة العربية'
    ],
    independence: {
      eyebrow: 'عهدنا ومصداقيتنا',
      titleMain: 'لا أحد يستطيع',
      titleEm: 'شراء تقييمه.',
      lead: 'التقييم ينبع حصراً من تركيبة المنتج العلمية وبكل شفافية. إليك القواعد الثلاث الصارمة لتطبيقنا.',
      principles: [
        { number: '01', title: 'مقياس واحد للجميع', text: 'علامة كبرى أو منتج محلي صغير: نفس المعايير الصارمة والحساب العلمي دون أي استثناء.' },
        { number: '02', title: 'صفر منتجات ممولة', text: 'لا نبيع أي منتج في النتائج: التطبيق يقرأ التركيبة الحقيقية ولا يعرض أي إعلانات مدفوعة.' },
        { number: '03', title: 'قاعدة بيانات تشاركية', text: 'يقوم المستهلكون بإثراء القاعدة باستمرار: يمكنك إضافة أي منتج جديد في أقل من 30 ثانية.' }
      ]
    },
    food: {
      eyebrow: 'المنتجات الغذائية',
      titleMain: 'رفوف المحلات أصبحت',
      titleEm: 'واضحة للجميع.',
      lead: 'تقييم شامل من 100 ثم تفصيل بنداً ببند: السكريات، الأملاح، الدهون، والمضافات. كل عنصر مشروح بلغة مبسطة ومفهومة.',
      features: [
        'تقييم فوري من A إلى E',
        'تفسير مبسط لكل تحذير',
        'منتجات محلية جزائرية حقيقية'
      ],
      productName: 'صومام فورت',
      productScore: 'جيد · 62/100',
      signalAdditives: '0 مضافات غذائية',
      signalFat: 'قليل الدهون المشبعة (1غ)',
      signalCalories: 'سعرات حرارية معتدلة (76 سعرة)'
    },
    cosmetics: {
      eyebrow: 'مستحضرات التجميل',
      titleMain: 'منتجات العناية الشخصية',
      titleEm: 'أيضاً في الحسبان.',
      lead: 'بلمسة واحدة، يقرأ التطبيق قوائم INCI المعقدة للشامبو، الكريمات ومزيلات العرق، مع تحديد المكونات الحساسة بدون تعقيدات علمية.',
      productName: 'شامبو عائلي',
      productScore: 'متوسط · 48/100',
      risks: [
        ['مسببات اضطراب الهرمونات', '1', 'red'],
        ['مكونات مهيجة للبشرة', '3', 'orange'],
        ['مسببات حساسية محددة', '8', 'orange']
      ]
    },
    alternatives: {
      eyebrow: 'بدائل صحية',
      titleMain: 'تقييم منخفض؟',
      titleEm: 'إليك البديل الأفضل.',
      lead: 'لا يكتفي ريمو سكان بالتحذير، بل يقترح عليك فوراً منتجات بديلة من نفس الرف وأفضل تركيبة وصحة.',
      item1From: 'رامي برتقال',
      item1FromScore: '28',
      item1To: 'رويبة إكسلنس',
      item1ToScore: '86',
      item2From: 'دانيت شوكولا',
      item2FromScore: '24',
      item2To: 'ياغورت طبيعي',
      item2ToScore: '88',
      badLabel: 'رديء',
      goodLabel: 'ممتاز'
    },
    progress: {
      eyebrow: 'حصيلتك الشخصية',
      titleMain: 'سلة مشترياتك،',
      titleEm: 'شهراً بعد شهر.',
      lead: 'تُحفظ كل مسحة تلقائياً في سجلك الشخصي. يوضح التقرير الشهري تطور جودة مشترياتك وأكثر المضافات الغذائية تكراراً في سلتك.',
      metric1Number: '58',
      metric1Label: 'متوسط نقاطك',
      metric2Number: '+4',
      metric2Label: 'مقارنة بالشهر السابق',
      metric3Number: '28',
      metric3Label: 'منتج تم فحصه'
    },
    download: {
      eyebrow: 'متوفر الآن مجاناً',
      titleMain: 'حمّل التطبيق على',
      titleSub: 'App Store أو iOS.',
      lead: 'افحص واكتشف محتويات طعامك ومستحضراتك في ثوانٍ معدودة. التطبيق متاح مجاناً لهواتف iPhone وأجهزة iPad.',
      storeSubtitle: 'متوفر على',
      storeTitle: 'App Store · iOS',
      playStoreSubtitle: 'قريباً على',
      playStoreTitle: 'Google Play · أندرويد',
      comingSoon: 'قريباً'
    },
    support: {
      eyebrow: 'المساعدة والأسئلة الشائعة',
      titleMain: 'دعم ومساعدة',
      titleEm: 'ريمو سكان (Remo Scan)',
      lead: 'هل تحتاج إلى مساعدة بخصوص Remo Scan؟ فريقنا في خدمتك دائماً.',
      contactTitle: 'تواصل معنا',
      contactText: 'لأي سؤال، مشكلة تقنية، اقتراح أو استفسار حول Remo Scan:',
      contactSub: 'الرد خلال 24 إلى 48 ساعة عمل.',
      viewHelpCenter: 'زيارة مركز المساعدة الكامل',
      faqTitle: 'الأسئلة المتكررة',
      faqList: [
        {
          q: 'كيف أقوم بمسح منتج؟',
          a: 'افتح تطبيق Remo Scan، اضغط على « مسح » ثم وجّه الكاميرا نحو الرمز الشريطي (باركود) للمنتج.'
        },
        {
          q: 'لماذا لم يتم التعرف على المنتج؟',
          a: 'قد لا يكون المنتج مسجلاً بعد في قاعدة بياناتنا. يتم إثراؤها وتحديثها بصفة يومية من قبل المجتمع وفريقنا.'
        },
        {
          q: 'كيف يتم حساب تقييم المنتج؟',
          a: 'يقوم Remo Scan بتحليل المعلومات الغذائية وقائمة المكونات لتقديم تقييم مستقل وسهل الفهم لتركيبة المنتج.'
        },
        {
          q: 'كيف أعدل ملفي الغذائي؟',
          a: 'انتقل إلى ملفك الشخصي ثم إلى «الملف الصحي» لتعديل تفضيلاتك الغذائية وحساسياتك.'
        },
        {
          q: 'كيف أحذف حسابي؟',
          a: 'مباشرة داخل التطبيق: الملف الشخصي > الإعدادات > حذف حسابي، أو بمراسلتنا على remoscansupport@gmail.com.'
        }
      ],
      privacyLink: 'سياسة الخصوصية',
      termsLink: 'شروط الاستخدام',
      appVersion: 'Remo Scan — الإصدار 1.0.0'
    },
    footer: {
      brandDesc: 'فك شفرة ملصقات المنتجات في الجزائر، مسحة تلو الأخرى.',
      madeIn: 'صُمم في الجزائر العاصمة، لخدمة المستهلك الجزائري.',
      projectTitle: 'المشروع',
      supportTitle: 'الدعم والمساعدة',
      legalTitle: 'الوثائق القانونية',
      contactEmail: 'راسلنا عبر البريد',
      faq: 'الأسئلة الشائعة',
      accountDeletion: 'حذف الحساب والبيانات',
      rightsReserved: '© 2026 ريمو سكان (Remo Scan) · الجزائر'
    }
  },

  en: {
    nav: {
      independence: 'Independence',
      food: 'Food',
      cosmetics: 'Cosmetics',
      support: 'Support',
      download: 'Download',
      menuClose: 'Close menu',
      menuOpen: 'Open menu',
      backHome: 'Back to Home'
    },
    hero: {
      eyebrow: 'Algerian Products · 100% Free',
      titleLine1: 'Eat better,',
      titleLine2: 'scan by scan.',
      lead: 'One barcode, two seconds: you know exactly what is inside the product in your hand. For food and cosmetics truly found on Algerian store shelves.',
      ctaDownload: 'Download on iOS',
      ctaPlayStore: 'Google Play',
      comingSoon: 'Coming Soon',
      ctaIndependence: 'Our independence',
      stat1Number: 'A → E',
      stat1Label: 'Score per product',
      stat2Number: '2 s',
      stat2Label: 'To read any label',
      stat3Number: '0 DZD',
      stat3Label: 'Always free',
      noteScoreTitle: 'Average score',
      noteFastTitle: 'and it’s scanned'
    },
    ticker: [
      'Hidden sugars',
      'E-number additives',
      'Palm oil',
      'Endocrine disruptors',
      'Arabic food labels'
    ],
    independence: {
      eyebrow: 'Our Promise',
      titleMain: 'No brand can ever',
      titleEm: 'buy its rating.',
      lead: 'The score is derived 100% scientifically from product composition. Here are our three unbreakable rules.',
      principles: [
        { number: '01', title: 'The same standard for all', text: 'Global giants or local producers: identical criteria, identical calculation, zero exceptions.' },
        { number: '02', title: 'Zero sponsored products', text: 'Nothing for sale in our results: the app analyzes the real label, never an ad campaign.' },
        { number: '03', title: 'An open collaborative database', text: 'Enriched continuously by users: any missing product can be contributed in 30 seconds.' }
      ]
    },
    food: {
      eyebrow: 'Food & Nutrition',
      titleMain: 'Supermarket shelves become',
      titleEm: 'crystal clear.',
      lead: 'A rating out of 100, followed by a line-by-line breakdown: sugars, salt, fats, and additives. Everything explained simply without medical jargon.',
      features: [
        'Clear A to E Nutri-score',
        'Every ingredient alert explained',
        'Truly authentic local products'
      ],
      productName: 'Soummam Fort',
      productScore: 'Good · 62/100',
      signalAdditives: '0 declared additives',
      signalFat: 'Low in saturated fat (1g)',
      signalCalories: 'Low in calories (76 kcal)'
    },
    cosmetics: {
      eyebrow: 'Cosmetics',
      titleMain: 'Your bathroom cabinet',
      titleEm: 'gets scanned too.',
      lead: 'With one tap, scan complex INCI lists for shampoos, moisturizers, and deodorants. Problematic ingredients are highlighted with scientific clarity.',
      productName: 'Family Shampoo',
      productScore: 'Mediocre · 48/100',
      risks: [
        ['Endocrine disruptor', '1', 'red'],
        ['Irritating ingredients', '3', 'orange'],
        ['Identified allergens', '8', 'orange']
      ]
    },
    alternatives: {
      eyebrow: 'Healthier Alternatives',
      titleMain: 'Low score?',
      titleEm: 'Here is what to pick.',
      lead: 'Remo Scan doesn’t just point out flaws: it suggests better-composed, healthier alternatives found right in the same aisle.',
      item1From: 'Ramy Orange',
      item1FromScore: '28',
      item1To: 'Rouiba Excellence',
      item1ToScore: '86',
      item2From: 'Danette Chocolate',
      item2FromScore: '24',
      item2To: 'Plain Yogurt',
      item2ToScore: '88',
      badLabel: 'Poor',
      goodLabel: 'Excellent'
    },
    progress: {
      eyebrow: 'Your Grocery Report',
      titleMain: 'Your shopping cart,',
      titleEm: 'month after month.',
      lead: 'Every scan organizes itself into your log. Your monthly report tracks your score progression and surfaces the additives recurring in your basket.',
      metric1Number: '58',
      metric1Label: 'average score',
      metric2Number: '+4',
      metric2Label: 'vs last month',
      metric3Number: '28',
      metric3Label: 'products scanned'
    },
    download: {
      eyebrow: 'Available Now Free',
      titleMain: 'Download on',
      titleSub: 'App Store or iOS.',
      lead: 'Scan and decode product labels in seconds. Available free for iPhone and iPad with zero ads.',
      storeSubtitle: 'Download on',
      storeTitle: 'App Store · iOS',
      playStoreSubtitle: 'Coming soon on',
      playStoreTitle: 'Google Play · Android',
      comingSoon: 'Coming Soon'
    },
    support: {
      eyebrow: 'Help & FAQ',
      titleMain: 'Remo Scan',
      titleEm: 'Support',
      lead: 'Need help with Remo Scan? We are here to assist you.',
      contactTitle: 'Contact Us',
      contactText: 'For any question, technical issue, suggestion, or request regarding Remo Scan:',
      contactSub: 'Response within 24 to 48 business hours.',
      viewHelpCenter: 'Visit Full Help Center',
      faqTitle: 'Frequently Asked Questions',
      faqList: [
        {
          q: 'How do I scan a product?',
          a: 'Open Remo Scan, tap "Scan" and point your camera at the barcode on the packaging.'
        },
        {
          q: 'Why is a product not recognized?',
          a: 'Some items may not yet exist in our database. It is continuously enriched by our community and team.'
        },
        {
          q: 'How is the score calculated?',
          a: 'Remo Scan analyzes available nutritional facts and ingredient lists to provide an objective score from A to E.'
        },
        {
          q: 'How can I change my dietary profile?',
          a: 'Go to your Profile then "Health Profile" to update your dietary preferences, allergies, and custom alerts.'
        },
        {
          q: 'How do I delete my account?',
          a: 'Directly in the app: Profile > Settings > Delete Account, or email us at remoscansupport@gmail.com.'
        }
      ],
      privacyLink: 'Privacy Policy',
      termsLink: 'Terms of Service',
      appVersion: 'Remo Scan — Version 1.0.0'
    },
    footer: {
      brandDesc: 'Decoding Algerian product labels, one scan at a time.',
      madeIn: 'Designed in Algiers, for Algerian supermarket aisles.',
      projectTitle: 'Project',
      supportTitle: 'Support',
      legalTitle: 'Legal Documents',
      contactEmail: 'Email support',
      faq: 'FAQ',
      accountDeletion: 'Account deletion',
      rightsReserved: '© 2026 Remo Scan · Algiers'
    }
  }
}
