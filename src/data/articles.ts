import heroEditorialImg from '../assets/images/hero_fashion_editorial_1797759501792.jpg';
import pinkBlazerImg from '../assets/images/product_pink_blazer_1797759501719.jpg';
import satinBlouseImg from '../assets/images/product_satin_blouse_1797759501690.jpg';
import wideTrousersImg from '../assets/images/product_wide_trousers_1797759502204.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-capsule-wardrobe',
    title: 'چطور با چند آیتم خاص، یک کمد لباس شیک و کاربردی بسازیم؟',
    excerpt:
      'راهنمای ست‌کردن کت بلیزر صورتی کالباسی، شومیز ساتن شیری و شلوار بگ خنثی برای استایل روزمره تا مهمانی.',
    content: [
      'برای داشتن استایل‌های متنوع بدون شلوغ‌کردن کمد، کافی است روی چند آیتم پایه با برش تمیز و رنگ‌های هماهنگ سرمایه‌گذاری کنید.',
      'ترکیب یک کت بلیزر با رنگ لطیف در کنار شومیز ساتن شیری و شلوار بگ بژ یا قهوه‌ای، هم در قرارهای روزمره و هم در مهمانی‌های نیمه‌رسمی جلوه‌ای مرتب و امروزی می‌سازد.',
      'افزودن یک کیف دوشی مینیمال یا کفش بندپشت ظریف به‌راحتی حس‌وحال کل استایل را از کژوال به شیک مجلسی تغییر می‌دهد.',
    ],
    author: 'تحریریه مولتی برند شیراز',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroEditorialImg,
    featured: true,
  },
  {
    id: 'art-satin-care',
    title: 'اصول نگهداری و شست‌وشوی شومیزهای ساتن و لباس‌های پلیسه',
    excerpt: 'نکات ساده برای حفظ لطافت، درخشش پارچه و ماندگاری خط پلیسه‌ها در استفاده طولانی.',
    content: [
      'شومیزهای ساتن بهتر است با آب سرد و شوینده ملایم شسته شوند و به‌جای فشردن شدید، روی حوله تمیز یا چوب‌لباسی خشک گردند.',
      'برای اتوکشی، از حرارت ملایم بخار در پشت پارچه استفاده کنید تا درخشش طبیعی ساتن حفظ شود.',
    ],
    author: 'راهنمای مراقبت',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: satinBlouseImg,
  },
  {
    id: 'art-blazer-fit',
    title: 'راهنمای انتخاب سایز کت بلیزر زنانه بر اساس استایل شخصی',
    excerpt: 'تفاوت تن‌خور کمر‌دار و آزاد برای اینکه دقیق‌ترین انتخاب را پیش از ثبت سفارش در دایرکت داشته باشید.',
    content: [
      'اگر به استایل مرتب و رسمی علاقه دارید، سرشانه کت باید دقیقاً روی خط شانه بنشیند و دکمه‌ها بدون کشیدگی بسته شوند.',
      'برای استایل‌های لایه‌لایه در فصل‌های خنک‌تر، انتخاب یک سایز آزادتر امکان ست‌کردن کت روی بافت‌های ظریف را می‌دهد.',
    ],
    author: 'تحریریه مولتی برند شیراز',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: pinkBlazerImg,
  },
  {
    id: 'art-wide-leg',
    title: 'با شلوار بگ کمر بلند چه کفش و بالاتنه‌ای بپوشیم؟',
    excerpt: 'ایده‌های ساده برای ایجاد تعادل قد و فرم در استایل‌های مدرن زنانه و دخترانه.',
    content: [
      'شلوارهای بگ کمر بلند در کنار شومیزهای داخل شلوار یا کاردیگان‌های کوتاه‌تر، نسبت قدی بسیار جذابی ایجاد می‌کنند و با کتانی مینیمال یا پاشنه‌دار ظریف عالی دیده می‌شوند.',
    ],
    author: 'تحریریه مولتی برند شیراز',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: wideTrousersImg,
  },
];
