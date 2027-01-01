/**
 * designs.js — UI design work.
 * ▸ `image`: one wide picture, or `phones`: three phone screens shown side by side on `tint`.
 * ▸ `figma`: sharing must be "Anyone with the link can view".
 */
export const designs = [
  {
    id: 'todo',
    title: 'To Do List',
    description: 'Mobile app and web admin dashboard: 23 app screens and 10 dashboard screens for usage, users and reports.',
    descriptionAr: 'تطبيق موبايل ولوحة تحكم ويب: 23 شاشة للتطبيق و10 شاشات للوحة يتابع منها المدير الاستخدام والمستخدمين والتقارير.',
    image: '/ui/todo-dashboard.webp',
    figma: 'https://www.figma.com/design/dbXMlAXr7zZnRaaZ63nD35/Untitled',
  },
  {
    id: 'fsah',
    title: 'FSAH',
    description: 'Store and maintenance booking app: around 40 screens from sign-in to payment, including the empty, loading and error cases.',
    descriptionAr: 'تطبيق متجر وحجز صيانة: نحو 40 شاشة من تسجيل الدخول حتى الدفع، ومنها حالات التحميل والخطأ والصفحات الفارغة.',
    phones: ['/apps/fsah-services.webp', '/apps/fsah-home.webp', '/apps/fsah-calendar.webp'],
    tint: '#cfe8f7',
    figma: 'https://www.figma.com/design/M7NNgHU0nAqqjiYfNgtt2s/Untitled?node-id=0-1',
  },
]
