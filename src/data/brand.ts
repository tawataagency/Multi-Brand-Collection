export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  collectionName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  location: string;
  shippingCoverage: string;
  orderMethod: string;
  orderNote: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE = import.meta.env.BASE_URL ?? '/';
const LOGO_ASSET = `${BASE}assets/aistudio/762864642_18149569723516601_727823451315162902_n_5e7968f2.jpg`;

export const BRAND: BrandConfig = {
  id: 'multibrand_shiraz',
  persianName: 'مولتی برند شیراز',
  latinName: 'multibrand',
  collectionName: 'Multi Brand Collection',
  domainTitle: 'پوشاک زنانه و دخترانه از برندهای متنوع',
  slogan: 'انتخاب‌های خاص برای استایل تو',
  description:
    'مولتی برند شیراز (Multi Brand Collection) فروشگاه آنلاین پوشاک زنانه و دخترانه در معالی‌آباد شیراز است؛ با تمرکز بر لباس‌های خاص، شیک و ترند برای استایل‌های مدرن، کژوال و روزمره و ارسال به سراسر ایران.',
  location: 'شیراز، معالی‌آباد',
  shippingCoverage: 'ارسال به سراسر ایران',
  orderMethod: 'ثبت سفارش از طریق دایرکت اینستاگرام',
  orderNote:
    'برای نهایی‌کردن سفارش و استعلام موجودی دقیق هر سایز، خلاصه سبد خرید را کپی کنید و در دایرکت اینستاگرام ارسال نمایید.',
  previewNotice:
    'پیش‌نمایش طراحی؛ مدل‌ها، قیمت‌ها، موجودی و تخفیف‌ها به‌صورت نمایشی ثبت شده‌اند.',
  logoUrl: LOGO_ASSET,
  palette: {
    primary: '#c83b75',
    primaryHover: '#ad2f63',
    primarySoft: 'rgba(200, 59, 117, 0.11)',
    secondary: '#8f4f6d',
    background: '#fbf8f9',
    surface: '#ffffff',
    surfaceAlt: '#f4edf0',
    text: '#1e161b',
    muted: '#6b5862',
    border: '#e8dce2',
    dark: '#21171e',
    darkElevated: '#2f212b',
  },
  searchKeywords: [
    'کت بلیزر',
    'شومیز ساتن',
    'پیراهن میدی',
    'شلوار بگ',
    'ترنچ کت',
    'کیف دوشی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
