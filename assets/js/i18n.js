/*
 * AQLYTH — Internationalization (i18n)
 * Vanilla JavaScript. No external dependencies.
 *
 * Translates UI text using `data-i18n` attributes:
 *   [data-i18n="key"]           -> textContent
 *   [data-i18n-html="key"]      -> innerHTML
 *   [data-i18n-placeholder]     -> placeholder attribute
 *   [data-i18n-attr="title"]    -> title attribute
 *
 * Also updates <title>, <meta name="description"> and Open Graph tags
 * based on `data-page` on <html>.
 *
 * Language preference is saved in localStorage under 'aqlyth-lang'.
 */

window.aqlyth = window.aqlyth || {};

aqlyth.i18n = (function () {
  'use strict';

  var STORAGE_KEY = 'aqlyth-lang';
  var DEFAULT_LANG = 'en';
  var SUPPORTED = ['en', 'ar'];

  var translations = {
    en: {
      // Navigation
      nav: {
        home: 'Home',
        products: 'Products',
        about: 'About',
        contact: 'Contact'
      },
      // Language / theme controls
      lang: {
        switcher: 'English'
      },
      theme: {
        light: 'Light',
        dark: 'Dark',
        system: 'System'
      },
      // Hero
      hero: {
        heading: 'Thoughtful Software.<br>Practical Solutions.',
        description: 'We build practical digital products designed to make everyday experiences simpler, smoother, and more useful.',
        explore: 'Explore Our Products',
        about: 'About AQLYTH'
      },
      // Products section (homepage)
      products: {
        title: 'Our Products',
        intro: 'Current products from AQLYTH.'
      },
      vidia: {
        category: 'Android Video Player',
        title: 'Vidia',
        description: 'A simple and smooth video viewing experience.'
      },
      workmimo: {
        category: 'Work Journal & Productivity',
        title: 'WorkMimo',
        description: 'A practical work journal designed to help organize daily work, hours, income, and expenses.'
      },
      // Common links
      links: {
        productPage: 'Product page',
        privacy: 'Privacy Policy',
        ads: 'Ads Information',
        back: 'Back to AQLYTH'
      },
      // Our Approach
      approach: {
        title: 'Our Approach',
        intro: 'The principles that guide how we build.',
        simplicity: {
          title: 'Simplicity',
          description: 'We remove what is not needed, so each product stays clear, focused, and easy to use.'
        },
        usability: {
          title: 'Usability',
          description: 'Interfaces are built around real tasks, with clear hierarchy and controls that behave as expected.'
        },
        reliability: {
          title: 'Reliability',
          description: 'Software should work consistently, perform well, and respect your device and data.'
        },
        thoughtful: {
          title: 'Thoughtful Design',
          description: 'Every detail — from spacing to typography — is considered to support clarity and comfort.'
        }
      },
      // About
      about: {
        title: 'About AQLYTH',
        intro: 'AQLYTH is an independent software brand focused on developing practical digital products and applications, with an emphasis on simplicity, usability, reliability, and thoughtful design.',
        body: 'Our work spans Android applications, web products, digital tools, and other software solutions — built to serve real needs, not trends. The brand identity is designed to scale beyond any single application or individual.'
      },
      // Contact
      contact: {
        title: 'Contact',
        intro: 'Have a question, feedback, or an idea? Get in touch.',
        emailLabel: 'Email us',
        email: 'achraf_ayaou@outlook.com'
      },
      // Footer
      footer: {
        description: 'AQLYTH is an independent software brand developing practical digital products with an emphasis on simplicity, usability, reliability, and thoughtful design.',
        brand: 'Brand',
        products: 'Products',
        legal: 'Legal',
        copyright: '\u00A9 2026 AQLYTH. All rights reserved.'
      },
      // Draft pages
      draft: {
        title: 'Draft \u2014 Under Review',
        description: 'This page is a draft. Its content requires review and approval before publication.'
      },
      // 404
      notfound: {
        title: 'Page Not Found',
        description: 'The page you are looking for does not exist.',
        link: 'Return to homepage'
      },
      // Meta tags per page (keyed by data-page)
      meta: {
        title: {
          home: 'AQLYTH \u2014 Thoughtful Software. Practical Solutions.',
          about: 'About AQLYTH \u2014 Independent Software Brand',
          contact: 'Contact AQLYTH',
          privacy: 'Privacy Policy \u2014 Vidia',
          apps: 'Products \u2014 AQLYTH',
          vidia: 'Vidia \u2014 AQLYTH',
          workmimo: 'WorkMimo \u2014 AQLYTH',
          'ads-vidia': 'Ads Information \u2014 Vidia',
          'ads-workmimo': 'Ads Information \u2014 WorkMimo',
          'privacy-workmimo': 'Privacy Policy (Draft) \u2014 WorkMimo',
          '404': 'Page Not Found \u2014 AQLYTH'
        },
        desc: {
          home: 'Independent software brand developing practical digital products and applications, with an emphasis on simplicity, usability, reliability, and thoughtful design.',
          about: 'Learn about AQLYTH, an independent software brand focused on simplicity, usability, reliability, and thoughtful design.',
          contact: 'Get in touch with AQLYTH.',
          privacy: 'Privacy Policy for Vidia, a simple video viewing application designed to provide a clean and smooth viewing experience on Android devices.',
          apps: 'Current products from AQLYTH: Vidia and WorkMimo.',
          vidia: 'Vidia is a simple video viewing application designed to provide a clean and smooth viewing experience on Android devices.',
          workmimo: 'WorkMimo is a practical work journal designed to help organize daily work, hours, income, and expenses.',
          'ads-vidia': 'Information about advertising in Vidia.',
          'ads-workmimo': 'Ads information for WorkMimo (pending).',
          'privacy-workmimo': 'Draft privacy policy for WorkMimo \u2014 pending review.',
          '404': 'The page you are looking for does not exist.'
        }
      }
    },
    ar: {
      // Navigation
      nav: {
        home: 'الرئيسية',
        products: 'المنتجات',
        about: 'معلومات',
        contact: 'اتصل بنا'
      },
      // Language / theme controls
      lang: {
        switcher: 'العربية'
      },
      theme: {
        light: 'فاتح',
        dark: 'داكن',
        system: 'النظام'
      },
      // Hero
      hero: {
        heading: 'برمجيات مدروسة.<br>حلول عملية.',
        description: 'ننشئ منتجات رقمية عملية مصممة لجعل التجارب اليومية أكثر بساطة وسلاسة وفائدة.',
        explore: 'استكشف منتجاتنا',
        about: 'عن AQLYTH'
      },
      // Products section (homepage)
      products: {
        title: 'منتجاتنا',
        intro: 'المنتجات الحالية من AQLYTH.'
      },
      vidia: {
        category: 'مشغل فيديو لنظام أندرويد',
        title: 'فيديا',
        description: 'تجربة مشاهدة فيديو بسيطة وسلسة.'
      },
      workmimo: {
        category: 'مجلة عمل وإنتاجية',
        title: 'WorkMimo',
        description: 'مجلة عمل عملية مصممة لمساعدتك على تنظيم العمل اليومي، والساعات، والدخل، والمصروفات.'
      },
      // Common links
      links: {
        productPage: 'صفحة المنتج',
        privacy: 'سياسة الخصوصية',
        ads: 'معلومات الإعلانات',
        back: 'العودة إلى AQLYTH'
      },
      // Our Approach
      approach: {
        title: 'نهجنا',
        intro: 'المبادئ التي توجه طريقة عملنا.',
        simplicity: {
          title: 'البساطة',
          description: 'نزيل ما ليس ضروريا، ليظل كل منتج واضحا ومركزا وسهل الاستخدام.'
        },
        usability: {
          title: 'سهولة الاستخدام',
          description: 'تُبنى واجهات المستخدم حول مهام حقيقية، مع تسلسل هرمي واضح وعناصر تحكم تعمل كما هو متوقع.'
        },
        reliability: {
          title: 'الموثوقية',
          description: 'يجب أن يعمل البرنامج بشكل متسق، وأن يؤدي بشكل جيد، وأن يحترم جهازك وبياناتك.'
        },
        thoughtful: {
          title: 'التصميم المدروس',
          description: 'يُؤخذ كل تفصيل — من المسافات إلى الطباعة — في الاعتبار لدعم الوضوح والراحة.'
        }
      },
      // About
      about: {
        title: 'عن AQLYTH',
        intro: 'نيفو لابس هي علامة تجارية مستقلة للبرمجيات تركز على تطوير منتجات وتطبيقات رقمية عملية، مع التركيز على البساطة، وسهولة الاستخدام، والموثوقية، والتصميم المدروس.',
        body: 'يشمل عملنا تطبيقات أندرويد، ومنتجات الويب، والأدوات الرقمية، وحلول برمجية أخرى — مبنية لتلبية احتياجات حقيقية، وليس صيحات عابرة. تم تصميم الهوية التجارية لتتجاوز أي تطبيق فردي أو شخص بعينه.'
      },
      // Contact
      contact: {
        title: 'اتصل بنا',
        intro: 'لديك سؤال، أو ملاحظات، أو فكرة؟ تواصل معنا.',
        emailLabel: 'راسلنا عبر البريد الإلكتروني',
        email: 'achraf_ayaou@outlook.com'
      },
      // Footer
      footer: {
        description: 'نيفو لابس هي علامة تجارية مستقلة للبرمجيات تطور منتجات رقمية عملية، مع التركيز على البساطة، وسهولة الاستخدام، والموثوقية، والتصميم المدروس.',
        brand: 'العلامة التجارية',
        products: 'المنتجات',
        legal: 'قانوني',
        copyright: 'جميع الحقوق محفوظة لـ AQLYTH. 2026'
      },
      // Draft pages
      draft: {
        title: 'مسودة \u2014 قيد المراجعة',
        description: 'هذه الصفحة مسودة. يتطلب محتواها المراجعة والموافقة قبل النشر.'
      },
      // 404
      notfound: {
        title: 'الصفحة غير موجودة',
        description: 'الصفحة التي تبحث عنها غير موجودة.',
        link: 'العودة إلى الصفحة الرئيسية'
      },
      // Meta tags per page (keyed by data-page)
      meta: {
        title: {
          home: 'AQLYTH \u2014 برمجيات مدروسة. حلول عملية.',
          about: 'عن AQLYTH \u2014 علامة تجارية مستقلة للبرمجيات',
          contact: 'اتصل بـ AQLYTH',
          privacy: 'سياسة الخصوصية \u2014 فيديا',
          apps: 'منتجاتنا \u2014 AQLYTH',
          vidia: 'فيديا \u2014 AQLYTH',
          workmimo: 'WorkMimo \u2014 AQLYTH',
          'ads-vidia': 'معلومات الإعلانات \u2014 فيديا',
          'ads-workmimo': 'معلومات الإعلانات \u2014 WorkMimo',
          'privacy-workmimo': 'سياسة الخصوصية (مسودة) \u2014 WorkMimo',
          '404': 'الصفحة غير موجودة \u2014 AQLYTH'
        },
        desc: {
          home: 'علامة تجارية مستقلة للبرمجيات تطور منتجات وتطبيقات رقمية عملية، مع التركيز على البساطة، وسهولة الاستخدام، والموثوقية، والتصميم المدروس.',
          about: 'تعرف على AQLYTH، علامة تجارية مستقلة للبرمجيات تركز على البساطة، وسهولة الاستخدام، والموثوقية، والتصميم المدروس.',
          contact: 'تواصل مع AQLYTH.',
          privacy: 'سياسة خصوصية تطبيق فيديا، وهو تطبيق مشاهدة فيديو بسيط مصمم لتوفير تجربة مشاهدة نظيفة وسلسة على أجهزة أندرويد.',
          apps: 'المنتجات الحالية من AQLYTH: فيديا و WorkMimo.',
          vidia: 'فيديا هو تطبيق مشاهدة فيديو بسيط مصمم لتوفير تجربة مشاهدة نظيفة وسلسة على أجهزة أندرويد.',
          workmimo: 'WorkMimo هي مجلة عمل عملية مصممة لمساعدتك على تنظيم العمل اليومي، والساعات، والدخل، والمصروفات.',
          'ads-vidia': 'معلومات عن الإعلانات في تطبيق فيديا.',
          'ads-workmimo': 'معلومات الإعلانات لـ WorkMimo (قيد الانتظار).',
          'privacy-workmimo': 'مسودة سياسة الخصوصية لـ WorkMimo \u2014 قيد المراجعة.',
          '404': 'الصفحة التي تبحث عنها غير موجودة.'
        }
      }
    }
  };

  var currentLang = DEFAULT_LANG;

  function get(lang, key) {
    var keys = key.split('.');
    var obj = translations[lang];
    for (var i = 0; i < keys.length; i += 1) {
      if (!obj || typeof obj[keys[i]] === 'undefined') {
        return undefined;
      }
      obj = obj[keys[i]];
    }
    return obj;
  }

  function setAttr(el, attr, value) {
    if (attr === 'content') {
      el.setAttribute('content', value);
    } else {
      el.setAttribute(attr, value);
    }
  }

  function apply() {
    var html = document.documentElement;
    var isRTL = currentLang === 'ar';

    html.lang = currentLang;
    html.dir = isRTL ? 'rtl' : 'ltr';

    // Page title
    var page = html.getAttribute('data-page') || '';
    var titleKey = 'meta.title.' + page;
    var title = get(currentLang, titleKey);
    if (title) {
      document.title = title;
    }

    // Meta description
    var metaDesc = document.querySelector('meta[name="description"]');
    var desc = get(currentLang, 'meta.desc.' + page);
    if (metaDesc && desc) {
      metaDesc.setAttribute('content', desc);
    }

    // Open Graph title / description
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && title) {
      ogTitle.setAttribute('content', title);
    }
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && desc) {
      ogDesc.setAttribute('content', desc);
    }

    // Translated elements
    var nodes = document.querySelectorAll(
      '[data-i18n], [data-i18n-html], [data-i18n-placeholder], [data-i18n-attr]'
    );
    nodes.forEach(function (el) {
      if (el.hasAttribute('data-i18n-html')) {
        var htmlVal = get(currentLang, el.getAttribute('data-i18n-html'));
        if (htmlVal !== undefined) {
          el.innerHTML = htmlVal;
        }
        return;
      }
      if (el.hasAttribute('data-i18n-placeholder')) {
        var ph = get(currentLang, el.getAttribute('data-i18n-placeholder'));
        if (ph !== undefined) {
          el.placeholder = ph;
        }
        return;
      }
      if (el.hasAttribute('data-i18n-attr')) {
        var attr = el.getAttribute('data-i18n-attr');
        var val = get(currentLang, el.getAttribute('data-i18n-attr'));
        if (val !== undefined) {
          setAttr(el, attr, val);
        }
        return;
      }
      var val = get(currentLang, el.getAttribute('data-i18n'));
      if (val !== undefined) {
        el.textContent = val;
      }
    });

    // Persist preference
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (e) {
      // localStorage unavailable; ignore
    }
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) {
      return;
    }
    currentLang = lang;
    apply();
  }

  function init() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      saved = null;
    }
    if (saved && SUPPORTED.indexOf(saved) !== -1) {
      currentLang = saved;
    }
    apply();
  }

  return {
    init: init,
    setLang: setLang,
    get: get,
    currentLang: function () {
      return currentLang;
    }
  };
})();
