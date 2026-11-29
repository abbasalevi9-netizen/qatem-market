export type AppLanguage = "ar" | "tr";

const ar = {
  // =========================
  // القائمة الرئيسية
  // =========================
  "nav.home": "الرئيسية",
  "nav.products": "المنتجات",
  "nav.stores": "المتاجر",
  "nav.categories": "التصنيفات",
  "nav.broker": "خدمة الوسيط",
  "nav.registerStore": "سجّل متجرك",
  "nav.switchToTurkish": "🇹🇷 Türkçe",
  "nav.switchToArabic": "🇸🇾 العربية",

  // =========================
  // الواجهة الرئيسية
  // =========================
  "hero.badge": "بوابتك إلى سوق القتم",
  "hero.titleFirst": "سوق الجملة،",
  "hero.titleSecond": "أصبح أقرب.",
  "hero.description":
    "منصة تجمع التجار والمنتجات والمتاجر في سوق القتم. اكتشف المنتجات، تواصل مع أصحاب المتاجر، وابحث عن فرص تجارية جديدة من مكان واحد.",
  "hero.searchPlaceholder": "ابحث عن منتج أو متجر أو تصنيف...",
  "hero.searchAria": "البحث في السوق",
  "hero.searchButton": "بحث",
  "hero.discoverProducts": "اكتشف المنتجات ←",
  "hero.browseStores": "تصفح المتاجر",
  "hero.multipleStores": "متاجر متعددة",
  "hero.discoverTraders": "اكتشف التجار",
  "hero.variedProducts": "منتجات متنوعة",
  "hero.wholesaleOptions": "خيارات بالجملة",
  "hero.bilingualPlatform": "منصة بلغتين",
  "hero.discoverMarket": "اكتشف السوق",
  "hero.products": "منتجات،",
  "hero.traders": " تجار",
  "hero.newOpportunities": "وفرص جديدة",
  "hero.singleMarket": "سوق واحد",
  "hero.diverseOptions": "خيارات متنوعة",

  // =========================
  // التصنيفات
  // =========================
  "categories.sectionLabel": "تصفح السوق",
  "categories.title": "تسوق حسب التصنيف",
  "categories.description":
    "اختر التصنيف الذي تبحث عنه واكتشف المنتجات المتاحة.",
  "categories.allProducts": "جميع المنتجات ←",
  "categories.browseProducts": "تصفح المنتجات ←",

  "category.clothing": "الملابس",
  "category.clothingDescription": "ملابس متنوعة بالجملة",
  "category.bags": "الحقائب",
  "category.bagsDescription": "حقائب وشنط",
  "category.shoes": "الأحذية",
  "category.shoesDescription": "أحذية لجميع الأنواع",
  "category.accessories": "الإكسسوارات",
  "category.accessoriesDescription": "إكسسوارات متنوعة",
  "category.home": "المنزل",
  "category.homeDescription": "مستلزمات المنزل",
  "category.electronics": "الإلكترونيات",
  "category.electronicsDescription": "أجهزة وإلكترونيات",
  "category.beauty": "العناية والتجميل",
  "category.beautyDescription": "منتجات العناية",
  "category.other": "منتجات متنوعة",
  "category.otherDescription": "اكتشف المزيد",

  // =========================
  // المنتجات
  // =========================
  "products.sectionLabel": "اكتشف المنتجات",
  "products.title": "منتجات التجار",
  "products.categoryTitle": "منتجات {category}",
  "products.description": "تصفح المنتجات الحقيقية المعروضة من متاجر سوق القتم.",
  "products.allProducts": "جميع المنتجات ←",
  "products.discoverStores": "اكتشف المتاجر ←",
  "products.loading": "جارٍ تحميل المنتجات...",
  "products.loadError": "تعذر تحميل المنتجات حالياً.",
  "products.retry": "إعادة المحاولة",
  "products.emptyTitle": "لا توجد منتجات في هذا التصنيف حالياً",
  "products.emptyDescription": "ستظهر المنتجات هنا عندما يضيف التجار منتجاتهم.",
  "products.showAll": "عرض جميع المنتجات",
  "products.available": "متوفر",
  "products.outOfStock": "نفذت الكمية",
  "products.store": "المتجر:",
  "products.quantity": "الكمية المتوفرة: {count}",
  "products.details": "عرض تفاصيل المنتج ←",
  "products.ariaDetails": "عرض تفاصيل {name}",

  // =========================
  // المتاجر
  // =========================
  "stores.sectionLabel": "دليل التجار",
  "stores.title": "اكتشف متاجر سوق القتم",
  "stores.description": "تصفح المتاجر واكتشف منتجات التجار وتواصل معهم مباشرة.",
  "stores.register": "سجّل متجرك ←",
  "stores.loading": "جارٍ تحميل المتاجر...",
  "stores.loadError": "تعذر تحميل المتاجر حالياً.",
  "stores.retry": "إعادة المحاولة",
  "stores.emptyTitle": "لا توجد متاجر معتمدة حالياً",
  "stores.emptyDescription":
    "ستظهر المتاجر هنا بعد موافقة الإدارة على طلبات التسجيل.",
  "stores.approved": "متجر معتمد ✓",
  "stores.discoverProducts": "اكتشف منتجات المتجر",
  "stores.visit": "زيارة المتجر ←",
  "stores.ariaVisit": "زيارة متجر {name}",

  // =========================
  // صفحة المتجر
  // =========================
  "store.loading": "جارٍ تحميل المتجر...",
  "store.unavailable": "المتجر غير متاح",
  "store.notFound": "هذا المتجر غير موجود أو لم تتم الموافقة عليه بعد.",
  "store.backToMarket": "العودة إلى السوق",
  "store.approved": "متجر معتمد",
  "store.contactWhatsApp": "تواصل عبر واتساب",
  "store.phoneUnavailable": "رقم التواصل غير متاح",
  "store.sectionLabel": "تسوق من المتجر",
  "store.productsTitle": "منتجات {name}",
  "store.productsDescription": "اكتشف جميع المنتجات المعروضة من هذا المتجر.",
  "store.productCount": "{count} منتجات",
  "store.productsError": "تعذر تحميل منتجات المتجر حالياً.",
  "store.emptyTitle": "لا توجد منتجات حالياً",
  "store.emptyDescription": "سيضيف التاجر منتجاته قريباً.",
  "store.discoverOtherStores": "اكتشف متاجر أخرى ←",
  "store.whatsAppMessage":
    "مرحباً، رأيت متجرك {name} على QATEM MARKET وأرغب بالاستفسار عن المنتجات.",

  // =========================
  // صفحة تفاصيل المنتج
  // =========================
  "product.loading": "جارٍ تحميل المنتج...",
  "product.unavailable": "المنتج غير متاح",
  "product.notFound": "هذا المنتج غير موجود أو غير متاح حالياً.",
  "product.storeError": "تعذر تحميل معلومات المتجر.",
  "product.home": "الرئيسية",
  "product.stockAvailable": "متوفر — الكمية: {count}",
  "product.stockEmpty": "نفذت الكمية",
  "product.descriptionTitle": "تفاصيل المنتج",
  "product.noDescription": "لم يضف التاجر وصفاً لهذا المنتج بعد.",
  "product.seller": "البائع",
  "product.visitStore": "زيارة المتجر ←",
  "product.contactWhatsApp": "تواصل مع التاجر عبر واتساب",
  "product.phoneUnavailable": "رقم التواصل غير متاح حالياً.",
  "product.whatsAppMessage":
    "مرحباً، رأيت منتج {product} في متجر {store} على QATEM MARKET وأرغب بالاستفسار عنه.",
  "product.discoverOther": "اكتشف منتجات أخرى ←",

  // =========================
  // خدمة الوسيط
  // =========================
  "broker.badge": "خدمة الوسيط والترجمة",
  "broker.titleFirst": "لا تدع اللغة",
  "broker.titleHighlight": " تمنعك من التجارة.",
  "broker.description":
    "تريد شراء منتج من أحد تجار سوق القتم ولكن لا تستطيع التواصل باللغة التركية؟ خدمة الوسيط تساعدك في ترجمة الاستفسارات وتسهيل التواصل بينك وبين التاجر.",
  "broker.requestHelp": "اطلب مساعدة الوسيط ←",
  "broker.browseStores": "تصفح المتاجر",
  "broker.note": "الخدمة مخصصة لتسهيل التواصل بين المشترين والتجار.",
  "broker.communicateInYourLanguage": "تواصل بلغتك",
  "broker.languageDescription":
    "نساعدك على تجاوز حاجز اللغة أثناء البحث والشراء.",
  "broker.service1Title": "إرسال الاستفسار",
  "broker.service1Description":
    "أخبرنا عن المنتج أو المتجر الذي تريد الاستفسار عنه.",
  "broker.service2Title": "الترجمة والتوضيح",
  "broker.service2Description":
    "نساعدك على ترجمة طلبك وفهم رد التاجر باللغة المناسبة.",
  "broker.service3Title": "التواصل مع التاجر",
  "broker.service3Description":
    "نسهّل التواصل بينك وبين التاجر لمتابعة تفاصيل الطلب.",
  "broker.whatsAppMessage":
    "مرحباً، أريد الاستعانة بخدمة الوسيط في QATEM MARKET. أرجو مساعدتي في التواصل مع التاجر والترجمة.",

  // =========================
  // صفحة البحث
  // =========================
  "search.backToMarket": "العودة إلى السوق ←",
  "search.title": "البحث في سوق القتم",
  "search.resultsFor": "نتائج البحث عن:",
  "search.noQuery": "لم تدخل كلمة بحث",
  "search.placeholder": "ابحث بالعربية أو التركية...",
  "search.submit": "بحث",
  "search.languageHint": "يمكنك البحث بالعربية أو Türkçe.",
  "search.loading": "جارٍ البحث في المنتجات والمتاجر...",
  "search.error": "تعذر تنفيذ البحث حالياً. حاول مرة أخرى.",
  "search.enterTitle": "أدخل كلمة البحث",
  "search.noResultsTitle": "لم نعثر على نتائج",
  "search.noResultsDescription": "جرّب اسماً آخر أو كلمة بحث مختلفة.",
  "search.storesLabel": "دليل التجار",
  "search.storesTitle": "المتاجر المطابقة",
  "search.storeCount": "{count} متجر",
  "search.visitStore": "زيارة المتجر ←",
  "search.productsLabel": "اكتشف المنتجات",
  "search.productsTitle": "المنتجات المطابقة",
  "search.productCount": "{count} منتج",
  "search.storePrefix": "المتجر:",
  "search.productDetails": "تفاصيل المنتج ←",
  "search.footer": "جميع الحقوق محفوظة.",
  "search.loadingFallback": "جارٍ تجهيز البحث...",

  // =========================
  // تسجيل التاجر
  // =========================
  "merchantRegister.title": "أنشئ حساب التاجر",
  "merchantRegister.description":
    "انضم إلى QATEM MARKET وجهّز متجرك الإلكتروني.",
  "merchantRegister.name": "الاسم الكامل",
  "merchantRegister.namePlaceholder": "أدخل اسمك الكامل",
  "merchantRegister.email": "البريد الإلكتروني",
  "merchantRegister.emailPlaceholder": "example@email.com",
  "merchantRegister.password": "كلمة المرور",
  "merchantRegister.passwordPlaceholder": "8 أحرف على الأقل",
  "merchantRegister.confirmPassword": "تأكيد كلمة المرور",
  "merchantRegister.confirmPasswordPlaceholder": "أعد كتابة كلمة المرور",
  "merchantRegister.submit": "إنشاء حساب التاجر",
  "merchantRegister.loading": "جارٍ إنشاء الحساب...",
  "merchantRegister.passwordTooShort":
    "كلمة المرور يجب أن تكون 8 أحرف على الأقل.",
  "merchantRegister.passwordMismatch": "كلمتا المرور غير متطابقتين.",
  "merchantRegister.success": "تم إنشاء الحساب بنجاح.",
  "merchantRegister.confirmEmail":
    "تم إنشاء الحساب. تحقق من بريدك الإلكتروني لتأكيد التسجيل.",
  "merchantRegister.errorPrefix": "سبب فشل التسجيل: ",
  "merchantRegister.unknownError": "خطأ غير معروف",
  "merchantRegister.backHome": "العودة إلى الصفحة الرئيسية",

  // =========================
  // دخول التاجر
  // =========================
  "merchantLogin.title": "دخول التاجر",
  "merchantLogin.description": "سجّل الدخول للوصول إلى متجرك وإدارته.",
  "merchantLogin.email": "البريد الإلكتروني",
  "merchantLogin.emailPlaceholder": "أدخل بريدك الإلكتروني",
  "merchantLogin.password": "كلمة المرور",
  "merchantLogin.passwordPlaceholder": "أدخل كلمة المرور",
  "merchantLogin.submit": "تسجيل الدخول",
  "merchantLogin.loading": "جارٍ تسجيل الدخول...",
  "merchantLogin.error": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  "merchantLogin.noAccount": "ليس لديك حساب؟",
  "merchantLogin.createAccount": "أنشئ حساب تاجر",
  "merchantLogin.backHome": "العودة إلى الصفحة الرئيسية",

  // =========================
  // صفحة حساب التاجر وطلب المتجر
  // =========================
  "merchantPage.loadError": "تعذر تحميل بيانات متجرك. حاول تحديث الصفحة.",
  "merchantPage.sessionExpired":
    "انتهت جلسة تسجيل الدخول. سجّل الدخول مرة أخرى.",
  "merchantPage.existingApplication": "لديك طلب متجر مسجل بالفعل.",
  "merchantPage.submitSuccess":
    "تم إرسال طلب متجرك بنجاح، وهو الآن قيد مراجعة الإدارة.",
  "merchantPage.submitError": "تعذر إرسال الطلب. حاول مرة أخرى.",
  "merchantPage.logout": "تسجيل الخروج",
  "merchantPage.authChecking": "جارٍ التحقق من حسابك...",
  "merchantPage.loginFirst": "سجّل الدخول أولاً",
  "merchantPage.loginRequired":
    "تحتاج إلى حساب تاجر مسجل الدخول حتى تتمكن من إضافة متجرك.",
  "merchantPage.createAccount": "إنشاء حساب تاجر",
  "merchantPage.dashboardTitle": "لوحة متجرك في QATEM MARKET",
  "merchantPage.approved": "تمت الموافقة على متجرك",
  "merchantPage.rejected": "تم رفض الطلب",
  "merchantPage.pending": "طلبك قيد المراجعة",
  "merchantPage.owner": "صاحب المتجر:",
  "merchantPage.category": "التخصص:",
  "merchantPage.phone": "رقم التواصل:",
  "merchantPage.city": "الموقع:",
  "merchantPage.approvedMessage":
    "تم اعتماد متجرك. يمكنك الآن الدخول إلى لوحة التحكم وإدارة منتجاتك.",
  "merchantPage.rejectedMessage":
    "يمكنك التواصل مع إدارة المنصة لمعرفة تفاصيل القرار.",
  "merchantPage.pendingMessage":
    "ستتمكن من إدارة متجرك وإضافة المنتجات بعد موافقة الإدارة.",
  "merchantPage.accountConnected": "حساب التاجر متصل",
  "merchantPage.registerTitle": "سجّل متجرك معنا",
  "merchantPage.registerDescription":
    "بيانات متجرك سترتبط بحسابك الشخصي ولن يستطيع تاجر آخر تعديلها.",
  "merchantPage.storeName": "اسم المتجر",
  "merchantPage.storeNamePlaceholder": "أدخل اسم المتجر",
  "merchantPage.ownerName": "اسم صاحب المتجر",
  "merchantPage.ownerNamePlaceholder": "أدخل اسم التاجر",
  "merchantPage.storeCategory": "تخصص المتجر",
  "merchantPage.chooseCategory": "اختر تخصص المتجر",
  "merchantPage.phoneField": "رقم الهاتف أو واتساب",
  "merchantPage.phonePlaceholder": "مثلاً: 05XXXXXXXXX",
  "merchantPage.cityField": "المدينة أو المنطقة",
  "merchantPage.cityPlaceholder": "أدخل موقع المتجر",
  "merchantPage.submit": "إرسال بيانات المتجر",
  "merchantPage.submitting": "جارٍ إرسال الطلب...",
  "merchantPage.footer": "سوق الجملة أصبح أقرب.",

  // =========================
  // لوحة تحكم التاجر
  // =========================
  "merchantDashboard.loading": "جارٍ تحميل لوحة متجرك...",
  "merchantDashboard.noStore": "لا يوجد متجر مرتبط بحسابك",
  "merchantDashboard.registerStore": "تسجيل متجري",
  "merchantDashboard.logout": "تسجيل الخروج",
  "merchantDashboard.waitingTitle":
    "ستتمكن من إضافة المنتجات بعد موافقة الإدارة.",
  "merchantDashboard.rejected": "الطلب مرفوض",
  "merchantDashboard.pending": "قيد المراجعة",
  "merchantDashboard.title": "لوحة التاجر",
  "merchantDashboard.viewMarket": "عرض السوق",
  "merchantDashboard.exit": "خروج",
  "merchantDashboard.welcome": "مرحباً بك في متجرك",
  "merchantDashboard.approved": "متجر معتمد ✓",
  "merchantDashboard.totalProducts": "إجمالي المنتجات",
  "merchantDashboard.activeProducts": "المنتجات النشطة",
  "merchantDashboard.storeStatus": "حالة المتجر",
  "merchantDashboard.approvedStatus": "معتمد",
  "merchantDashboard.addProduct": "إضافة منتج جديد",
  "merchantDashboard.addProductDescription":
    "أضف معلومات المنتج وصورته ليظهر في السوق.",
  "merchantDashboard.productName": "اسم المنتج",
  "merchantDashboard.productNamePlaceholder": "مثلاً: قمصان رجالية",
  "merchantDashboard.price": "السعر",
  "merchantDashboard.pricePlaceholder": "أدخل السعر",
  "merchantDashboard.currency": "العملة",
  "merchantDashboard.currencyTRY": "الليرة التركية (TRY)",
  "merchantDashboard.currencyUSD": "الدولار الأمريكي (USD)",
  "merchantDashboard.currencyEUR": "اليورو (EUR)",
  "merchantDashboard.quantity": "الكمية المتوفرة",
  "merchantDashboard.productImage": "صورة المنتج",
  "merchantDashboard.imageRequirements":
    "JPG أو PNG أو WebP — الحد الأقصى 5 ميغابايت.",
  "merchantDashboard.description": "وصف المنتج",
  "merchantDashboard.descriptionPlaceholder": "اكتب تفاصيل المنتج ومواصفاته...",
  "merchantDashboard.addingProduct": "جارٍ إضافة المنتج...",
  "merchantDashboard.addProductButton": "+ إضافة المنتج",
  "merchantDashboard.editMode": "وضع التعديل",
  "merchantDashboard.editProduct": "تعديل: {name}",
  "merchantDashboard.cancel": "إلغاء",
  "merchantDashboard.currentImage": "الصورة الحالية",
  "merchantDashboard.replaceImage": "استبدال الصورة (اختياري)",
  "merchantDashboard.keepCurrentImage":
    "اتركه فارغاً للاحتفاظ بالصورة الحالية. الحد الأقصى 5 ميغابايت.",
  "merchantDashboard.savingChanges": "جارٍ حفظ التعديلات...",
  "merchantDashboard.saveChanges": "حفظ التعديلات",
  "merchantDashboard.myProducts": "منتجات متجري",
  "merchantDashboard.manageProducts":
    "تعديل المنتجات وإظهارها أو إخفاؤها وحذفها.",
  "merchantDashboard.refresh": "تحديث ↻",
  "merchantDashboard.noProducts": "لم تضف أي منتجات بعد",
  "merchantDashboard.active": "نشط",
  "merchantDashboard.hidden": "مخفي",
  "merchantDashboard.noDescription": "لا يوجد وصف للمنتج.",
  "merchantDashboard.quantityValue": "الكمية: {count}",
  "merchantDashboard.edit": "تعديل المنتج",
  "merchantDashboard.hide": "إخفاء",
  "merchantDashboard.show": "إظهار",
  "merchantDashboard.delete": "حذف المنتج",
  "merchantDashboard.confirmDelete": 'هل أنت متأكد من حذف المنتج "{name}"؟',
  "merchantDashboard.sessionExpired":
    "انتهت جلسة الدخول. سجّل الدخول مرة أخرى.",
  "merchantDashboard.invalidProduct": "تحقق من اسم المنتج والسعر والكمية.",
  "merchantDashboard.invalidEdit": "تحقق من بيانات المنتج والسعر والكمية.",
  "merchantDashboard.invalidImageType": "الصيغ المقبولة هي JPG وPNG وWebP فقط.",
  "merchantDashboard.imageTooLarge": "حجم الصورة يجب ألا يتجاوز 5 ميغابايت.",
  "merchantDashboard.addSuccess": "تمت إضافة المنتج بنجاح.",
  "merchantDashboard.addError": "تعذرت إضافة المنتج.",
  "merchantDashboard.updateSuccess": "تم تحديث المنتج بنجاح.",
  "merchantDashboard.updateError": "تعذر تعديل المنتج.",
  "merchantDashboard.statusChangeError": "تعذر تغيير حالة المنتج.",
  "merchantDashboard.statusUpdateSuccess": "تم تحديث حالة المنتج.",
  "merchantDashboard.deleteError": "تعذر حذف المنتج.",
  "merchantDashboard.deleteSuccess": "تم حذف المنتج.",

  // =========================
  // دخول الإدارة
  // =========================
  "adminLogin.title": "إدارة QATEM MARKET",
  "adminLogin.description": "سجّل الدخول للوصول إلى لوحة الإدارة.",
  "adminLogin.email": "البريد الإلكتروني",
  "adminLogin.emailPlaceholder": "أدخل بريدك الإلكتروني",
  "adminLogin.password": "كلمة المرور",
  "adminLogin.passwordPlaceholder": "أدخل كلمة المرور",
  "adminLogin.submit": "تسجيل الدخول",
  "adminLogin.loading": "جارٍ تسجيل الدخول...",
  "adminLogin.error": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  "adminLogin.backHome": "العودة إلى الموقع الرئيسي",

  // =========================
  // لوحة الإدارة
  // =========================
  "admin.loading": "جارٍ تحميل لوحة الإدارة...",
  "admin.roleCheckError":
    "تعذر التحقق من صلاحيات المدير. راجع إعدادات Supabase.",
  "admin.loadApplicationsError": "تعذر تحميل طلبات التجار.",
  "admin.updateStatusError": "لم نتمكن من تحديث حالة الطلب.",
  "admin.forbiddenTitle": "ليس لديك صلاحية الدخول",
  "admin.forbiddenDescription": "هذا الحساب ليس مسجلاً كمدير في QATEM MARKET.",
  "admin.logout": "تسجيل الخروج",
  "admin.title": "لوحة الإدارة",
  "admin.welcome": "أهلاً بك في لوحة الإدارة",
  "admin.description": "إدارة طلبات تسجيل التجار في سوق القتم.",
  "admin.totalApplications": "إجمالي الطلبات",
  "admin.pendingApplications": "طلبات قيد المراجعة",
  "admin.approvedStores": "متاجر تمت الموافقة عليها",
  "admin.applicationsTitle": "طلبات تسجيل المتاجر",
  "admin.refresh": "تحديث القائمة ↻",
  "admin.noApplications": "لا توجد طلبات حتى الآن",
  "admin.statusApproved": "مقبول",
  "admin.statusRejected": "مرفوض",
  "admin.statusPending": "قيد المراجعة",
  "admin.owner": "صاحب المتجر:",
  "admin.category": "التخصص:",
  "admin.phone": "الهاتف:",
  "admin.city": "الموقع:",
  "admin.approve": "موافقة على المتجر",
  "admin.reject": "رفض الطلب",

  // =========================
  // التذييل
  // =========================
  "footer.description":
    "منصة تجمع تجار الجملة والمنتجات وتسهّل الوصول إلى الأسواق والتواصل مع التجار.",
  "footer.quickLinks": "روابط سريعة",
  "footer.services": "خدماتنا",
  "footer.merchants": "للتجار",
  "footer.discoverProducts": "اكتشاف المنتجات",
  "footer.discoverStores": "اكتشاف المتاجر",
  "footer.merchantDescription":
    "هل لديك متجر أو منتجات بالجملة؟ انضم إلى سوق القتم واكتشف فرصاً جديدة.",
  "footer.registerStore": "سجّل متجرك",
  "footer.copyright": "جميع الحقوق محفوظة.",
  "footer.tagline": "سوق الجملة أصبح أقرب.",
} as const;

