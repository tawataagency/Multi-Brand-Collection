import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_fashion_editorial_1797759501792.jpg';
import pinkBlazerImg from '../assets/images/product_pink_blazer_1797759501719.jpg';
import satinBlouseImg from '../assets/images/product_satin_blouse_1797759501690.jpg';
import midiDressImg from '../assets/images/product_midi_dress_1797759502457.jpg';
import wideTrousersImg from '../assets/images/product_wide_trousers_1797759502204.jpg';
import shoulderBagImg from '../assets/images/product_shoulder_bag_1797759503008.jpg';
import trenchCoatSvg from '../assets/images/product_trench_coat.svg';
import kittenHeelsSvg from '../assets/images/product_kitten_heels.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کالکشن ویژه مولتی برند شیراز',
    title: 'انتخاب‌های خاص برای استایل تو',
    subtitle:
      'جدیدترین کت‌های بلیزر، شومیزهای ساتن و پوشاک دخترانه ترند با امکان ثبت سفارش سریع از طریق دایرکت اینستاگرام',
    ctaLabel: 'مشاهده کت بلیزر رز',
    targetProductId: 'mb-rose-blazer',
    image: heroEditorialImg,
    gradientBg: 'from-[#21171e] via-[#341f2c] to-[#52273d]',
  },
  {
    id: 'slide-dresses',
    eyebrow: 'ظرافت در استایل دخترانه',
    title: 'پیراهن‌های میدی و شومیز ساتن',
    subtitle:
      'پارچه‌های لطیف، رنگ‌بندی پاستلی و برش‌های مدرن برای مهمانی‌ها، قرارهای دوستانه و استفاده روزمره',
    ctaLabel: 'دیدن پیراهن میدی موو',
    targetProductId: 'mb-midi-dress',
    image: midiDressImg,
    gradientBg: 'from-[#261721] via-[#462537] to-[#2c1925]',
  },
  {
    id: 'slide-accessories',
    eyebrow: 'تکمیل‌کننده نهایی تیپ تو',
    title: 'کیف‌های دوشی و کفش‌های ظریف',
    subtitle:
      'اکسسوری‌های مینیمال با رنگ‌بندی صورتی پودری و آلوچه‌ای برای هماهنگی کامل با استایل روزمره و شیک تو',
    ctaLabel: 'مشاهده کیف و کفش',
    targetCategory: 'accessories',
    image: shoulderBagImg,
    gradientBg: 'from-[#21171e] via-[#3e2230] to-[#271822]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-outerwear',
    tag: 'استایل بیرونی',
    title: 'کت بلیزر و ترنچ کت',
    subtitle: 'مدل‌های ترند بهاره و پاییزی',
    categoryId: 'outerwear',
    image: pinkBlazerImg,
    surfaceGradient: 'from-[#281b24] via-[#452639] to-[#7a3154]',
  },
  {
    id: 'quad-tops',
    tag: 'ظریف و لطیف',
    title: 'شومیز ساتن و بافت',
    subtitle: 'مناسب زیر کت و روزمره',
    categoryId: 'tops',
    image: satinBlouseImg,
    surfaceGradient: 'from-[#261c22] via-[#422a35] to-[#6d3d55]',
  },
  {
    id: 'quad-dresses',
    tag: 'استایل دخترانه',
    title: 'پیراهن‌های میدی و ست',
    subtitle: 'پلیسه‌های ریز و خوش‌فرم',
    categoryId: 'dresses',
    image: midiDressImg,
    surfaceGradient: 'from-[#2d1825] via-[#53263e] to-[#87335d]',
  },
  {
    id: 'quad-accessories',
    tag: 'جزئیات خاص',
    title: 'کیف دوشی و پاشنه‌دار',
    subtitle: 'تکمیل‌کننده شیک استایل',
    categoryId: 'accessories',
    image: kittenHeelsSvg,
    surfaceGradient: 'from-[#241820] via-[#3b2231] to-[#6b2f4d]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 's-minimal', name: 'Minimal Chic', subtitle: 'استایل‌های ساده و مرتب' },
  { id: 's-casual', name: 'Everyday Casual', subtitle: 'لباس‌های راحت روزمره' },
  { id: 's-soft', name: 'Soft Feminine', subtitle: 'رنگ‌بندی لطیف و دخترانه' },
  { id: 's-tailored', name: 'Tailored Line', subtitle: 'کت بلیزر و شلوار بگ' },
  { id: 's-party', name: 'Evening Edit', subtitle: 'پیراهن‌های میدی و ساتن' },
  { id: 's-trend', name: 'Seasonal Trend', subtitle: 'مدل‌های ترند فصل' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 's-capsule', name: 'Capsule Closet', subtitle: 'ست‌های هماهنگ چهارفصل' },
  { id: 's-blush', name: 'Blush Palette', subtitle: 'تناژهای صورتی و شیری' },
  { id: 's-street', name: 'Modern Street', subtitle: 'استایل خیابانی جوان‌پسند' },
  { id: 's-acc', name: 'Bag & Heels', subtitle: 'کیف دوشی و کفش ظریف' },
  { id: 's-knit', name: 'Soft Knitwear', subtitle: 'بافت‌ها و کاردیگان‌ها' },
  { id: 's-shiraz', name: 'Maali Abad Edit', subtitle: 'ارسال از شیراز به سراسر ایران' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-bottoms',
    title: 'شلوارهای بگ و دامن پلیسه',
    subtitle: 'ترکیب‌های خوش‌فرم برای کشیده‌تر نشان‌دادن استایل',
    categoryId: 'bottoms',
    image: wideTrousersImg,
  },
  {
    id: 'spot-outerwear',
    title: 'کت و ترنچ کت‌های فصل',
    subtitle: 'انتخاب‌های کاربردی از برندهای متنوع برای تمام روز',
    categoryId: 'outerwear',
    image: trenchCoatSvg,
  },
];
