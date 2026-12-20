export type CategoryId =
  | 'all'
  | 'outerwear'
  | 'tops'
  | 'knitwear'
  | 'bottoms'
  | 'sets'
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
    description: 'نمایش تمام پوشاک و اکسسوری‌های نمونه در فروشگاه هانَک',
  },
  {
    id: 'outerwear',
    title: 'مانتو و کت',
    shortTitle: 'مانتو',
    description: 'مانتوهای لینن و کت‌های مینیمال مناسب استایل روزمره',
  },
  {
    id: 'tops',
    title: 'شومیز و تی‌شرت',
    shortTitle: 'شومیز',
    description: 'شومیزهای نخی دکمه‌دار و تی‌شرت‌های بیسیک راحت',
  },
  {
    id: 'knitwear',
    title: 'بافت و دورس',
    shortTitle: 'بافت',
    description: 'پلیورهای بافت لطیف و دورس‌های کژوال چهارفصل',
  },
  {
    id: 'bottoms',
    title: 'شلوار و دامن',
    shortTitle: 'شلوار',
    description: 'شلوارهای واید لگ خوش‌فرم و دامن‌های پلیسه سبک',
  },
  {
    id: 'sets',
    title: 'ست و پیراهن',
    shortTitle: 'ست‌ها',
    description: 'پیراهن‌های میدی و ست‌های دوتکه راحت و هماهنگ',
  },
  {
    id: 'accessories',
    title: 'کیف و شال',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های توت مینیمال و شال‌های نخی و لینن',
  },
];
