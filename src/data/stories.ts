import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'shirt'
  | 'shoppingBag'
  | 'crown'
  | 'gem'
  | 'palette'
  | 'heart'
  | 'send';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-blazer',
    title: 'کت بلیزر',
    icon: 'crown',
    badge: 'جدید',
    slides: [
      {
        id: 'st-blazer-1',
        headline: 'کت بلیزر دو‌دکمه صورتی کالباسی',
        caption: 'برش خوش‌فرم و دکمه‌های هم‌رنگ پارچه برای یک استایل شیک، مدرن و روزمره.',
        accentLabel: 'کالکشن ویژه',
        targetProductId: 'mb-rose-blazer',
        gradientClass: 'from-[#261721] via-[#5e2943] to-[#24161e]',
      },
      {
        id: 'st-blazer-2',
        headline: 'انتخاب سایز و استعلام در دایرکت',
        caption: 'سایز مورد نظرت را در صفحه محصول انتخاب کن و خلاصه سبد را به دایرکت اینستاگرام بفرست.',
        accentLabel: 'راهنمای سفارش',
        targetProductId: 'mb-rose-blazer',
        gradientClass: 'from-[#22161e] via-[#4a2136] to-[#1e141a]',
      },
    ],
  },
  {
    id: 'story-satin',
    title: 'شومیز ساتن',
    icon: 'sparkles',
    badge: 'ترند',
    slides: [
      {
        id: 'st-satin-1',
        headline: 'شومیز ساتن یقه دراپه مدل پرل',
        caption: 'لطافت ابریشمی با رنگ شیری صدفی؛ مناسب زیر کت بلیزر یا ست مهمانی.',
        accentLabel: 'استایل ظریف',
        targetProductId: 'mb-satin-blouse',
        gradientClass: 'from-[#2c1f25] via-[#5d3d4a] to-[#21171c]',
      },
    ],
  },
  {
    id: 'story-dress',
    title: 'پیراهن میدی',
    icon: 'heart',
    slides: [
      {
        id: 'st-dress-1',
        headline: 'پیراهن میدی پلیسه مدل موو',
        caption: 'کمربند پارچه‌ای قابل تنظیم و رنگ رز یاسی لطیف برای استایل‌های دخترانه.',
        accentLabel: 'پیشنهاد فصل',
        targetProductId: 'mb-midi-dress',
        gradientClass: 'from-[#2a1922] via-[#683049] to-[#23151d]',
      },
    ],
  },
  {
    id: 'story-trousers',
    title: 'شلوار بگ',
    icon: 'shirt',
    slides: [
      {
        id: 'st-trousers-1',
        headline: 'شلوار بگ کمر بلند مدل تیلا',
        caption: 'تن‌خور آزاد و خط‌اتودار؛ پایه ثابت کمد لباس‌های مدرن و کژوال.',
        accentLabel: 'کمد کپسولی',
        targetProductId: 'mb-wide-trousers',
        gradientClass: 'from-[#261d1b] via-[#5a463c] to-[#1f1716]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف دوشی',
    icon: 'shoppingBag',
    badge: 'خاص',
    slides: [
      {
        id: 'st-bag-1',
        headline: 'کیف دوشی مینیمال مدل بلاش',
        caption: 'فرم ایستاده و قفل نقره‌ای ظریف برای کامل‌کردن تیپ روزانه و مهمانی.',
        accentLabel: 'اکسسوری شیک',
        targetProductId: 'mb-shoulder-bag',
        gradientClass: 'from-[#281b21] via-[#693a4d] to-[#21161b]',
      },
    ],
  },
  {
    id: 'story-heels',
    title: 'کفش ظریف',
    icon: 'gem',
    slides: [
      {
        id: 'st-heels-1',
        headline: 'پاشنه‌دار بندپشت ساتن مدل سِلیست',
        caption: 'رنگ صورتی گل‌سرخی هماهنگ با هویت مولتی برند شیراز برای استایل‌های چشمگیر.',
        accentLabel: 'پالت برند',
        targetProductId: 'mb-kitten-heels',
        gradientClass: 'from-[#2b1520] via-[#7c2b4f] to-[#21131a]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت پودری',
    icon: 'palette',
    slides: [
      {
        id: 'st-knit-1',
        headline: 'کاردیگان بافت دکمه مرواریدی رزا',
        caption: 'سبک، نرم و بسیار جوان‌پسند برای لایه‌پوشی در روزهای خنک شیراز.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'mb-knit-cardigan',
        gradientClass: 'from-[#281c22] via-[#5e394b] to-[#21161c]',
      },
    ],
  },
  {
    id: 'story-order',
    title: 'سفارش دایرکت',
    icon: 'send',
    slides: [
      {
        id: 'st-order-1',
        headline: 'ارسال از معالی‌آباد شیراز به سراسر ایران',
        caption: 'کالاهای مورد علاقه‌ات را به سبد اضافه کن و با یک کلیک متن سفارش را برای دایرکت اینستاگرام کپی کن.',
        accentLabel: 'خرید آسان',
        targetProductId: 'mb-trench-coat',
        gradientClass: 'from-[#21171e] via-[#592640] to-[#1e151a]',
      },
    ],
  },
];