type TranslationKey = keyof typeof ar;

const tr: Record<TranslationKey, string> = {
  // =========================
  // Ana Menü
  // =========================
  "nav.home": "Ana Sayfa",
  "nav.products": "Ürünler",
  "nav.stores": "Mağazalar",
  "nav.categories": "Kategoriler",
  "nav.broker": "Aracılık Hizmeti",
  "nav.registerStore": "Mağazanı Kaydet",
  "nav.switchToTurkish": "🇹🇷 Türkçe",
  "nav.switchToArabic": "🇸🇾 العربية",

  // =========================
  // Ana Sayfa
  // =========================
  "hero.badge": "Qatem Pazarı'na açılan kapınız",
  "hero.titleFirst": "Toptan alışveriş,",
  "hero.titleSecond": "Artık çok daha yakın.",
  "hero.description":
    "Qatem Pazarı'ndaki toptancıları, ürünleri ve mağazaları bir araya getiren platform. Ürünleri keşfedin, mağaza sahipleriyle iletişime geçin ve tek bir yerden yeni ticari fırsatlar bulun.",
  "hero.searchPlaceholder": "Ürün, mağaza veya kategori ara...",
  "hero.searchAria": "Pazarda ara",
  "hero.searchButton": "Ara",
  "hero.discoverProducts": "Ürünleri keşfet →",
  "hero.browseStores": "Mağazalara göz at",
  "hero.multipleStores": "Çok sayıda mağaza",
  "hero.discoverTraders": "Toptancıları keşfedin",
  "hero.variedProducts": "Çeşitli ürünler",
  "hero.wholesaleOptions": "Toptan seçenekler",
  "hero.bilingualPlatform": "İki dilli platform",
  "hero.discoverMarket": "Pazarı keşfet",
  "hero.products": "Ürünler,",
  "hero.traders": " Toptancılar",
  "hero.newOpportunities": "ve yeni fırsatlar",
  "hero.singleMarket": "Tek pazar",
  "hero.diverseOptions": "Çeşitli seçenekler",

  // =========================
  // Kategoriler
  // =========================
  "categories.sectionLabel": "Pazarı Keşfet",
  "categories.title": "Kategoriye Göre Alışveriş",
  "categories.description":
    "Aradığınız kategoriyi seçin ve mevcut ürünleri keşfedin.",
  "categories.allProducts": "Tüm Ürünler →",
  "categories.browseProducts": "Ürünlere Göz At →",

  "category.clothing": "Giyim",
  "category.clothingDescription": "Çeşitli toptan giyim ürünleri",
  "category.bags": "Çantalar",
  "category.bagsDescription": "Çeşitli çanta modelleri",
  "category.shoes": "Ayakkabılar",
  "category.shoesDescription": "Her türden ayakkabı",
  "category.accessories": "Aksesuarlar",
  "category.accessoriesDescription": "Çeşitli aksesuar ürünleri",
  "category.home": "Ev Ürünleri",
  "category.homeDescription": "Ev ve yaşam ürünleri",
  "category.electronics": "Elektronik",
  "category.electronicsDescription": "Elektronik cihazlar ve ürünler",
  "category.beauty": "Bakım ve Kozmetik",
  "category.beautyDescription": "Kişisel bakım ürünleri",
  "category.other": "Diğer Ürünler",
  "category.otherDescription": "Daha fazla ürün keşfedin",

  // =========================
  // Ürünler
  // =========================
  "products.sectionLabel": "Ürünleri Keşfet",
  "products.title": "Satıcı Ürünleri",
  "products.categoryTitle": "{category} Ürünleri",
  "products.description":
    "Qatem Pazarı mağazalarında satışa sunulan ürünleri inceleyin.",
  "products.allProducts": "Tüm Ürünler →",
  "products.discoverStores": "Mağazaları Keşfet →",
  "products.loading": "Ürünler yükleniyor...",
  "products.loadError": "Ürünler şu anda yüklenemedi.",
  "products.retry": "Tekrar Dene",
  "products.emptyTitle": "Bu kategoride şu anda ürün bulunmuyor",
  "products.emptyDescription": "Satıcılar ürün eklediğinde burada görünecek.",
  "products.showAll": "Tüm Ürünleri Göster",
  "products.available": "Stokta",
  "products.outOfStock": "Stok Tükendi",
  "products.store": "Mağaza:",
  "products.quantity": "Mevcut miktar: {count}",
  "products.details": "Ürün Detaylarını Gör →",
  "products.ariaDetails": "{name} ürün detaylarını görüntüle",

  // =========================
  // Mağazalar
  // =========================
  "stores.sectionLabel": "Satıcı Rehberi",
  "stores.title": "Qatem Pazarı Mağazalarını Keşfet",
  "stores.description":
    "Mağazalara göz atın, satıcıların ürünlerini keşfedin ve doğrudan iletişime geçin.",
  "stores.register": "Mağazanı Kaydet →",
  "stores.loading": "Mağazalar yükleniyor...",
  "stores.loadError": "Mağazalar şu anda yüklenemedi.",
  "stores.retry": "Tekrar Dene",
  "stores.emptyTitle": "Henüz onaylanmış mağaza bulunmuyor",
  "stores.emptyDescription":
    "Mağazalar, yönetim kayıt başvurularını onayladıktan sonra burada görünecek.",
  "stores.approved": "Onaylı Mağaza ✓",
  "stores.discoverProducts": "Mağaza ürünlerini keşfet",
  "stores.visit": "Mağazayı Ziyaret Et →",
  "stores.ariaVisit": "{name} mağazasını ziyaret et",

  // =========================
  // Mağaza Sayfası
  // =========================
  "store.loading": "Mağaza yükleniyor...",
  "store.unavailable": "Mağaza mevcut değil",
  "store.notFound": "Bu mağaza bulunamadı veya henüz onaylanmadı.",
  "store.backToMarket": "Pazara Dön",
  "store.approved": "Onaylı Mağaza",
  "store.contactWhatsApp": "WhatsApp ile İletişime Geç",
  "store.phoneUnavailable": "İletişim numarası mevcut değil",
  "store.sectionLabel": "Mağazadan Alışveriş",
  "store.productsTitle": "{name} Ürünleri",
  "store.productsDescription": "Bu mağazada sunulan tüm ürünleri keşfedin.",
  "store.productCount": "{count} Ürün",
  "store.productsError": "Mağaza ürünleri şu anda yüklenemedi.",
  "store.emptyTitle": "Henüz ürün bulunmuyor",
  "store.emptyDescription": "Satıcı yakında ürünlerini ekleyecek.",
  "store.discoverOtherStores": "Diğer Mağazaları Keşfet →",
  "store.whatsAppMessage":
    "Merhaba, QATEM MARKET'te {name} mağazanızı gördüm. Ürünleriniz hakkında bilgi almak istiyorum.",

  // =========================
  // Ürün Detay Sayfası
  // =========================
  "product.loading": "Ürün yükleniyor...",
  "product.unavailable": "Ürün mevcut değil",
  "product.notFound": "Bu ürün bulunamadı veya şu anda mevcut değil.",
  "product.storeError": "Mağaza bilgileri yüklenemedi.",
  "product.home": "Ana Sayfa",
  "product.stockAvailable": "Stokta — Miktar: {count}",
  "product.stockEmpty": "Stok Tükendi",
  "product.descriptionTitle": "Ürün Detayları",
  "product.noDescription": "Satıcı henüz bu ürün için bir açıklama eklemedi.",
  "product.seller": "Satıcı",
  "product.visitStore": "Mağazayı Ziyaret Et →",
  "product.contactWhatsApp": "WhatsApp ile Satıcıya Ulaş",
  "product.phoneUnavailable": "İletişim numarası şu anda mevcut değil.",
  "product.whatsAppMessage":
    "Merhaba, QATEM MARKET'te {store} mağazasında {product} ürününü gördüm. Ürün hakkında bilgi almak istiyorum.",
  "product.discoverOther": "Diğer Ürünleri Keşfet →",

  // =========================
  // Aracılık Hizmeti
  // =========================
  "broker.badge": "Aracılık ve Çeviri Hizmeti",
  "broker.titleFirst": "Dil engelinin",
  "broker.titleHighlight": " ticaret yapmanıza engel olmasına izin vermeyin.",
  "broker.description":
    "Qatem Pazarı'ndaki satıcılardan ürün satın almak istiyor ancak Türkçe iletişim kuramıyor musunuz? Aracılık hizmetimiz, taleplerinizi tercüme etmenize ve satıcıyla iletişiminizi kolaylaştırmanıza yardımcı olur.",
  "broker.requestHelp": "Aracı Desteği İste →",
  "broker.browseStores": "Mağazalara Göz At",
  "broker.note":
    "Bu hizmet, alıcılar ve satıcılar arasındaki iletişimi kolaylaştırmak için sunulmaktadır.",
  "broker.communicateInYourLanguage": "Kendi Dilinizde İletişim Kurun",
  "broker.languageDescription":
    "Alışveriş ve araştırma sırasında dil engelini aşmanıza yardımcı oluyoruz.",
  "broker.service1Title": "Bilgi Talebi Gönderin",
  "broker.service1Description":
    "Bilgi almak istediğiniz ürün veya mağazayı bize bildirin.",
  "broker.service2Title": "Çeviri ve Açıklama",
  "broker.service2Description":
    "Talebinizi tercüme etmenize ve satıcının yanıtını anlamanıza yardımcı oluruz.",
  "broker.service3Title": "Satıcıyla İletişim",
  "broker.service3Description":
    "Siparişin ayrıntılarını takip etmeniz için satıcıyla iletişiminizi kolaylaştırırız.",
  "broker.whatsAppMessage":
    "Merhaba, QATEM MARKET aracılık hizmetinden yararlanmak istiyorum. Satıcıyla iletişim ve çeviri konusunda yardımcı olabilir misiniz?",

  // =========================
  // Arama Sayfası
  // =========================
  "search.backToMarket": "Pazara Dön →",
  "search.title": "Qatem Pazarı'nda Ara",
  "search.resultsFor": "Arama sonuçları:",
  "search.noQuery": "Arama kelimesi girmediniz",
  "search.placeholder": "Arapça veya Türkçe arayın...",
  "search.submit": "Ara",
  "search.languageHint": "Arapça veya Türkçe arama yapabilirsiniz.",
  "search.loading": "Ürünler ve mağazalar aranıyor...",
  "search.error": "Arama şu anda gerçekleştirilemedi. Lütfen tekrar deneyin.",
  "search.enterTitle": "Arama kelimesi girin",
  "search.noResultsTitle": "Sonuç bulunamadı",
  "search.noResultsDescription":
    "Başka bir isim veya farklı bir arama kelimesi deneyin.",
  "search.storesLabel": "Satıcı Rehberi",
  "search.storesTitle": "Eşleşen Mağazalar",
  "search.storeCount": "{count} Mağaza",
  "search.visitStore": "Mağazayı Ziyaret Et →",
  "search.productsLabel": "Ürünleri Keşfet",
  "search.productsTitle": "Eşleşen Ürünler",
  "search.productCount": "{count} Ürün",
  "search.storePrefix": "Mağaza:",
  "search.productDetails": "Ürün Detayları →",
  "search.footer": "Tüm hakları saklıdır.",
  "search.loadingFallback": "Arama hazırlanıyor...",

  // =========================
  // Satıcı Kaydı
  // =========================
  "merchantRegister.title": "Satıcı Hesabı Oluştur",
  "merchantRegister.description":
    "QATEM MARKET'e katılın ve çevrimiçi mağazanızı hazırlayın.",
  "merchantRegister.name": "Ad Soyad",
  "merchantRegister.namePlaceholder": "Adınızı ve soyadınızı girin",
  "merchantRegister.email": "E-posta adresi",
  "merchantRegister.emailPlaceholder": "example@email.com",
  "merchantRegister.password": "Şifre",
  "merchantRegister.passwordPlaceholder": "En az 8 karakter",
  "merchantRegister.confirmPassword": "Şifreyi Onayla",
  "merchantRegister.confirmPasswordPlaceholder": "Şifrenizi tekrar girin",
  "merchantRegister.submit": "Satıcı Hesabı Oluştur",
  "merchantRegister.loading": "Hesap oluşturuluyor...",
  "merchantRegister.passwordTooShort": "Şifre en az 8 karakter olmalıdır.",
  "merchantRegister.passwordMismatch": "Şifreler eşleşmiyor.",
  "merchantRegister.success": "Hesap başarıyla oluşturuldu.",
  "merchantRegister.confirmEmail":
    "Hesabınız oluşturuldu. Kaydı onaylamak için e-postanızı kontrol edin.",
  "merchantRegister.errorPrefix": "Kayıt başarısız oldu: ",
  "merchantRegister.unknownError": "Bilinmeyen hata",
  "merchantRegister.backHome": "Ana Sayfaya Dön",

  // =========================
  // Satıcı Girişi
  // =========================
  "merchantLogin.title": "Satıcı Girişi",
  "merchantLogin.description":
    "Mağazanıza erişmek ve yönetmek için giriş yapın.",
  "merchantLogin.email": "E-posta adresi",
  "merchantLogin.emailPlaceholder": "E-posta adresinizi girin",
  "merchantLogin.password": "Şifre",
  "merchantLogin.passwordPlaceholder": "Şifrenizi girin",
  "merchantLogin.submit": "Giriş Yap",
  "merchantLogin.loading": "Giriş yapılıyor...",
  "merchantLogin.error": "E-posta adresi veya şifre yanlış.",
  "merchantLogin.noAccount": "Hesabınız yok mu?",
  "merchantLogin.createAccount": "Satıcı hesabı oluştur",
  "merchantLogin.backHome": "Ana Sayfaya Dön",

  // =========================
  // Satıcı Başvuru Sayfası
  // =========================
  "merchantPage.loadError":
    "Mağaza bilgileriniz yüklenemedi. Sayfayı yenileyin.",
  "merchantPage.sessionExpired":
    "Oturumunuz sona erdi. Lütfen tekrar giriş yapın.",
  "merchantPage.existingApplication":
    "Zaten kayıtlı bir mağaza başvurunuz var.",
  "merchantPage.submitSuccess":
    "Mağaza başvurunuz başarıyla gönderildi. Yönetim incelemesi bekleniyor.",
  "merchantPage.submitError": "Başvuru gönderilemedi. Lütfen tekrar deneyin.",
  "merchantPage.logout": "Çıkış Yap",
  "merchantPage.authChecking": "Hesabınız kontrol ediliyor...",
  "merchantPage.loginFirst": "Önce giriş yapın",
  "merchantPage.loginRequired":
    "Mağazanızı ekleyebilmek için giriş yapmış bir satıcı hesabına ihtiyacınız var.",
  "merchantPage.createAccount": "Satıcı Hesabı Oluştur",
  "merchantPage.dashboardTitle": "QATEM MARKET Mağaza Paneliniz",
  "merchantPage.approved": "Mağazanız onaylandı",
  "merchantPage.rejected": "Başvurunuz reddedildi",
  "merchantPage.pending": "Başvurunuz inceleniyor",
  "merchantPage.owner": "Mağaza sahibi:",
  "merchantPage.category": "Kategori:",
  "merchantPage.phone": "İletişim numarası:",
  "merchantPage.city": "Konum:",
  "merchantPage.approvedMessage":
    "Mağazanız onaylandı. Artık kontrol panelinden ürünlerinizi yönetebilirsiniz.",
  "merchantPage.rejectedMessage":
    "Kararın ayrıntılarını öğrenmek için platform yönetimiyle iletişime geçebilirsiniz.",
  "merchantPage.pendingMessage":
    "Yönetim onayından sonra mağazanızı yönetebilir ve ürün ekleyebilirsiniz.",
  "merchantPage.accountConnected": "Satıcı hesabı bağlı",
  "merchantPage.registerTitle": "Mağazanızı Kaydedin",
  "merchantPage.registerDescription":
    "Mağaza bilgileriniz kişisel hesabınıza bağlanır ve başka bir satıcı tarafından değiştirilemez.",
  "merchantPage.storeName": "Mağaza adı",
  "merchantPage.storeNamePlaceholder": "Mağaza adını girin",
  "merchantPage.ownerName": "Mağaza sahibinin adı",
  "merchantPage.ownerNamePlaceholder": "Satıcının adını girin",
  "merchantPage.storeCategory": "Mağaza kategorisi",
  "merchantPage.chooseCategory": "Mağaza kategorisini seçin",
  "merchantPage.phoneField": "Telefon veya WhatsApp numarası",
  "merchantPage.phonePlaceholder": "Örnek: 05XXXXXXXXX",
  "merchantPage.cityField": "Şehir veya bölge",
  "merchantPage.cityPlaceholder": "Mağaza konumunu girin",
  "merchantPage.submit": "Mağaza Bilgilerini Gönder",
  "merchantPage.submitting": "Başvuru gönderiliyor...",
  "merchantPage.footer": "Toptan alışveriş artık daha yakın.",

  // =========================
  // Satıcı Paneli
  // =========================
  "merchantDashboard.loading": "Mağaza paneliniz yükleniyor...",
  "merchantDashboard.noStore": "Hesabınıza bağlı bir mağaza bulunamadı",
  "merchantDashboard.registerStore": "Mağazamı Kaydet",
  "merchantDashboard.logout": "Çıkış Yap",
  "merchantDashboard.waitingTitle":
    "Yönetim onayından sonra ürün ekleyebilirsiniz.",
  "merchantDashboard.rejected": "Başvuru reddedildi",
  "merchantDashboard.pending": "İnceleme bekleniyor",
  "merchantDashboard.title": "Satıcı Paneli",
  "merchantDashboard.viewMarket": "Pazarı Görüntüle",
  "merchantDashboard.exit": "Çıkış",
  "merchantDashboard.welcome": "Mağazanıza hoş geldiniz",
  "merchantDashboard.approved": "Onaylı Mağaza ✓",
  "merchantDashboard.totalProducts": "Toplam ürün",
  "merchantDashboard.activeProducts": "Aktif ürünler",
  "merchantDashboard.storeStatus": "Mağaza durumu",
  "merchantDashboard.approvedStatus": "Onaylandı",
  "merchantDashboard.addProduct": "Yeni Ürün Ekle",
  "merchantDashboard.addProductDescription":
    "Ürününüzün bilgilerini ve fotoğrafını ekleyerek pazarda yayınlayın.",
  "merchantDashboard.productName": "Ürün adı",
  "merchantDashboard.productNamePlaceholder": "Örnek: Erkek gömlekleri",
  "merchantDashboard.price": "Fiyat",
  "merchantDashboard.pricePlaceholder": "Fiyatı girin",
  "merchantDashboard.currency": "Para birimi",
  "merchantDashboard.currencyTRY": "Türk Lirası (TRY)",
  "merchantDashboard.currencyUSD": "Amerikan Doları (USD)",
  "merchantDashboard.currencyEUR": "Euro (EUR)",
  "merchantDashboard.quantity": "Mevcut miktar",
  "merchantDashboard.productImage": "Ürün fotoğrafı",
  "merchantDashboard.imageRequirements": "JPG, PNG veya WebP — En fazla 5 MB.",
  "merchantDashboard.description": "Ürün açıklaması",
  "merchantDashboard.descriptionPlaceholder":
    "Ürün ayrıntılarını ve özelliklerini yazın...",
  "merchantDashboard.addingProduct": "Ürün ekleniyor...",
  "merchantDashboard.addProductButton": "+ Ürün Ekle",
  "merchantDashboard.editMode": "Düzenleme modu",
  "merchantDashboard.editProduct": "Düzenle: {name}",
  "merchantDashboard.cancel": "İptal",
  "merchantDashboard.currentImage": "Mevcut fotoğraf",
  "merchantDashboard.replaceImage": "Fotoğrafı değiştir (isteğe bağlı)",
  "merchantDashboard.keepCurrentImage":
    "Mevcut fotoğrafı korumak için boş bırakın. En fazla 5 MB.",
  "merchantDashboard.savingChanges": "Değişiklikler kaydediliyor...",
  "merchantDashboard.saveChanges": "Değişiklikleri Kaydet",
  "merchantDashboard.myProducts": "Mağaza Ürünlerim",
  "merchantDashboard.manageProducts":
    "Ürünleri düzenleyin, gösterin, gizleyin veya silin.",
  "merchantDashboard.refresh": "Yenile ↻",
  "merchantDashboard.noProducts": "Henüz ürün eklemediniz",
  "merchantDashboard.active": "Aktif",
  "merchantDashboard.hidden": "Gizli",
  "merchantDashboard.noDescription": "Ürün açıklaması yok.",
  "merchantDashboard.quantityValue": "Miktar: {count}",
  "merchantDashboard.edit": "Ürünü Düzenle",
  "merchantDashboard.hide": "Gizle",
  "merchantDashboard.show": "Göster",
  "merchantDashboard.delete": "Ürünü Sil",
  "merchantDashboard.confirmDelete":
    '"{name}" ürününü silmek istediğinizden emin misiniz?',
  "merchantDashboard.sessionExpired":
    "Oturumunuz sona erdi. Lütfen tekrar giriş yapın.",
  "merchantDashboard.invalidProduct":
    "Ürün adını, fiyatını ve miktarını kontrol edin.",
  "merchantDashboard.invalidEdit":
    "Ürün bilgilerini, fiyatı ve miktarı kontrol edin.",
  "merchantDashboard.invalidImageType":
    "Yalnızca JPG, PNG ve WebP dosyaları kabul edilir.",
  "merchantDashboard.imageTooLarge": "Fotoğraf boyutu 5 MB'ı geçmemelidir.",
  "merchantDashboard.addSuccess": "Ürün başarıyla eklendi.",
  "merchantDashboard.addError": "Ürün eklenemedi.",
  "merchantDashboard.updateSuccess": "Ürün başarıyla güncellendi.",
  "merchantDashboard.updateError": "Ürün düzenlenemedi.",
  "merchantDashboard.statusChangeError": "Ürün durumu değiştirilemedi.",
  "merchantDashboard.statusUpdateSuccess": "Ürün durumu güncellendi.",
  "merchantDashboard.deleteError": "Ürün silinemedi.",
  "merchantDashboard.deleteSuccess": "Ürün silindi.",

  // =========================
  // Yönetici Girişi
  // =========================
  "adminLogin.title": "QATEM MARKET Yönetimi",
  "adminLogin.description": "Yönetim paneline erişmek için giriş yapın.",
  "adminLogin.email": "E-posta adresi",
  "adminLogin.emailPlaceholder": "E-posta adresinizi girin",
  "adminLogin.password": "Şifre",
  "adminLogin.passwordPlaceholder": "Şifrenizi girin",
  "adminLogin.submit": "Giriş Yap",
  "adminLogin.loading": "Giriş yapılıyor...",
  "adminLogin.error": "E-posta adresi veya şifre yanlış.",
  "adminLogin.backHome": "Ana Siteye Dön",

  // =========================
  // Yönetim Paneli
  // =========================
  "admin.loading": "Yönetim paneli yükleniyor...",
  "admin.roleCheckError":
    "Yönetici yetkisi doğrulanamadı. Supabase ayarlarını kontrol edin.",
  "admin.loadApplicationsError": "Satıcı başvuruları yüklenemedi.",
  "admin.updateStatusError": "Başvuru durumu güncellenemedi.",
  "admin.forbiddenTitle": "Bu panele erişim yetkiniz yok",
  "admin.forbiddenDescription":
    "Bu hesap QATEM MARKET yöneticisi olarak kayıtlı değil.",
  "admin.logout": "Çıkış Yap",
  "admin.title": "Yönetim Paneli",
  "admin.welcome": "Yönetim paneline hoş geldiniz",
  "admin.description": "Qatem Pazarı satıcı kayıt başvurularını yönetin.",
  "admin.totalApplications": "Toplam başvuru",
  "admin.pendingApplications": "İnceleme bekleyen başvurular",
  "admin.approvedStores": "Onaylanan mağazalar",
  "admin.applicationsTitle": "Mağaza Kayıt Başvuruları",
  "admin.refresh": "Listeyi Yenile ↻",
  "admin.noApplications": "Henüz başvuru bulunmuyor",
  "admin.statusApproved": "Onaylandı",
  "admin.statusRejected": "Reddedildi",
  "admin.statusPending": "İnceleniyor",
  "admin.owner": "Mağaza sahibi:",
  "admin.category": "Kategori:",
  "admin.phone": "Telefon:",
  "admin.city": "Konum:",
  "admin.approve": "Mağazayı Onayla",
  "admin.reject": "Başvuruyu Reddet",

  // =========================
  // Alt Bilgi
  // =========================
  "footer.description":
    "Toptan satıcıları ve ürünleri bir araya getiren, pazarlara erişimi ve satıcılarla iletişimi kolaylaştıran platform.",
  "footer.quickLinks": "Hızlı Bağlantılar",
  "footer.services": "Hizmetlerimiz",
  "footer.merchants": "Satıcılar İçin",
  "footer.discoverProducts": "Ürünleri Keşfet",
  "footer.discoverStores": "Mağazaları Keşfet",
  "footer.merchantDescription":
    "Bir mağazanız veya toptan ürünleriniz mi var? Qatem Pazarı'na katılın ve yeni fırsatları keşfedin.",
  "footer.registerStore": "Mağazanı Kaydet",
  "footer.copyright": "Tüm hakları saklıdır.",
  "footer.tagline": "Toptan alışveriş artık daha yakın.",
};

export type { TranslationKey };

export const translations: Record<
  AppLanguage,
  Record<TranslationKey, string>
> = {
  ar,
  tr,
};

export const categoryLabels: Record<AppLanguage, Record<string, string>> = {
  ar: {
    الملابس: "الملابس",
    الحقائب: "الحقائب",
    الأحذية: "الأحذية",
    الإكسسوارات: "الإكسسوارات",
    المنزل: "المنزل",
    الإلكترونيات: "الإلكترونيات",
    "العناية والتجميل": "العناية والتجميل",
    "منتجات متنوعة": "منتجات متنوعة",
  },
  tr: {
    الملابس: "Giyim",
    الحقائب: "Çantalar",
    الأحذية: "Ayakkabılar",
    الإكسسوارات: "Aksesuarlar",
    المنزل: "Ev Ürünleri",
    الإلكترونيات: "Elektronik",
    "العناية والتجميل": "Bakım ve Kozmetik",
    "منتجات متنوعة": "Diğer Ürünler",
  },
};

export function translateCategory(
  language: AppLanguage,
  category: string,
): string {
  return categoryLabels[language][category] || category;
}
