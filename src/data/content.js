export const content = {
  en: {
    nav: ['About', 'Selected Work', 'Engineering Lab', 'Stack'],
    eyebrow: 'Independent software engineer · Founder of so7ba',
    role: 'SOFTWARE ENGINEER &',
    role2: 'INTERACTIVE WEB ARCHITECT',
    intro: 'Soliman Abdelfatah (𝑖𝑙𝑠𝑒𝑚𝑜), Computer Science & Engineering student at New Mansoura University and Founder of so7ba software agency. Combining strong algorithmic foundations in C++ with modern full-stack web architecture to engineer scalable business systems and high-craft interactive digital experiences.',
    portrait: 'PERSONAL PORTRAIT',
    portraitSub: 'A portrait belongs here',
    selected: 'SELECTED WORK',
    selectedSub: 'Digital products engineered to work beautifully.',
    viewLive: 'VIEW LIVE',
    about: 'ABOUT',
    aboutTitle: 'MAKE IT FEEL REAL.',
    aboutCopy: 'I work at the intersection of engineering precision and expressive digital design. From algorithmic thinking to the final interaction, every detail has a purpose: make complex things feel effortless.',
    lab: 'CREATIVE ENGINEERING LAB',
    labSub: 'Experiments in motion, mathematics and interaction.',
    capabilities: ['Canvas particle physics & mathematical animation', 'Interactive SVG motion graphics', 'Audio-reactive interfaces', 'Multi-stage interactive user flows'],
    stack: 'CORE STACK',
    stackSub: 'A focused toolkit for building complete digital experiences.',
    status: 'AVAILABLE FOR SELECT COLLABORATIONS',
    footerNote: 'Independent by design. Precise by default.'
  },
  ar: {
    nav: ['نبذة عني', 'أعمال مختارة', 'مختبر الهندسة', 'التقنيات'],
    eyebrow: 'مهندس برمجيات مستقل · مؤسس so7ba',
    role: 'مهندس برمجيات ومعماري',
    role2: 'تجارب الويب التفاعلية',
    intro: 'سليمان عبد الفتاح (𝑖𝑙𝑠𝑒𝑚𝑜)، طالب هندسة وعلوم الحاسب بجامعة المنصورة الجديدة الأهلية ومؤسس وكالة البرمجيات so7ba. أجمع بين التأسيس الخوارزمي القوي بلغة C++ وهندسة تطبيقات الويب المتكاملة، لبناء أنظمة تجارية ذكية وتجارب بصرية تفاعلية عالية الأداء.',
    portrait: 'الصورة الشخصية',
    portraitSub: 'مساحة مخصصة للصورة الشخصية',
    selected: 'أعمال مختارة',
    selectedSub: 'منتجات رقمية تجمع بين الأداء والتجربة البصرية.',
    viewLive: 'عرض مباشر',
    about: 'نبذة',
    aboutTitle: 'اجعل التجربة حقيقية.',
    aboutCopy: 'أعمل عند نقطة التقاء الدقة الهندسية والتصميم الرقمي التعبيري. من التفكير الخوارزمي وحتى أدق تفاصيل التفاعل، لكل تفصيلة هدف: تبسيط الأشياء المعقدة.',
    lab: 'مختبر الهندسة الإبداعية',
    labSub: 'تجارب في الحركة والرياضيات والتفاعل.',
    capabilities: ['فيزياء الجسيمات والرسوم الرياضية باستخدام Canvas', 'رسوم SVG تفاعلية متحركة', 'واجهات تتفاعل مع الصوت', 'تدفقات استخدام تفاعلية متعددة المراحل'],
    stack: 'التقنيات الأساسية',
    stackSub: 'أدوات متخصصة لبناء تجارب رقمية متكاملة.',
    status: 'متاح لتعاونات مختارة',
    footerNote: 'استقلالية في الرؤية. دقة في التنفيذ.'
  }
}

export const projects = [
  {
    id: '01',
    name: 'M&M CAFE',
    title: 'POS & LOYALTY ECOSYSTEM',
    url: 'https://m-and-m-cafe.vercel.app',
    tags: ['React', 'Supabase', 'QR Loyalty', 'POS', 'Analytics'],
    ar: 'منظومة متكاملة لإدارة الكافيهات تجمع بين المنيو الرقمي ونظام ولاء العملاء بـ QR Code مخصص لكل عميل للحصول على خصم في الزيارة الخامسة، مع لوحة تحكم للكاشير لمسح الأكواد بالكاميرا وتسجيل الطلبات، ولوحة إدارة شاملة لمتابعة المبيعات، إدارة المخزن وتواريخ الصلاحية والنواقص، وتصدير التقارير إلى Excel.',
    en: 'Full-stack cafe operations platform combining a digital menu, QR-code customer loyalty cards (5th-visit automated discount), camera-enabled cashier POS scanner, and an executive admin dashboard for sales analytics, inventory/expiry alerts, and Excel reporting.',
    visual: 'cafe'
  },
  {
    id: '02',
    name: 'CAFE AL FOUAD',
    title: 'SMART TABLE ORDERING',
    url: 'https://alfouad-cafe.vercel.app/?table=1',
    tags: ['React', 'Responsive UI', 'Bilingual', 'Smart URL'],
    ar: 'منيو رقمي تفاعلي ثنائي اللغة (عربي / إنجليزي) مصمم للطلب المباشر من الطاولات داخل الكافيه عبر تمرير رقم الطاولة في الرابط الذكي (?table=1) وحساب إجمالي الطلبات لحظياً.',
    en: 'Interactive bilingual (AR/EN) digital menu engineered for direct in-cafe table ordering via smart URL table parameters (?table=1) with real-time order calculation.',
    visual: 'menu'
  },
  {
    id: '03',
    name: 'AL FOUAD ROASTERY',
    title: 'DIGITAL STOREFRONT',
    url: 'https://al-fouad.vercel.app',
    tags: ['E-commerce', 'Product UI', 'Responsive', 'Brand'],
    ar: 'منصة رقمية وعرض تجاري متكامل لمنتجات البن والطحن بتجربة تصفح سريعة وهوية بصرية عصرية.',
    en: 'Modern digital storefront and product showcase platform tailored for coffee roastery products with fast browsing and refined visual identity.',
    visual: 'roastery'
  }
]

export const stack = ['C++', 'HTML5 / Canvas', 'JavaScript ES6+', 'Tailwind CSS', 'GSAP & Lenis', 'Supabase / SQL', 'Vercel']