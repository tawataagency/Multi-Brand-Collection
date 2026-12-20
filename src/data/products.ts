import type { CategoryId } from './categories';

import pinkBlazerImg from '../assets/images/product_pink_blazer_1797759501719.jpg';
import satinBlouseImg from '../assets/images/product_satin_blouse_1797759501690.jpg';
import midiDressImg from '../assets/images/product_midi_dress_1797759502457.jpg';
import wideTrousersImg from '../assets/images/product_wide_trousers_1797759502204.jpg';
import shoulderBagImg from '../assets/images/product_shoulder_bag_1797759503008.jpg';
import trenchCoatSvg from '../assets/images/product_trench_coat.svg';
import knitCardiganSvg from '../assets/images/product_knit_cardigan.svg';
import pleatedSkirtSvg from '../assets/images/product_pleated_skirt.svg';
import kittenHeelsSvg from '../assets/images/product_kitten_heels.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'mb-rose-blazer',
    title: 'کت بلیزر دو‌دکمه زنانه مدل رز کژوال',
    englishModel: 'Rose Double-Breasted Blazer',
    brandName: 'Multi Brand Select',
    categoryId: 'outerwear',
    categoryLabel: 'کت و مانتو',
    image: pinkBlazerImg,
    gallery: [pinkBlazerImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'کت بلیزر دو‌دکمه با برش کمر‌دار خوش‌فرم، دکمه‌های هم‌رنگ پارچه و ایستایی مرتب برای استایل مدرن و روزمره.',
    fullDescription:
      'این کت بلیزر نمایشی یکی از انتخاب‌های شاخص مولتی برند شیراز برای ساختن یک استایل شیک، دخترانه و مرتب است. برش دقیق سرشانه‌ها و دکمه‌های روکش‌دار هم‌رنگ، ترکیب آن را با شومیز ساتن شیری یا شلوار بگ خنثی ساده و جذاب می‌کند. قیمت، موجودی و سایزبندی این کالا به‌عنوان نمونه طراحی ثبت شده است.',
    variants: [
      {
        id: 'blazer-rose-38',
        label: 'صورتی کالباسی · سایز ۳۸',
        colorName: 'صورتی کالباسی',
        colorHex: '#c87d8b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (S/M)',
        price: 2680000,
        originalPrice: 2980000,
        stock: 6,
        image: pinkBlazerImg,
      },
      {
        id: 'blazer-rose-40',
        label: 'صورتی کالباسی · سایز ۴۰',
        colorName: 'صورتی کالباسی',
        colorHex: '#c87d8b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (M/L)',
        price: 2680000,
        originalPrice: 2980000,
        stock: 4,
        image: pinkBlazerImg,
      },
      {
        id: 'blazer-plum-40',
        label: 'آلبالویی دودی · سایز ۴۰',
        colorName: 'آلبالویی دودی',
        colorHex: '#6c384b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (M/L)',
        price: 2790000,
        stock: 0,
        image: pinkBlazerImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کت بلیزر زنانه دو‌دکمه (نمونه نمایشی)' },
      { label: 'جنس پارچه', value: 'کرپ مازراتی لطیف با آستر سبک تنفسی' },
      { label: 'قواره و تن‌خور', value: 'استاندارد (Regular Fit) با کمر خوش‌فرم' },
      { label: 'مناسب فصل', value: 'بهار، پاییز و استایل چهارفصل سرپوشیده' },
      { label: 'نحوه ثبت سفارش', value: 'ارسال خلاصه سبد خرید در دایرکت اینستاگرام' },
    ],
    faqs: [
      {
        question: 'چطور سایز مناسب کت بلیزر را انتخاب کنیم؟',
        answer: 'برای تن‌خور استاندارد، سایز همیشگی خود را انتخاب کنید؛ اگر قصد دارید زیر کت بافت ضخیم‌تر بپوشید، یک سایز بالاتر پیشنهاد می‌شود. این راهنما برای پیش‌نمایش درج شده است.',
      },
      {
        question: 'ثبت سفارش و ارسال به شهرهای دیگر چگونه انجام می‌شود؟',
        answer: 'کالاها از معالی‌آباد شیراز به سراسر ایران ارسال می‌شوند. برای استعلام موجودی دقیق و نهایی‌کردن خرید، خلاصه سبد را کپی و به دایرکت اینستاگرام ارسال کنید.',
      },
    ],
  },
  {
    id: 'mb-satin-blouse',
    title: 'شومیز ساتن ابریشمی یقه دراپه مدل پرل',
    englishModel: 'Pearl Draped Satin Blouse',
    brandName: 'Multi Brand Select',
    categoryId: 'tops',
    categoryLabel: 'شومیز و بافت',
    image: satinBlouseImg,
    gallery: [satinBlouseImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'شومیز لطیف با درخشش ملایم ساتن، یقه آبشاری ظریف و دکمه‌های صدفی مناسب مهمانی و زیر کت.',
    fullDescription:
      'شومیز ساتن مدل پرل انتخابی لطیف و کاربردی برای کامل‌کردن استایل‌های کژوال‌شیک، قرارهای دوستانه و مهمانی‌های نیمه‌رسمی است. دکمه‌های هم‌رنگ جلو و سرآستین بلند، ظاهر آن را بسیار مرتب نشان می‌دهد.',
    variants: [
      {
        id: 'blouse-ivory-s',
        label: 'شیری صدفی · سایز S',
        colorName: 'شیری صدفی',
        colorHex: '#ede4d8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S (۳۶-۳۸)',
        price: 1490000,
        originalPrice: 1750000,
        stock: 9,
        image: satinBlouseImg,
      },
      {
        id: 'blouse-ivory-m',
        label: 'شیری صدفی · سایز M',
        colorName: 'شیری صدفی',
        colorHex: '#ede4d8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (۳۸-۴۰)',
        price: 1490000,
        originalPrice: 1750000,
        stock: 7,
        image: satinBlouseImg,
      },
      {
        id: 'blouse-blush-l',
        label: 'رز روشن · سایز L',
        colorName: 'رز روشن',
        colorHex: '#e6b8c4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز L (۴۰-۴۲)',
        price: 1550000,
        stock: 5,
        image: satinBlouseImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'شومیز زنانه یقه دراپه (نمونه)' },
      { label: 'جنس پارچه', value: 'ساتن ابریشمی نرم با جلوه براق ملایم' },
      { label: 'نگهداری و شست‌وشو', value: 'شست‌وشوی ملایم با آب سرد و اتوی بخار از پشت' },
      { label: 'استایل پیشنهادی', value: 'هماهنگ با کت بلیزر و شلوار بگ کمر بلند' },
    ],
    faqs: [
      {
        question: 'آیا پارچه شومیز بدن‌نما است؟',
        answer: 'پارچه ساتن این مدل نمایشی با تراکم متوسط در نظر گرفته شده و ایستایی لطیف و پوشاننده‌ای دارد.',
      },
    ],
  },
  {
    id: 'mb-midi-dress',
    title: 'پیراهن میدی پلیسه کمربنددار مدل موو',
    englishModel: 'Mauve Pleated Midi Dress',
    brandName: 'Multi Brand Select',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و ست',
    image: midiDressImg,
    gallery: [midiDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 3,
    shortDescription:
      'پیراهن میدی دخترانه با پلیسه‌های ریز یکدست، یقه گرد کلاسیک و کمربند پارچه‌ای قابل تنظیم.',
    fullDescription:
      'مدل موو برای علاقه‌مندان به استایل‌های ظریف، رمانتیک و امروزی طراحی شده است. قد میدی و فرم کلوش پلیسه حرکت بسیار زیبایی در راه رفتن ایجاد می‌کند و کمربند گره‌ای هم‌جنس، تناسب کمر را تنظیم می‌کند.',
    variants: [
      {
        id: 'dress-mauve-36',
        label: 'رز یاسی · سایز ۳۶',
        colorName: 'رز یاسی',
        colorHex: '#b38a91',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (XS/S)',
        price: 2390000,
        originalPrice: 2690000,
        stock: 5,
        image: midiDressImg,
      },
      {
        id: 'dress-mauve-38',
        label: 'رز یاسی · سایز ۳۸',
        colorName: 'رز یاسی',
        colorHex: '#b38a91',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (S/M)',
        price: 2390000,
        originalPrice: 2690000,
        stock: 8,
        image: midiDressImg,
      },
      {
        id: 'dress-berry-40',
        label: 'صورتی توتی · سایز ۴۰',
        colorName: 'صورتی توتی',
        colorHex: '#9d4a6e',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (M/L)',
        price: 2450000,
        stock: 3,
        image: midiDressImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پیراهن میدی پلیسه زنانه (نمونه)' },
      { label: 'جنس پارچه', value: 'حریر کرپ ریز‌پلیسه با آستر داخلی نرم' },
      { label: 'قد لباس', value: 'میدی (حدود ۱۱۸ تا ۱۲۲ سانتی‌متر)' },
      { label: 'اکسسوری همراه', value: 'کمربند پارچه‌ای هم‌رنگ قابل جدا شدن' },
    ],
    faqs: [
      {
        question: 'پلیسه‌های پیراهن بعد از شست‌وشو می‌مانند؟',
        answer: 'برای ماندگاری پلیسه‌ها، شست‌وشوی دستی با آب سرد و خشک‌کردن روی چوب‌لباسی بدون فشردن شدید پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'mb-wide-trousers',
    title: 'شلوار پارچه‌ای بگ کمر بلند مدل تیلا',
    englishModel: 'Tailored Wide-Leg Trousers',
    brandName: 'Multi Brand Select',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: wideTrousersImg,
    gallery: [wideTrousersImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شلوار بگ خط‌اتودار با کمر بلند، پیلی‌های ظریف جلو و تن‌خور آزاد و مدرن برای استایل روزمره.',
    fullDescription:
      'شلوار تیلا یکی از پایه‌های اصلی کمد کپسولی زنانه است. رنگ بژ دودی به‌راحتی با شومیز شیری، کت صورتی، بافت‌های روشن و کیف‌های مینیمال هماهنگ می‌شود و قد پا را کشیده‌تر نشان می‌دهد.',
    variants: [
      {
        id: 'trouser-taupe-36',
        label: 'بژ دودی · سایز ۳۶',
        colorName: 'بژ دودی',
        colorHex: '#9d8876',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶',
        price: 1690000,
        originalPrice: 1920000,
        stock: 10,
        image: wideTrousersImg,
      },
      {
        id: 'trouser-taupe-38',
        label: 'بژ دودی · سایز ۳۸',
        colorName: 'بژ دودی',
        colorHex: '#9d8876',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸',
        price: 1690000,
        originalPrice: 1920000,
        stock: 6,
        image: wideTrousersImg,
      },
      {
        id: 'trouser-espresso-40',
        label: 'قهوه‌ای تیره · سایز ۴۰',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#4b3b34',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰',
        price: 1750000,
        stock: 4,
        image: wideTrousersImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'شلوار بگ پارچه‌ای زنانه (نمونه)' },
      { label: 'جنس پارچه', value: 'فاستونی لطیف چهارفصل با افت نرم' },
      { label: 'فرم فاق و کمر', value: 'فاق بلند (High-Waisted) با پل کمربند' },
      { label: 'قد شلوار', value: 'حدود ۱۰۵ تا ۱۰۸ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا برای استایل روزمره و کژوال هم مناسب است؟',
        answer: 'بله، هم با کتانی سفید برای استایل روزمره و هم با کفش پاشنه‌دار ظریف برای مهمانی هماهنگ می‌شود.',
      },
    ],
  },
  {
    id: 'mb-shoulder-bag',
    title: 'کیف دوشی مینیمال قفل فلزی مدل بلاش',
    englishModel: 'Blush Structured Shoulder Bag',
    brandName: 'Multi Brand Select',
    categoryId: 'accessories',
    categoryLabel: 'کیف و کفش',
    image: shoulderBagImg,
    gallery: [shoulderBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کیف دوشی با فرم ایستاده، چرم مصنوعی دانه‌درشت و قفل نقره‌ای ظریف مناسب استایل‌های دخترانه.',
    fullDescription:
      'کیف دوشی مدل بلاش فضای داخلی منظمی برای گوشی، کیف‌پول کوچک و لوازم روزمره دارد و با بند قابل تنظیم روی شانه یا به‌صورت کراس‌بادی قابل استفاده است.',
    variants: [
      {
        id: 'bag-blush',
        label: 'صورتی پودری · قفل نقره‌ای',
        colorName: 'صورتی پودری',
        colorHex: '#d8b5b9',
        optionGroupLabel: 'نوع بند',
        optionValue: 'بند دوشی و بلند قابل تنظیم',
        price: 1850000,
        originalPrice: 2150000,
        stock: 8,
        image: shoulderBagImg,
      },
      {
        id: 'bag-plum',
        label: 'آلبالویی تیره · قفل نقره‌ای',
        colorName: 'آلبالویی تیره',
        colorHex: '#5a2e43',
        optionGroupLabel: 'نوع بند',
        optionValue: 'بند دوشی و بلند قابل تنظیم',
        price: 1850000,
        stock: 5,
        image: shoulderBagImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کیف دوشی و کراس‌بادی زنانه (نمونه)' },
      { label: 'جنس رویه', value: 'چرم صنعتی لطیف بافت پبل (Pebbled)' },
      { label: 'یراق‌آلات', value: 'قفل فشاری رنگ نقره‌ای روشن' },
      { label: 'ابعاد تقریبی', value: '۲۲ × ۱۴ × ۷ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا گوشی‌های بزرگ داخل کیف جا می‌شوند؟',
        answer: 'بله، ابعاد داخلی این مدل نمایشی برای قرار گرفتن گوشی هوشمند استاندارد و اقلام ضروری روزمره طراحی شده است.',
      },
    ],
  },
  {
    id: 'mb-trench-coat',
    title: 'ترنچ کت کوتاه کمربنددار مدل کرم شیک',
    englishModel: 'Cropped Belted Trench Coat',
    brandName: 'Multi Brand Select',
    categoryId: 'outerwear',
    categoryLabel: 'کت و مانتو',
    image: trenchCoatSvg,
    gallery: [trenchCoatSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ترنچ کت مدرن با یقه برگردان، کمربند سگک‌دار و رنگ کرم خاکی هماهنگ با استایل‌های پاییزی و بهاری.',
    fullDescription:
      'ترنچ کت یکی از ماندگارترین انتخاب‌های پوشاک زنانه است. در نسخه نمایشی کرم شیک، دو ردیف دکمه کنتراست، جیب‌های دردار و کمربند کمر جلوه‌ای مرتب و خاص به استایل خیابانی می‌بخشند.',
    variants: [
      {
        id: 'trench-beige-free',
        label: 'کرم خاکی · فری‌سایز ۳۶ تا ۴۲',
        colorName: 'کرم خاکی',
        colorHex: '#ccb39e',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶-۴۲)',
        price: 3150000,
        originalPrice: 3490000,
        stock: 5,
        image: trenchCoatSvg,
      },
      {
        id: 'trench-cocoa-free',
        label: 'کاکائویی روشن · فری‌سایز ۳۶ تا ۴۲',
        colorName: 'کاکائویی روشن',
        colorHex: '#9e816e',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶-۴۲)',
        price: 3150000,
        stock: 3,
        image: trenchCoatSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'ترنچ کت بهاره و پاییزه (نمونه)' },
      { label: 'جنس پارچه', value: 'گاباردین سبک ضدچروک با آستر داخلی' },
      { label: 'سایزبندی', value: 'فری‌سایز آزاد با کمربند تنظیم کمر' },
    ],
    faqs: [],
  },
  {
    id: 'mb-knit-cardigan',
    title: 'کاردیگان بافت ظریف دکمه مرواریدی مدل رزا',
    englishModel: 'Rosa Pearl Knit Cardigan',
    brandName: 'Multi Brand Select',
    categoryId: 'tops',
    categoryLabel: 'شومیز و بافت',
    image: knitCardiganSvg,
    gallery: [knitCardiganSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'بافت یقه هفت سبک با دکمه‌های مرواریدی لطیف و رنگ صورتی پودری دخترانه.',
    fullDescription:
      'کاردیگان بافت مدل رزا هم به‌تنهایی و هم روی تاپ یا شومیز ساده برای استایل روزمره و دانشگاهی انتخابی نرم، راحت و بسیار جوان‌پسند است.',
    variants: [
      {
        id: 'cardigan-pink-free',
        label: 'صورتی پودری · فری‌سایز',
        colorName: 'صورتی پودری',
        colorHex: '#e5c1cf',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶-۴۲)',
        price: 1320000,
        originalPrice: 1580000,
        stock: 11,
        image: knitCardiganSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کاردیگان بافت دکمه‌دار (نمونه)' },
      { label: 'جنس پارچه', value: 'بافت نخی نرم با کشسانی متعادل' },
      { label: 'جزئیات', value: 'دکمه‌های مرواریدی هم‌رنگ و سرآستین کشباف' },
    ],
    faqs: [],
  },
  {
    id: 'mb-pleated-skirt',
    title: 'دامن میدی پلیسه کمر‌تخت مدل آلوچه',
    englishModel: 'Plum Pleated Midi Skirt',
    brandName: 'Multi Brand Select',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'دامن میدی پلیسه با رنگ بادمجانی تیره، کمر مرتب و ایستایی ریزشی هماهنگ با شومیز روشن.',
    fullDescription:
      'رنگ آلوچه‌ای عمیق این دامن با شومیزهای شیری و کاردیگان‌های صورتی پاستلی کنتراست شیکی می‌سازد و برای استایل‌های کژوال و مهمانی کاربردی است.',
    variants: [
      {
        id: 'skirt-plum-std',
        label: 'آلوچه‌ای تیره · سایز ۳۶-۴۰',
        colorName: 'آلوچه‌ای تیره',
        colorHex: '#4a3642',
        optionGroupLabel: 'سایز',
        optionValue: 'کمر کشی مخفی (مناسب ۳۶-۴۰)',
        price: 1290000,
        stock: 9,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'دامن میدی پلیسه زنانه (نمونه)' },
      { label: 'جنس پارچه', value: 'کرپ ریز‌پلیسه با ایستایی سبک' },
      { label: 'قد دامن', value: 'حدود ۸۲ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'mb-kitten-heels',
    title: 'کفش پاشنه‌دار بندپشت ساتن مدل سِلیست',
    englishModel: 'Celeste Rose Slingback Heels',
    brandName: 'Multi Brand Select',
    categoryId: 'accessories',
    categoryLabel: 'کیف و کفش',
    image: kittenHeelsSvg,
    gallery: [kittenHeelsSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'کفش پاشنه ظریف با رنگ صورتی گل‌سرخی و بند پشت پا مناسب تکمیل استایل‌های مجلسی و مدرن.',
    fullDescription:
      'مدل سِلیست با الهام از پالت رنگی برند مولتی برند شیراز، انتخابی چشمگیر در کنار پیراهن میدی یا شلوار بگ است.',
    variants: [
      {
        id: 'heel-rose-37',
        label: 'صورتی گل‌سرخی · سایز ۳۷',
        colorName: 'صورتی گل‌سرخی',
        colorHex: '#d96e99',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۷',
        price: 2190000,
        originalPrice: 2490000,
        stock: 4,
        image: kittenHeelsSvg,
      },
      {
        id: 'heel-rose-38',
        label: 'صورتی گل‌سرخی · سایز ۳۸',
        colorName: 'صورتی گل‌سرخی',
        colorHex: '#d96e99',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۸',
        price: 2190000,
        originalPrice: 2490000,
        stock: 6,
        image: kittenHeelsSvg,
      },
      {
        id: 'heel-rose-39',
        label: 'صورتی گل‌سرخی · سایز ۳۹',
        colorName: 'صورتی گل‌سرخی',
        colorHex: '#d96e99',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۹',
        price: 2190000,
        stock: 2,
        image: kittenHeelsSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کفش پاشنه‌دار بندپشت زنانه (نمونه)' },
      { label: 'جنس رویه', value: 'ساتن لطیف با آستر داخلی نرم' },
      { label: 'ارتفاع پاشنه', value: 'حدود ۶.۵ سانتی‌متر' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
