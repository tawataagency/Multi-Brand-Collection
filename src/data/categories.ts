export type CategoryId =
  | 'all'
  | 'outerwear'
  | 'tops'
  | 'dresses'
  | 'bottoms'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک و اکسسوری‌های منتخب مولتی برند شیراز',
  },
  {
    id: 'outerwear',
    title: 'کت و مانتو',
    shortTitle: 'کت و مانتو',
    description: 'کت‌های بلیزر دو‌دکمه، ترنچ کت‌های کوتاه و استایل‌های بیرونی شیک',
  },
  {
    id: 'tops',
    title: 'شومیز و بافت',
    shortTitle: 'شومیز',
    description: 'شومیزهای ساتن ابریشمی، کاردیگان‌های ظریف و بالاتنه‌های کژوال',
  },
  {
    id: 'dresses',
    title: 'پیراهن و ست',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های میدی پلیسه و مدل‌های دخترانه برای مهمانی و استایل روزمره',
  },
  {
    id: 'bottoms',
    title: 'شلوار و دامن',
    shortTitle: 'شلوار و دامن',
    description: 'شلوارهای بگ کمر بلند و دامن‌های پلیسه خوش‌فرم',
  },
  {
    id: 'accessories',
    title: 'کیف و کفش',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های دوشی مینیمال و کفش‌های پاشنه‌دار ظریف برای تکمیل استایل',
  },
];
