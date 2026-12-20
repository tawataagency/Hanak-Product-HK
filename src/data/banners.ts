import type { CategoryId } from './categories';

import heroHanakImg from '../assets/images/hero_hanak_fashion_1797755933524.jpg';
import linenMantoImg from '../assets/images/hanak_linen_manto_1797755933906.jpg';
import ivoryShomizImg from '../assets/images/hanak_ivory_shomiz_1797755931376.jpg';
import mochaKnitImg from '../assets/images/hanak_mocha_knit_1797755933499.jpg';
import wideTrousersImg from '../assets/images/hanak_wide_trousers_1797755934020.jpg';
import toteScarfImg from '../assets/images/hanak_tote_scarf_1797755933336.jpg';
import homeSetSvg from '../assets/images/hanak_home_set.svg';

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

export interface StyleHighlight {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-capsule',
    eyebrow: 'کالکشن مینیمال هانَک · HK',
    title: 'با لباسی که می‌پوشی، احساس خوبی داشته باش',
    subtitle:
      'پوشاک زنانه و دخترانه با استایل مینیمال، کژوال و لطیف — سفارش آسان از طریق دایرکت اینستاگرام',
    ctaLabel: 'مشاهده مانتو صبا',
    targetProductId: 'hanak-linen-manto',
    image: heroHanakImg,
    gradientBg: 'from-[#7a5b49] via-[#8c6b57] to-[#a1806c]',
  },
  {
    id: 'slide-knitwear',
    eyebrow: 'نرمی و گرمای روزهای خنک',
    title: 'بافت‌های ریب و دورس‌های دنج',
    subtitle:
      'رنگ‌های خنثی، موکا و شیری که به‌سادگی با تمام آیتم‌های کمد شما هماهنگ می‌شوند',
    ctaLabel: 'مشاهده بافت و دورس',
    targetCategory: 'knitwear',
    image: mochaKnitImg,
    gradientBg: 'from-[#6f5241] via-[#8c6b57] to-[#9b7a66]',
  },
  {
    id: 'slide-everyday',
    eyebrow: 'راحتی در استایل روزمره',
    title: 'شومیزهای نخی و شلوارهای واید لگ',
    subtitle:
      'فرم‌های آزاد و پارچه‌های لطیف برای دانشگاه، محل کار و دورهمی‌های صمیمی',
    ctaLabel: 'مشاهده شومیز و تی‌شرت',
    targetCategory: 'tops',
    image: ivoryShomizImg,
    gradientBg: 'from-[#755644] via-[#8c6b57] to-[#a3826e]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-outerwear',
    tag: 'استایل روزمره',
    title: 'مانتو و کت لینن',
    subtitle: 'برش‌های آزاد و شیک',
    categoryId: 'outerwear',
    image: linenMantoImg,
    surfaceGradient: 'from-[#8c6b57] via-[#7c5d4b] to-[#6a4e3e]',
  },
  {
    id: 'quad-tops',
    tag: 'پایهٔ کمد لباس',
    title: 'شومیز و تی‌شرت',
    subtitle: 'نخی، خنک و کاربردی',
    categoryId: 'tops',
    image: ivoryShomizImg,
    surfaceGradient: 'from-[#94735e] via-[#836350] to-[#6e5140]',
  },
  {
    id: 'quad-bottoms',
    tag: 'فرم راحت و مدرن',
    title: 'شلوار و دامن',
    subtitle: 'واید لگ و پلیسه لطیف',
    categoryId: 'bottoms',
    image: wideTrousersImg,
    surfaceGradient: 'from-[#856552] via-[#765847] to-[#654a3a]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل‌کنندهٔ استایل',
    title: 'کیف توت و شال',
    subtitle: 'طراحی ساده در رنگ خنثی',
    categoryId: 'accessories',
    image: toteScarfImg,
    surfaceGradient: 'from-[#8c6b57] via-[#785947] to-[#664b3b]',
  },
];

export const STYLE_PILLARS_ROW_1: StyleHighlight[] = [
  { id: 's-minimal', name: 'مینیمال', subtitle: 'سادگی زیبا و ماندگار' },
  { id: 's-casual', name: 'کژوال روزمره', subtitle: 'آزادی حرکت در طول روز' },
  { id: 's-linen', name: 'بافت لینن', subtitle: 'سبک و تنفس‌پذیر' },
  { id: 's-earth', name: 'پالت گرم', subtitle: 'کرم، بژ، لاته و موکا' },
  { id: 's-comfort', name: 'حس خوب پوشش', subtitle: 'راحتی بدون صرف‌نظر از زیبایی' },
  { id: 's-layering', name: 'ست‌پذیری آسان', subtitle: 'هماهنگی آیتم‌های پایه' },
];

export const STYLE_PILLARS_ROW_2: StyleHighlight[] = [
  { id: 's-cotton', name: 'نخ پنبه', subtitle: 'لطافت مناسب پوست' },
  { id: 's-oversize', name: 'تن‌خور آزاد', subtitle: 'مدرن و جوان‌پسند' },
  { id: 's-tracking', name: 'پیگیری سفارش', subtitle: 'همراهی صمیمی تا تحویل' },
  { id: 's-direct', name: 'دایرکت اینستاگرام', subtitle: 'ثبت سفارش و مشاوره سایز' },
  { id: 's-telegram', name: 'Hanakproduct', subtitle: 'کانال تلگرام هانَک' },
  { id: 's-slogan', name: 'Feel Good', subtitle: 'در هر لباسی که می‌پوشی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-sets',
    title: 'ست‌های راحت و پیراهن میدی',
    subtitle: 'هماهنگی کامل برای خانه، سفر و استایل‌های لطیف روزانه',
    categoryId: 'sets',
    image: homeSetSvg,
  },
  {
    id: 'spot-knit',
    title: 'بافت‌های ریب و دورس مینیمال',
    subtitle: 'گرم، سبک و هم‌رنگ با پالت طبیعی هانَک',
    categoryId: 'knitwear',
    image: mochaKnitImg,
  },
];
