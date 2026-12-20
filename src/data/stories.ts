import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'sparkles'
  | 'shoppingBag'
  | 'layers'
  | 'sun'
  | 'heart'
  | 'palette'
  | 'packageCheck';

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
    id: 'story-manto',
    title: 'مانتو لینن',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'مانتو لینن اورسایز مدل صبا',
        caption: 'فرم آزاد، رنگ کرم شنی و دو جیب کاربردی — انتخابی خنک و شیک برای روزمره.',
        accentLabel: 'کالکشن مینیمال',
        targetProductId: 'hanak-linen-manto',
        gradientClass: 'from-[#8c6b57] via-[#7a5b49] to-[#654a3b]',
      },
      {
        id: 'st-1-2',
        headline: 'ترکیب آسان با شلوار واید لگ',
        caption: 'رنگ‌های خنثی هانَک کمک می‌کنند با چند آیتم پایه ده‌ها استایل تازه بسازید.',
        accentLabel: 'پیشنهاد ست',
        targetProductId: 'hanak-wide-trousers',
        gradientClass: 'from-[#94735e] via-[#81614e] to-[#6b4f3e]',
      },
    ],
  },
  {
    id: 'story-shomiz',
    title: 'شومیز نخی',
    icon: 'sun',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-2-1',
        headline: 'شومیز دکمه‌دار مدل مهسا',
        caption: 'پارچهٔ نخی سبک به رنگ شیری ملایم؛ هم زیر کت و بافت و هم تکی بسیار شیک است.',
        accentLabel: 'پایهٔ کمد لباس',
        targetProductId: 'hanak-ivory-shomiz',
        gradientClass: 'from-[#8c6b57] via-[#7c5e4b] to-[#684d3d]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت موکا',
    icon: 'layers',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پلیور بافت ریب مدل آرام',
        caption: 'گرمای لطیف در رنگ امضای موکا؛ راحت برای روزهای خنک پاییز و زمستان.',
        accentLabel: 'بافت و دورس',
        targetProductId: 'hanak-mocha-knit',
        gradientClass: 'from-[#82614f] via-[#8c6b57] to-[#694d3d]',
      },
    ],
  },
  {
    id: 'story-trousers',
    title: 'واید لگ',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شلوار واید لگ پیلی‌دار رها',
        caption: 'کمر بلند و تن‌خور رها با ریزش منظم برای احساس راحتی در تمام طول روز.',
        accentLabel: 'استایل کژوال',
        targetProductId: 'hanak-wide-trousers',
        gradientClass: 'from-[#8c6b57] via-[#7d604e] to-[#695041]',
      },
    ],
  },
  {
    id: 'story-accessories',
    title: 'کیف و شال',
    icon: 'shoppingBag',
    badge: 'ست',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست کیف توت کانواس و شال لینن',
        caption: 'ترکیب کرم استخوانی و بند موکا برای کامل‌کردن استایل روزمره و دانشگاهی.',
        accentLabel: 'اکسسوری هانَک',
        targetProductId: 'hanak-tote-scarf',
        gradientClass: 'from-[#94725e] via-[#8c6b57] to-[#6d5140]',
      },
    ],
  },
  {
    id: 'story-palette',
    title: 'پالت رنگی',
    icon: 'palette',
    slides: [
      {
        id: 'st-6-1',
        headline: 'با لباسی که می‌پوشی، احساس خوبی داشته باش',
        caption: 'پالت گرم کرم، بژ، لاته و موکا به استایل روزمره شما آرامش و هماهنگی می‌دهد.',
        accentLabel: 'هویت هانَک',
        targetProductId: 'hanak-home-set',
        gradientClass: 'from-[#8c6b57] via-[#7e5e4b] to-[#664a3a]',
      },
    ],
  },
  {
    id: 'story-comfort',
    title: 'ست راحتی',
    icon: 'heart',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ست دو تکه راحتی مدل نسیم',
        caption: 'لطیف و خوش‌فرم برای خانه، سفر و لحظه‌های آرام آخر هفته.',
        accentLabel: 'راحتی و زیبایی',
        targetProductId: 'hanak-home-set',
        gradientClass: 'from-[#8d6c58] via-[#7c5d4a] to-[#694d3d]',
      },
    ],
  },
  {
    id: 'story-order',
    title: 'راهنمای سفارش',
    icon: 'packageCheck',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ثبت سفارش از طریق دایرکت اینستاگرام',
        caption: 'انتخاب مدل و سایز، دریافت مشاوره و پیگیری صمیمی سفارش در کنار کانال تلگرام Hanakproduct.',
        accentLabel: 'همراهی با شما',
        targetProductId: 'hanak-linen-manto',
        gradientClass: 'from-[#8c6b57] via-[#7a5b49] to-[#664b3b]',
      },
    ],
  },
];
