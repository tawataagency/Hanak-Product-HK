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
  domainTitle: string;
  slogan: string;
  sloganEn: string;
  description: string;
  previewNotice: string;
  orderChannel: string;
  telegramChannel: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'hanak',
  persianName: 'هانَک',
  latinName: 'Hanak Product | HK',
  domainTitle: 'فروشگاه آنلاین پوشاک زنانه و دخترانه',
  slogan: 'با لباسی که می‌پوشی، احساس خوبی داشته باش',
  sloganEn: 'Feel good in what you wear',
  description:
    'هانَک (Hanak Product | HK) فروشگاه آنلاین انواع پوشاک زنانه و دخترانه با تمرکز بر استایل‌های مینیمال، کژوال، روزمره و پوشاک شیک و راحت است. هدف ما ساختن حس خوب در استایل روزانه و همراهی مطمئن در پیگیری سفارش‌هاست.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، رنگ‌بندی‌ها و موجودی نمایش‌شده نمونه هستند.',
  orderChannel: 'ثبت سفارش از طریق دایرکت اینستاگرام',
  telegramChannel: 'Hanakproduct',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/331457619_1286162835298862_2634060167628757046_n_1bd8cec8.jpg`,
  palette: {
    primary: '#735545',
    primaryHover: '#5e4437',
    primarySoft: 'rgba(140, 107, 87, 0.14)',
    secondary: '#6b7a63',
    background: '#f8f4f0',
    surface: '#ffffff',
    surfaceAlt: '#f0e8e0',
    text: '#3d2e25',
    muted: '#725d50',
    border: '#e4d8cd',
    dark: '#8c6b57',
    darkElevated: '#7a5b49',
  },
  searchKeywords: [
    'مانتو لینن',
    'شومیز نخی',
    'بافت ریب',
    'شلوار واید لگ',
    'دورس مینیمال',
    'ست راحتی',
    'شال و کیف',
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
