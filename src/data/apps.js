/**
 * apps.js — mobile apps.
 * ▸ `poster`: public/posters/{id}.webp, 16:9.
 * ▸ `figma`: the design file. Its sharing must be "Anyone with the link can view", or visitors see an error page.
 * ▸ Once an app is published, set `store` to its store URL: "Launching soon" turns into a link.
 */
export const apps = [
  {
    id: 'fateerah',
    title: 'Al-Fateerah Al-Dimashqiah',
    titleAr: 'الفطيرة الدمشقية',
    description: 'Ordering app for a Damascene bakery: pick pies, manakish and sweets with add-ons, choose pickup or delivery, pay online and follow the order.',
    descriptionAr: 'تطبيق طلبات لمخبز دمشقي: اختيار الفطائر والمناقيش والحلويات مع الإضافات، والاستلام أو التوصيل، والدفع الإلكتروني، ومتابعة الطلب.',
    figma: null,
    store: null,
  },
  {
    id: 'fsah',
    title: 'FSAH',
    description: 'Home supplies and maintenance in one app: buy plumbing and electrical products, or book a technician for the time that suits you.',
    descriptionAr: 'مستلزمات المنزل وصيانته في تطبيق واحد: شراء الأدوات الصحية والكهربائية، أو حجز فني في الموعد المناسب.',
    figma: 'https://www.figma.com/design/M7NNgHU0nAqqjiYfNgtt2s/Untitled?node-id=0-1',
    store: null,
  },
  {
    id: 'todo',
    title: 'To Do List',
    description: 'Organises the day: tasks by priority and category, a focus timer, and reminders before each task is due.',
    descriptionAr: 'تطبيق لتنظيم اليوم: مهام حسب الأولوية والتصنيف، ومؤقت للتركيز، وتذكير قبل موعد كل مهمة.',
    figma: 'https://www.figma.com/design/dbXMlAXr7zZnRaaZ63nD35/Untitled',
    store: null,
  },
]
