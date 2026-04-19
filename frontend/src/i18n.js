import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const savedLanguage = localStorage.getItem("language") || "en";

const resources = {
  en: {
    translation: {
      dashboard: "Dashboard",
      alerts: "Alerts",
      reports: "Reports",
      rewards: "Rewards",
      profile: "Profile",
      submitReportPage: "Submit Report",
      governmentDashboard: "Government Dashboard",
      government: "Government",
      logout: "Logout",
      searchPlaceholder: "Search...",
      user: "User",
      aiPlatform: "AI Platform",
      welcomeBack: "Welcome Back",

      login: "Login",
      password: "Password",
      enterYourEmail: "Enter your email",
      enterYourPassword: "Enter your password",
      loggingIn: "Logging in...",
      dontHaveAccount: "Don't have an account?",
      createOne: "Create one",
      invalidEmailOrPassword: "Invalid email or password",
      registrationFailed: "Registration failed",
      createAccount: "Create Account",
      registerToStart: "Register to start using the platform",
      enterYourFullName: "Enter your full name",
      creatingAccount: "Creating account...",
      alreadyHaveAccount: "Already have an account?",
      loginToContinue: "Login to continue to Eco-Sense AI",

      loginHeroTitle:
        "Smart environmental monitoring for water, energy, and citizen reporting.",
      loginHeroText:
        "Eco-Sense AI helps improve sustainability through intelligent alerts, citizen participation, and government-side monitoring.",
      secureAccess: "Secure Access",
      secureAccessText:
        "Sign in securely to access alerts, reports, insights, and recommendations.",

      registerHeroTitle:
        "Join the digital environmental monitoring platform.",
      registerHeroText:
        "Create an account to submit reports, earn rewards, and contribute to smarter and more sustainable public services.",
      joinPlatform: "Join the Platform",
      joinPlatformText:
        "Become part of a citizen-centered system that improves monitoring, response speed, and sustainability outcomes.",

      topbarDashboardSubtitle:
        "Welcome back to Eco-Sense AI monitoring system.",
      topbarAlertsSubtitle:
        "Monitor abnormal activity, warnings, and system notifications.",
      topbarReportsSubtitle:
        "Track environmental reports and citizen-submitted issues.",
      topbarRewardsSubtitle:
        "Review engagement points, incentives, and participation status.",
      topbarProfileSubtitle:
        "View your saved account information and basic user details.",
      topbarSubmitReportSubtitle:
        "Create a new environmental report and send it to the system.",
      topbarGovernmentSubtitle:
        "Monitor citizen reports, track incidents, and update case status.",

      waterUsage: "Water Usage",
      electricity: "Electricity",
      activeAlerts: "Active Alerts",
      rewardPoints: "Reward Points",
      todayMonitoredUsage: "Today's monitored usage",
      currentDailyConsumption: "Current daily consumption",
      potentialAbnormalActivity: "Potential abnormal activity",
      citizenEngagementPoints: "Citizen engagement points",
      consumptionOverview: "Consumption Overview",
      recentAlerts: "Recent Alerts",
      quickActions: "Quick Actions",
      submitReport: "Submit Report",
      submitReportDesc: "Create a new environmental issue report",
      viewAlerts: "View Alerts",
      viewAlertsDesc: "Check abnormal system activities",
      trackRewards: "Track Rewards",
      trackRewardsDesc: "Review participation points and status",
      insights: "Insights",
      consumptionTrend: "Consumption Trend",
      increaseComparedToLastWeek: "Increase compared to last week",
      systemHealth: "System Health",
      stable: "Stable",
      monitoringServicesNormal:
        "Monitoring services are operating normally.",
      needsAttention: "Needs Attention",
      activeMonitoring: "Active Monitoring",
      engagedUser: "Engaged User",

      criticalAlerts: "Critical Alerts",
      warnings: "Warnings",
      critical: "Critical",
      warning: "Warning",
      info: "Info",
      activeAlertsSubtitle:
        "Review current warnings and abnormal activity across the system.",

      totalPoints: "Total Points",
      completedReports: "Completed Reports",
      currentRank: "Current Rank",
      silver: "Silver",
      bronze: "Bronze",
      gold: "Gold",
      rewardsActivity: "Rewards Activity",
      nextRewardGoal: "Next Reward Goal",
      reach300Points: "Reach 300 points",
      rewardPreview: "Reward Preview",
      rewardPreviewText:
        "Unlock a sustainability recognition badge and bonus engagement points when you reach the next milestone.",

      noUserDataFound: "No User Data Found",
      noUserDataText:
        "Please log in first to view your profile information.",
      noUserDataAvailable: "No user data available.",
      citizenUserAccount: "Citizen User Account",
      fullNameLabel: "Full Name",
      emailAddressLabel: "Email Address",
      accountType: "Account Type",
      standardCitizenUser: "Standard Citizen User",
      accountSummary: "Account Summary",
      savedUserId: "Saved User ID",
      profileReportsCount: "Reports Submitted",
      profileRewardPoints: "Reward Points",
      latestActivity: "Latest Activity",
      noActivityYet: "No activity yet",

      reportIssueLabel: "Issue Type",
      reportLocationLabel: "Location",
      reportDescriptionLabel: "Description",
      reportIssuePlaceholder: "Enter issue type",
      reportLocationPlaceholder: "Enter report location",
      reportDescriptionPlaceholder: "Describe the issue clearly",
      submitNewReport: "Submit New Report",
      submitNewReportText:
        "Fill in the form below to report an environmental issue.",
      reportSubmittedSuccessfully: "Report submitted successfully",
      createReportButton: "Submit Report",
      submitting: "Submitting...",
      chooseFile: "Choose File",
      noFileChosen: "No file chosen",
      evidenceImage: "Evidence Image",
      pleaseFillAllFields: "Please fill in all fields",

      totalReports: "Total Reports",
      underReview: "Under Review",
      resolvedCases: "Resolved Cases",
      environmentalReports: "Environmental Reports",
      reportId: "Report ID",
      issue: "Issue",
      location: "Location",
      date: "Date",
      status: "Status",
      pending: "Pending",
      resolved: "Resolved",
      submittedBy: "Submitted by",
      noReportsFound: "No reports found yet.",

      loadingReports: "Loading reports...",
      loadingAlerts: "Loading alerts...",
      loadingDashboard: "Loading dashboard...",
      loadingRewards: "Loading rewards...",
      loadingProfile: "Loading profile...",
      loadingGovernmentDashboard: "Loading government dashboard...",

      aiRiskScore: "AI Risk Score",
      lowRisk: "Low Risk",
      mediumRisk: "Medium Risk",
      highRisk: "High Risk",
      estimatedWaterSaved: "Estimated Water Saved",
      basedOnUserParticipation: "Based on user participation",
      citizenContribution: "Citizen Contribution",
      sustainabilityEngagementScore: "Sustainability engagement score",
      smartRecommendations: "Smart Recommendations",
      recentReportsTitle: "Recent Reports",
      noRecentReports: "No reports yet.",

      inspectWaterLines: "Inspect water lines",
      reduceElectricityUse: "Reduce unnecessary electricity use",
      reviewRepeatedLocations: "Review repeated issue locations",
      prioritizeInspection: "Prioritize urgent field inspection",
      maintainCurrentUsage: "Maintain current usage behavior",

      governmentMonitoringDashboard: "Government Monitoring Dashboard",
      governmentMonitoringSubtitle:
        "Review citizen reports, monitor incident patterns, and update case status.",
      noSubmittedReports: "No submitted reports available.",
      update: "Update",

      possibleWaterLeakDetected: "Possible water leak detected",
      possibleWaterLeakDetectedDesc:
        "Water usage is significantly above the normal range, which may indicate leakage or abnormal environmental activity.",
      energyUsageAboveAverage: "Energy usage above average",
      energyUsageAboveAverageDesc:
        "Electricity consumption exceeded the expected threshold and should be reviewed.",
      newCitizenReportAvailable: "New citizen report available",
      newCitizenReportAvailableDesc:
        "A recently submitted environmental report requires monitoring and follow-up.",
      highReportingActivityDetected: "High reporting activity detected",
      highReportingActivityDetectedDesc:
        "Multiple reports were submitted recently, which may indicate repeated incidents in monitored locations.",
      highEnvironmentalRiskScore: "High environmental risk score",
      highEnvironmentalRiskScoreDesc:
        "The system detected a high overall risk level based on usage patterns and recent reporting activity.",
      systemStatusNormal: "System status normal",
      systemStatusNormalDesc:
        "No abnormal environmental behavior has been detected at the moment.",

      justNow: "Just now",

      inspectWaterLinesDesc:
        "Check pipelines, outdoor taps, and continuous flow points to reduce potential water loss.",
      reduceElectricityUseDesc:
        "Turn off unused devices and reduce peak-hour electricity consumption where possible.",
      reviewRepeatedLocationsDesc:
        "Repeated reports may indicate a recurring environmental issue that needs direct follow-up.",
      prioritizeInspectionDesc:
        "The current risk score suggests that a field inspection should be scheduled as soon as possible.",
      maintainCurrentUsageDesc:
        "Resource usage is within an acceptable range. Continue following sustainable practices.",
    },
  },

  ar: {
    translation: {
      dashboard: "لوحة التحكم",
      alerts: "التنبيهات",
      reports: "البلاغات",
      rewards: "المكافآت",
      profile: "الملف الشخصي",
      submitReportPage: "إرسال بلاغ",
      governmentDashboard: "لوحة الجهات الحكومية",
      government: "الجهة الحكومية",
      logout: "تسجيل الخروج",
      searchPlaceholder: "بحث...",
      user: "مستخدم",
      aiPlatform: "منصة الذكاء الاصطناعي",
      welcomeBack: "مرحبًا بعودتك",

      login: "تسجيل الدخول",
      password: "كلمة المرور",
      enterYourEmail: "أدخل بريدك الإلكتروني",
      enterYourPassword: "أدخل كلمة المرور",
      loggingIn: "جارٍ تسجيل الدخول...",
      dontHaveAccount: "ليس لديك حساب؟",
      createOne: "أنشئ حسابًا",
      invalidEmailOrPassword: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
      registrationFailed: "فشل إنشاء الحساب",
      createAccount: "إنشاء حساب",
      registerToStart: "أنشئ حسابًا للبدء باستخدام المنصة",
      enterYourFullName: "أدخل اسمك الكامل",
      creatingAccount: "جارٍ إنشاء الحساب...",
      alreadyHaveAccount: "لديك حساب بالفعل؟",
      loginToContinue: "سجّل الدخول للمتابعة إلى Eco-Sense AI",

      loginHeroTitle:
        "مراقبة بيئية ذكية للمياه والطاقة وبلاغات المواطنين.",
      loginHeroText:
        "يساعد Eco-Sense AI على تحسين الاستدامة من خلال التنبيهات الذكية ومشاركة المواطنين ومتابعة الجهات الحكومية.",
      secureAccess: "دخول آمن",
      secureAccessText:
        "سجّل الدخول بأمان للوصول إلى التنبيهات والبلاغات والمؤشرات والتوصيات.",

      registerHeroTitle:
        "انضم إلى منصة المراقبة البيئية الرقمية.",
      registerHeroText:
        "أنشئ حسابًا لإرسال البلاغات وكسب المكافآت والمساهمة في خدمات عامة أكثر ذكاءً واستدامة.",
      joinPlatform: "انضم إلى المنصة",
      joinPlatformText:
        "كن جزءًا من نظام يركز على المواطن ويُحسّن المتابعة وسرعة الاستجابة ونتائج الاستدامة.",

      topbarDashboardSubtitle:
        "مرحبًا بعودتك إلى نظام Eco-Sense AI للمراقبة الذكية.",
      topbarAlertsSubtitle:
        "تابع الأنشطة غير الطبيعية والتحذيرات وإشعارات النظام.",
      topbarReportsSubtitle:
        "تابع البلاغات البيئية والمشكلات المرسلة من المواطنين.",
      topbarRewardsSubtitle:
        "راجع النقاط والحوافز ومستوى المشاركة.",
      topbarProfileSubtitle:
        "اعرض معلومات حسابك المحفوظة وبيانات المستخدم الأساسية.",
      topbarSubmitReportSubtitle:
        "أنشئ بلاغًا بيئيًا جديدًا وأرسله إلى النظام.",
      topbarGovernmentSubtitle:
        "راقب بلاغات المواطنين وتتبع الحالات وقم بتحديث حالة المعالجة.",

      waterUsage: "استهلاك المياه",
      electricity: "الكهرباء",
      activeAlerts: "التنبيهات النشطة",
      rewardPoints: "نقاط المكافآت",
      todayMonitoredUsage: "استهلاك اليوم المراقب",
      currentDailyConsumption: "الاستهلاك اليومي الحالي",
      potentialAbnormalActivity: "نشاط غير طبيعي محتمل",
      citizenEngagementPoints: "نقاط مشاركة المستخدم",
      consumptionOverview: "نظرة عامة على الاستهلاك",
      recentAlerts: "أحدث التنبيهات",
      quickActions: "إجراءات سريعة",
      submitReport: "إرسال بلاغ",
      submitReportDesc: "أنشئ بلاغًا جديدًا عن مشكلة بيئية",
      viewAlerts: "عرض التنبيهات",
      viewAlertsDesc: "تفقد الأنشطة غير الطبيعية في النظام",
      trackRewards: "متابعة المكافآت",
      trackRewardsDesc: "راجع النقاط وحالة المشاركة",
      insights: "المؤشرات",
      consumptionTrend: "اتجاه الاستهلاك",
      increaseComparedToLastWeek: "زيادة مقارنة بالأسبوع الماضي",
      systemHealth: "حالة النظام",
      stable: "مستقر",
      monitoringServicesNormal: "خدمات المراقبة تعمل بشكل طبيعي.",
      needsAttention: "يحتاج إلى متابعة",
      activeMonitoring: "مراقبة نشطة",
      engagedUser: "مستخدم متفاعل",

      criticalAlerts: "التنبيهات الحرجة",
      warnings: "التحذيرات",
      critical: "حرج",
      warning: "تحذير",
      info: "معلومة",
      activeAlertsSubtitle:
        "راجع التحذيرات الحالية والأنشطة غير الطبيعية في النظام.",

      totalPoints: "إجمالي النقاط",
      completedReports: "البلاغات المكتملة",
      currentRank: "الرتبة الحالية",
      silver: "فضي",
      bronze: "برونزي",
      gold: "ذهبي",
      rewardsActivity: "نشاط المكافآت",
      nextRewardGoal: "هدف المكافأة القادم",
      reach300Points: "الوصول إلى 300 نقطة",
      rewardPreview: "معاينة المكافأة",
      rewardPreviewText:
        "احصل على شارة تقدير للاستدامة ونقاط مشاركة إضافية عند الوصول إلى الهدف القادم.",

      noUserDataFound: "لا توجد بيانات مستخدم",
      noUserDataText:
        "يرجى تسجيل الدخول أولًا لعرض معلومات الملف الشخصي.",
      noUserDataAvailable: "لا توجد بيانات مستخدم متاحة.",
      citizenUserAccount: "حساب مستخدم مواطن",
      fullNameLabel: "الاسم الكامل",
      emailAddressLabel: "البريد الإلكتروني",
      accountType: "نوع الحساب",
      standardCitizenUser: "مستخدم مواطن عادي",
      accountSummary: "ملخص الحساب",
      savedUserId: "معرّف المستخدم المحفوظ",
      profileReportsCount: "عدد البلاغات المرسلة",
      profileRewardPoints: "نقاط المكافآت",
      latestActivity: "آخر نشاط",
      noActivityYet: "لا يوجد نشاط حتى الآن",

      reportIssueLabel: "نوع المشكلة",
      reportLocationLabel: "الموقع",
      reportDescriptionLabel: "الوصف",
      reportIssuePlaceholder: "أدخل نوع المشكلة",
      reportLocationPlaceholder: "أدخل موقع البلاغ",
      reportDescriptionPlaceholder: "اشرح المشكلة بوضوح",
      submitNewReport: "إرسال بلاغ جديد",
      submitNewReportText:
        "املأ النموذج التالي للإبلاغ عن مشكلة بيئية.",
      reportSubmittedSuccessfully: "تم إرسال البلاغ بنجاح",
      createReportButton: "إرسال البلاغ",
      submitting: "جارٍ الإرسال...",
      chooseFile: "اختيار ملف",
      noFileChosen: "لم يتم اختيار ملف",
      evidenceImage: "صورة الإثبات",
      pleaseFillAllFields: "يرجى تعبئة جميع الحقول",

      totalReports: "إجمالي البلاغات",
      underReview: "قيد المراجعة",
      resolvedCases: "الحالات المحلولة",
      environmentalReports: "البلاغات البيئية",
      reportId: "رقم البلاغ",
      issue: "المشكلة",
      location: "الموقع",
      date: "التاريخ",
      status: "الحالة",
      pending: "معلّق",
      resolved: "تم الحل",
      submittedBy: "تم الإرسال بواسطة",
      noReportsFound: "لا توجد بلاغات حتى الآن.",

      loadingReports: "جارٍ تحميل البلاغات...",
      loadingAlerts: "جارٍ تحميل التنبيهات...",
      loadingDashboard: "جارٍ تحميل لوحة التحكم...",
      loadingRewards: "جارٍ تحميل المكافآت...",
      loadingProfile: "جارٍ تحميل الملف الشخصي...",
      loadingGovernmentDashboard: "جارٍ تحميل لوحة الجهات الحكومية...",

      aiRiskScore: "مؤشر المخاطر الذكي",
      lowRisk: "خطر منخفض",
      mediumRisk: "خطر متوسط",
      highRisk: "خطر مرتفع",
      estimatedWaterSaved: "تقدير المياه التي تم توفيرها",
      basedOnUserParticipation: "بناءً على مشاركة المستخدم",
      citizenContribution: "مساهمة المواطن",
      sustainabilityEngagementScore: "مؤشر التفاعل مع الاستدامة",
      smartRecommendations: "التوصيات الذكية",
      recentReportsTitle: "أحدث البلاغات",
      noRecentReports: "لا توجد بلاغات بعد.",

      inspectWaterLines: "فحص خطوط المياه",
      reduceElectricityUse: "تقليل استهلاك الكهرباء غير الضروري",
      reviewRepeatedLocations: "مراجعة المواقع المتكررة بالمشكلات",
      prioritizeInspection: "إعطاء أولوية للفحص الميداني العاجل",
      maintainCurrentUsage: "الحفاظ على السلوك الحالي في الاستهلاك",

      governmentMonitoringDashboard: "لوحة متابعة الجهات الحكومية",
      governmentMonitoringSubtitle:
        "راجع بلاغات المواطنين وراقب الأنماط وحدّث حالة المعالجة.",
      noSubmittedReports: "لا توجد بلاغات مرسلة متاحة.",
      update: "تحديث",

      possibleWaterLeakDetected: "تم اكتشاف احتمال وجود تسرب مياه",
      possibleWaterLeakDetectedDesc:
        "استهلاك المياه أعلى بشكل ملحوظ من المعدل الطبيعي، مما قد يشير إلى وجود تسرب أو نشاط غير طبيعي.",
      energyUsageAboveAverage: "استهلاك الكهرباء أعلى من المتوسط",
      energyUsageAboveAverageDesc:
        "استهلاك الكهرباء تجاوز الحد المتوقع ويجب مراجعته.",
      newCitizenReportAvailable: "يوجد بلاغ جديد من أحد المواطنين",
      newCitizenReportAvailableDesc:
        "تم إرسال بلاغ بيئي جديد ويتطلب متابعة ومراقبة.",
      highReportingActivityDetected: "تم اكتشاف نشاط مرتفع في البلاغات",
      highReportingActivityDetectedDesc:
        "تم إرسال عدة بلاغات مؤخرًا، مما قد يشير إلى تكرار الحوادث في مواقع المراقبة.",
      highEnvironmentalRiskScore: "تم اكتشاف مستوى خطر بيئي مرتفع",
      highEnvironmentalRiskScoreDesc:
        "اكتشف النظام مستوى خطر مرتفعًا بناءً على أنماط الاستخدام ونشاط البلاغات الأخيرة.",
      systemStatusNormal: "حالة النظام طبيعية",
      systemStatusNormalDesc:
        "لم يتم اكتشاف أي سلوك بيئي غير طبيعي في الوقت الحالي.",

      justNow: "الآن",

      inspectWaterLinesDesc:
        "افحص الأنابيب والصنابير الخارجية ونقاط التدفق المستمر لتقليل فقدان المياه المحتمل.",
      reduceElectricityUseDesc:
        "أوقف تشغيل الأجهزة غير المستخدمة وقلل استهلاك الكهرباء في أوقات الذروة قدر الإمكان.",
      reviewRepeatedLocationsDesc:
        "قد تشير البلاغات المتكررة إلى مشكلة بيئية مستمرة تحتاج إلى متابعة مباشرة.",
      prioritizeInspectionDesc:
        "يشير مستوى الخطر الحالي إلى ضرورة جدولة فحص ميداني في أقرب وقت ممكن.",
      maintainCurrentUsageDesc:
        "استهلاك الموارد ضمن المعدل المقبول. استمر في اتباع الممارسات المستدامة.",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

document.documentElement.lang = savedLanguage;
document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";

export default i18n;