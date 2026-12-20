import type { CategoryId } from './categories';

import linenMantoImg from '../assets/images/hanak_linen_manto_1797755933906.jpg';
import ivoryShomizImg from '../assets/images/hanak_ivory_shomiz_1797755931376.jpg';
import mochaKnitImg from '../assets/images/hanak_mocha_knit_1797755933499.jpg';
import wideTrousersImg from '../assets/images/hanak_wide_trousers_1797755934020.jpg';
import toteScarfImg from '../assets/images/hanak_tote_scarf_1797755933336.jpg';
import midiDressSvg from '../assets/images/hanak_midi_dress.svg';
import casualTeeSvg from '../assets/images/hanak_casual_tee.svg';
import pleatedSkirtSvg from '../assets/images/hanak_pleated_skirt.svg';
import homeSetSvg from '../assets/images/hanak_home_set.svg';
import oversizeSweatshirtSvg from '../assets/images/hanak_oversize_sweatshirt.svg';
import linenScarfSvg from '../assets/images/hanak_linen_scarf.svg';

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
    id: 'hanak-linen-manto',
    title: 'مانتو لینن اورسایز هانَک مدل صبا',
    englishModel: 'HK Saba Linen Coat',
    brandName: 'Hanak Product',
    categoryId: 'outerwear',
    categoryLabel: 'مانتو و کت',
    image: linenMantoImg,
    gallery: [linenMantoImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب هانَک',
    bestSellerRank: 1,
    shortDescription:
      'مانتو بلند و راحت با تن‌خور آزاد، دکمه‌های طرح چوب و دو جیب کاربردی — نمونهٔ کالکشن مینیمال.',
    fullDescription:
      'مدل نمونهٔ صبا برای نشان‌دادن استایل لطیف و مینیمال هانَک طراحی شده است. برش رها، یقهٔ برگردان ساده و رنگ خنثی کرم شنی، امکان ست‌کردن آسان با شلوارهای واید لگ و شال‌های نخی را فراهم می‌کند. مشخصات، قیمت و موجودی این کالا نمایشی هستند.',
    variants: [
      {
        id: 'saba-sand-s',
        label: 'کرم شنی · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'کرم شنی',
        colorHex: '#CBBBA6',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 1680000,
        originalPrice: 1890000,
        stock: 6,
        image: linenMantoImg,
      },
      {
        id: 'saba-sand-m',
        label: 'کرم شنی · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'کرم شنی',
        colorHex: '#CBBBA6',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۲ (۴۲ تا ۴۶)',
        price: 1680000,
        originalPrice: 1890000,
        stock: 4,
        image: linenMantoImg,
      },
      {
        id: 'saba-mocha-m',
        label: 'موکا روشن · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'موکا روشن',
        colorHex: '#8C6A58',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۲ (۴۲ تا ۴۶)',
        price: 1740000,
        stock: 0,
        image: linenMantoImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن طبیعی ترکیبی، سبک و تنفس‌پذیر' },
      { label: 'فرم و تن‌خور', value: 'آزاد / اورسایز (Relaxed Fit)' },
      { label: 'قد لباس (نمونه)', value: 'حدود ۱۰۸ سانتی‌متر' },
      { label: 'بسته‌شدن', value: 'دکمه‌دار با دکمه‌های طرح چوب مات' },
      { label: 'مناسب فصل', value: 'بهار، تابستان و اوایل پاییز' },
      { label: 'نحوه مراقبت', value: 'شست‌وشو با آب سرد و دور ملایم؛ اتو با حرارت کم' },
    ],
    faqs: [
      {
        question: 'چطور سایز مناسب این مدل را انتخاب کنم؟',
        answer: 'در پیش‌نمایش نمونه، سایز ۱ مناسب ۳۶ تا ۴۰ و سایز ۲ مناسب ۴۲ تا ۴۶ در نظر گرفته شده است. پیش از ثبت سفارش در دایرکت اینستاگرام می‌توانید جدول اندازه دقیق را دریافت کنید.',
      },
      {
        question: 'آیا پارچه لینن پس از شست‌وشو آبرفت دارد؟',
        answer: 'برای حفظ فرم طبیعی پارچه‌های لینن، شست‌وشوی ملایم با آب سرد و خشک‌کردن در سایه پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'hanak-ivory-shomiz',
    title: 'شومیز نخی دکمه‌دار هانَک مدل مهسا',
    englishModel: 'HK Mahsa Cotton Shirt',
    brandName: 'Hanak Product',
    categoryId: 'tops',
    categoryLabel: 'شومیز و تی‌شرت',
    image: ivoryShomizImg,
    gallery: [ivoryShomizImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'تازه‌رسیده',
    bestSellerRank: 2,
    shortDescription:
      'شومیز ساده و شیک به رنگ شیری ملایم با جیب سینه و تن‌خور آزاد مناسب استفاده روزمره و دانشجویی.',
    fullDescription:
      'شومیز مهسا یکی از آیتم‌های پایهٔ کمد مینیمال است که هم زیر مانتو و کت و هم به‌صورت مجزا جلوه‌ای آراسته و راحت ایجاد می‌کند. اطلاعات و قیمت این محصول به‌صورت نمونه درج شده‌اند.',
    variants: [
      {
        id: 'mahsa-ivory-s',
        label: 'شیری ملایم · سایز ۳۶-۳۸',
        colorName: 'شیری ملایم',
        colorHex: '#F3ECE2',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز S / M (۳۶-۳۸)',
        price: 890000,
        originalPrice: 990000,
        stock: 9,
        image: ivoryShomizImg,
      },
      {
        id: 'mahsa-ivory-l',
        label: 'شیری ملایم · سایز ۴۰-۴۲',
        colorName: 'شیری ملایم',
        colorHex: '#F3ECE2',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز L / XL (۴۰-۴۲)',
        price: 890000,
        stock: 5,
        image: ivoryShomizImg,
      },
      {
        id: 'mahsa-taupe-m',
        label: 'نسکافه‌ای کمرنگ · سایز ۴۰-۴۲',
        colorName: 'نسکافه‌ای کمرنگ',
        colorHex: '#C5B09E',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز L / XL (۴۰-۴۲)',
        price: 920000,
        stock: 3,
        image: ivoryShomizImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ پنبه پوپلین لطیف' },
      { label: 'فرم و تن‌خور', value: 'آزاد و خوش‌فرم' },
      { label: 'قد لباس (نمونه)', value: 'حدود ۶۸ سانتی‌متر' },
      { label: 'یقه و آستین', value: 'یقه برگردان کلاسیک، آستین بلند دکمه‌دار' },
      { label: 'راهنمای شست‌وشو', value: 'شست‌وشوی ملایم با رنگ‌های مشابه در دمای ۳۰ درجه' },
    ],
    faqs: [
      {
        question: 'آیا این شومیز برای استایل لایه‌لایه زیر بافت مناسب است؟',
        answer: 'بله، یقه کلاسیک و ضخامت متعادل پارچه نخی باعث می‌شود به‌راحتی زیر پلیور یا کت قرار بگیرد.',
      },
    ],
  },
  {
    id: 'hanak-mocha-knit',
    title: 'پلیور بافت ریب هانَک مدل آرام',
    englishModel: 'HK Aram Rib Knit',
    brandName: 'Hanak Product',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و دورس',
    image: mochaKnitImg,
    gallery: [mochaKnitImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'بافت یقه‌گرد لطیف با طرح راه‌راه برجسته در رنگ امضای موکا — گرم، سبک و بسیار خوش‌استایل.',
    fullDescription:
      'پلیور مدل آرام حس نرمی و گرمای دلپذیری به استایل پاییزی و زمستانی می‌دهد. بافت ریب کشسان آن روی تن به‌خوبی می‌نشیند و با شلوار کتان، جین یا دامن پلیسه به‌سادگی ست می‌شود. داده‌های این کارت نمایشی هستند.',
    variants: [
      {
        id: 'aram-mocha-free',
        label: 'موکا گرم · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'موکا گرم',
        colorHex: '#8C6A58',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۴)',
        price: 1180000,
        originalPrice: 1350000,
        stock: 7,
        image: mochaKnitImg,
      },
      {
        id: 'aram-oat-free',
        label: 'بلغوری روشن · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'بلغوری روشن',
        colorHex: '#D8CABB',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۴)',
        price: 1180000,
        stock: 5,
        image: mochaKnitImg,
      },
    ],
    specs: [
      { label: 'جنس الیاف (نمونه)', value: 'بافت لطیف ترکیبی (پلی‌استر نرم و پشم)' },
      { label: 'طرح بافت', value: 'ریب عمودی با کشسانی متعادل' },
      { label: 'یقه', value: 'یقه‌گرد کشباف' },
      { label: 'مناسب فصل', value: 'پاییز و زمستان' },
      { label: 'نگهداری', value: 'شست‌وشوی دستی و خشک‌کردن به‌صورت افقی (تاشده نگهداری شود)' },
    ],
    faqs: [
      {
        question: 'بهترین روش نگهداری از لباس بافتنی چیست؟',
        answer: 'برای جلوگیری از تغییر فرم سرشانه، بهتر است بافتنی‌ها به‌جای آویزان‌کردن روی رخت‌آویز، به‌صورت تاشده در کمد نگهداری شوند.',
      },
    ],
  },
  {
    id: 'hanak-wide-trousers',
    title: 'شلوار واید لگ پیلی‌دار هانَک مدل رها',
    englishModel: 'HK Raha Wide Trousers',
    brandName: 'Hanak Product',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: wideTrousersImg,
    gallery: [wideTrousersImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شلوار کمر بلند با پیلی جلو و دمپای گشاد، مناسب استایل‌های راحت و شیک روزمره و نیمه‌رسمی.',
    fullDescription:
      'مدل رها با ریزش منظم و کمر خوش‌فرم، هم آزادی حرکت بالایی در طول روز دارد و هم استایل را کشیده‌تر و مرتب‌تر نشان می‌دهد. اطلاعات و قیمت نمونه هستند.',
    variants: [
      {
        id: 'raha-stone-38',
        label: 'بژ سنگی · سایز ۳۸',
        colorName: 'بژ سنگی',
        colorHex: '#BFB5A8',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸',
        price: 1250000,
        originalPrice: 1420000,
        stock: 8,
        image: wideTrousersImg,
      },
      {
        id: 'raha-stone-40',
        label: 'بژ سنگی · سایز ۴۰',
        colorName: 'بژ سنگی',
        colorHex: '#BFB5A8',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰',
        price: 1250000,
        stock: 6,
        image: wideTrousersImg,
      },
      {
        id: 'raha-espresso-40',
        label: 'قهوه‌ای تیره · سایز ۴۰',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#4E3F37',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰',
        price: 1290000,
        stock: 3,
        image: wideTrousersImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن‌ویسکوز با ریزش نرم' },
      { label: 'فاق و کمر', value: 'فاق بلند، دکمه‌دار با پل کمربند' },
      { label: 'قد شلوار (نمونه)', value: 'حدود ۱۰۴ سانتی‌متر' },
      { label: 'جیب', value: 'دو جیب جانبی کاربردی' },
      { label: 'مناسب استایل', value: 'روزمره، کژوال شیک و محیط کار' },
    ],
    faqs: [
      {
        question: 'آیا با کفش کتانی و صندل نیز هماهنگ می‌شود؟',
        answer: 'بله، فرم دمپای واید هم با کتانی سفید مینیمال و هم با لوفر و صندل‌های تخت بسیار زیباست.',
      },
    ],
  },
  {
    id: 'hanak-tote-scarf',
    title: 'ست کیف توت کانواس و شال لینن هانَک',
    englishModel: 'HK Tote & Scarf Set',
    brandName: 'Hanak Product',
    categoryId: 'accessories',
    categoryLabel: 'کیف و شال',
    image: toteScarfImg,
    gallery: [toteScarfImg, linenScarfSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کیف دوشی جادار کانواس با بند چرم مصنوعی موکا همراه با شال لینن لطیف در رنگ خنثی و هماهنگ.',
    fullDescription:
      'این ست اکسسوری مینیمال، همراه ایده‌آل استایل‌های روزمره، دانشگاه و خرید است. بندهای مقاوم موکا و پارچه بافت‌دار کرم کاملاً با هویت رنگی هانَک هماهنگی دارند. ویژگی‌ها و قیمت نمونه هستند.',
    variants: [
      {
        id: 'tote-cream-std',
        label: 'کرم و موکا · تک‌سایز',
        colorName: 'کرم و موکا',
        colorHex: '#8C6A58',
        optionGroupLabel: 'نوع بسته',
        optionValue: 'ست کیف توت + شال لینن',
        price: 1120000,
        originalPrice: 1280000,
        stock: 5,
        image: toteScarfImg,
      },
      {
        id: 'tote-only',
        label: 'فقط کیف توت کانواس',
        colorName: 'کرم استخوانی',
        colorHex: '#E7DED2',
        optionGroupLabel: 'نوع بسته',
        optionValue: 'فقط کیف توت دوشی',
        price: 780000,
        stock: 8,
        image: toteScarfImg,
      },
    ],
    specs: [
      { label: 'جنس کیف (نمونه)', value: 'پارچه کانواس ضخیم با بند طرح چرم' },
      { label: 'ابعاد تقریبی کیف', value: '۳۶ × ۳۲ × ۱۲ سانتی‌متر' },
      { label: 'جنس شال همراه', value: 'لینن‌نخی سبک با ریشه‌دوزی ظریف' },
      { label: 'کاربرد', value: 'روزمره، دانشگاه و حمل دفتر و وسایل شخصی' },
    ],
    faqs: [
      {
        question: 'آیا کیف برای قرار دادن دفتر یا لپ‌تاپ ۱۳ اینچی جا دارد؟',
        answer: 'در ابعاد نمونه طراحی‌شده، فضای داخلی کیف برای وسایل روزمره و دفتر یا تبلت‌های سبک کاملاً کافی است.',
      },
    ],
  },
  {
    id: 'hanak-midi-dress',
    title: 'پیراهن میدی نخی کمردار هانَک مدل نیلوفر',
    englishModel: 'HK Niloofar Midi Dress',
    brandName: 'Hanak Product',
    categoryId: 'sets',
    categoryLabel: 'ست و پیراهن',
    image: midiDressSvg,
    gallery: [midiDressSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'پیراهن میدی خنک با کمربند پارچه‌ای، یقه هفت لطیف و چین‌های منظم برای روزهای گرم و مهمانی‌های ساده.',
    fullDescription:
      'مدل نمایشی نیلوفر با قد میدی و کمربند هم‌رنگ پارچه، بدون ایجاد تنگی فرم زیبایی روی تن می‌سازد. تصویر و مشخصات این کالا در پیش‌نمایش به‌صورت نمونه درج شده‌اند.',
    variants: [
      {
        id: 'niloofar-camel-s',
        label: 'شنی کاراملی · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'شنی کاراملی',
        colorHex: '#C9AE97',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 1380000,
        originalPrice: 1550000,
        stock: 6,
        image: midiDressSvg,
      },
      {
        id: 'niloofar-mocha-m',
        label: 'موکا خاکی · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'موکا خاکی',
        colorHex: '#9A7D69',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۲ (۴۲ تا ۴۶)',
        price: 1380000,
        stock: 4,
        image: midiDressSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ‌لینن نرم و لطیف' },
      { label: 'قد لباس (نمونه)', value: 'حدود ۱۱۸ سانتی‌متر (میدی)' },
      { label: 'جزئیات', value: 'کمربند پارچه‌ای جداشونده' },
      { label: 'مناسب فصل', value: 'بهار و تابستان' },
    ],
    faqs: [],
  },
  {
    id: 'hanak-casual-tee',
    title: 'تی‌شرت بیسیک پنبه سوپر هانَک مدل روزمره',
    englishModel: 'HK Daily Basic Tee',
    brandName: 'Hanak Product',
    categoryId: 'tops',
    categoryLabel: 'شومیز و تی‌شرت',
    image: casualTeeSvg,
    gallery: [casualTeeSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'تی‌شرت یقه‌گرد ساده و سبک با بافت تنفس‌پذیر؛ پایهٔ همیشگی برای استایل‌های کژوال و راحت.',
    fullDescription:
      'تی‌شرت بیسیک روزمره با یقه کشباف تمیز و دوخت ظریف سرآستین، یکی از پرکاربردترین آیتم‌های کمد دخترانه و زنانه است. داده‌ها نمایشی هستند.',
    variants: [
      {
        id: 'tee-cream-free',
        label: 'کرم استخوانی · فری‌سایز',
        colorName: 'کرم استخوانی',
        colorHex: '#EDE4D9',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 490000,
        originalPrice: 560000,
        stock: 15,
        image: casualTeeSvg,
      },
      {
        id: 'tee-cocoa-free',
        label: 'کاکائویی · فری‌سایز',
        colorName: 'کاکائویی',
        colorHex: '#7A5E4E',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 490000,
        stock: 10,
        image: casualTeeSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پنبه سوپر یک‌رو، نرم و لطیف' },
      { label: 'تن‌خور', value: 'راحت و معمولی (Regular Relaxed)' },
      { label: 'یقه', value: 'یقه‌گرد کشباف مقاوم' },
      { label: 'شست‌وشو', value: 'ماشین لباسشویی با آب سرد و بدون سفیدکننده' },
    ],
    faqs: [],
  },
  {
    id: 'hanak-pleated-skirt',
    title: 'دامن میدی پلیسه هانَک مدل سحر',
    englishModel: 'HK Sahar Pleated Skirt',
    brandName: 'Hanak Product',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'دامن میدی با پیلی‌های ظریف و کمر راحت؛ مناسب ترکیب با شومیز، تی‌شرت یا بافت.',
    fullDescription:
      'دامن سحر برای دوستداران استایل‌های زنانه و لطیف طراحی شده و با ریزش سبک خود حرکتی آزاد و زیبا در طول روز ایجاد می‌کند. اطلاعات و قیمت نمونه هستند.',
    variants: [
      {
        id: 'sahar-taupe-std',
        label: 'موکا خنثی · فری‌سایز (کمر کش)',
        colorName: 'موکا خنثی',
        colorHex: '#A98A76',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۴)',
        price: 980000,
        stock: 8,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ‌حریر سبک با آستر داخلی نرم' },
      { label: 'قد دامن (نمونه)', value: 'حدود ۸۴ سانتی‌متر' },
      { label: 'کمر', value: 'کمر پهن و راحت' },
      { label: 'نحوه مراقبت', value: 'شست‌وشوی ملایم و آویزان‌کردن برای خشک‌شدن' },
    ],
    faqs: [],
  },
  {
    id: 'hanak-home-set',
    title: 'ست راحتی و کژوال دو تکه هانَک مدل نسیم',
    englishModel: 'HK Nasim 2-Piece Set',
    brandName: 'Hanak Product',
    categoryId: 'sets',
    categoryLabel: 'ست و پیراهن',
    image: homeSetSvg,
    gallery: [homeSetSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ست شومیز دکمه‌دار و شلوار کمرکش در رنگ‌های گرم و آرامش‌بخش؛ ایده‌آل برای خانه و استایل‌های راحت.',
    fullDescription:
      'ست نسیم دقیقاً همان حس شعار هانَک را منتقل می‌کند: لطافت، سادگی و آرامش در پوشش روزانه. ویژگی‌ها و قیمت در این پیش‌نمایش نمونه هستند.',
    variants: [
      {
        id: 'nasim-beige-free',
        label: 'کرم و لاته · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'کرم و لاته',
        colorHex: '#D2C0B0',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (شومیز + شلوار)',
        price: 1450000,
        originalPrice: 1620000,
        stock: 6,
        image: homeSetSvg,
      },
    ],
    specs: [
      { label: 'اقلام ست', value: 'شومیز آستین‌بلند دکمه‌دار + شلوار کمرکش' },
      { label: 'جنس پارچه (نمونه)', value: 'نخ‌ویسکوز نرم و تنفس‌پذیر' },
      { label: 'تن‌خور', value: 'آزاد و راحت' },
      { label: 'مناسب برای', value: 'استفاده در خانه، سفر و دورهمی‌های صمیمی' },
    ],
    faqs: [],
  },
  {
    id: 'hanak-oversize-sweatshirt',
    title: 'دورس مینیمال یقه‌گرد هانَک مدل دنج',
    englishModel: 'HK Denj Cozy Sweatshirt',
    brandName: 'Hanak Product',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و دورس',
    image: oversizeSweatshirtSvg,
    gallery: [oversizeSweatshirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    shortDescription:
      'دورس راحت با دوخت ساده، مچ کشباف و رنگ موکای امضای هانَک برای روزهای خنک و استایل خیابانی لطیف.',
    fullDescription:
      'دورس دنج یک انتخاب همه‌کاره برای دختران نوجوان و جوان و علاقه‌مندان به استایل کژوال مینیمال است. اطلاعات نمایش‌شده نمونه هستند.',
    variants: [
      {
        id: 'denj-mocha-m',
        label: 'موکا · سایز M / L',
        colorName: 'موکا',
        colorHex: '#8C6A58',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز M / L (آزاد)',
        price: 1090000,
        originalPrice: 1240000,
        stock: 11,
        image: oversizeSweatshirtSvg,
      },
      {
        id: 'denj-espresso-xl',
        label: 'اسپرسو · سایز XL (اورسایز)',
        colorName: 'اسپرسو',
        colorHex: '#4A3931',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز XL (اورسایز)',
        price: 1120000,
        stock: 5,
        image: oversizeSweatshirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس پنبه‌ای با داخل لطیف' },
      { label: 'فرم و تن‌خور', value: 'اورسایز و راحت' },
      { label: 'جزئیات', value: 'دوخت مثلثی ظریف زیر یقه و کشباف مچ' },
      { label: 'مناسب فصل', value: 'پاییز، زمستان و روزهای خنک بهاری' },
    ],
    faqs: [],
  },
  {
    id: 'hanak-linen-scarf',
    title: 'شال نخی‌لینن سبک هانَک طرح ساده',
    englishModel: 'HK Soft Linen Scarf',
    brandName: 'Hanak Product',
    categoryId: 'accessories',
    categoryLabel: 'کیف و شال',
    image: linenScarfSvg,
    gallery: [linenScarfSvg],
    hasVariants: false,
    shortDescription:
      'شال لطیف و سبک با ایستایی مناسب روی سر، مکمل استایل‌های کرم، بژ و قهوه‌ای مینیمال.',
    fullDescription:
      'این شال ساده با ریشه‌دوزی ظریف در لبه‌ها، انتخابی هماهنگ با تمام مانتوها، کت‌ها و شومیزهای کالکشن هانَک است. مشخصات نمایشی هستند.',
    variants: [
      {
        id: 'scarf-latte-std',
        label: 'لاته روشن · ابعاد ۷۵ × ۱۹۵',
        colorName: 'لاته روشن',
        colorHex: '#C9B29E',
        optionGroupLabel: 'ابعاد',
        optionValue: '۷۵ × ۱۹۵ سانتی‌متر',
        price: 390000,
        stock: 18,
        image: linenScarfSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب نخ و لینن خنک و لطیف' },
      { label: 'ابعاد (نمونه)', value: 'حدود ۷۵ × ۱۹۵ سانتی‌متر' },
      { label: 'دور دوزی', value: 'ریشهٔ ظریف طبیعی' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
