import { useRef } from 'react';
import {
  Shirt,
  Sparkles,
  ShoppingBag,
  Layers,
  Sun,
  Heart,
  Palette,
  PackageCheck,
} from 'lucide-react';
import { STORIES, type StoryIconKey } from '../data/stories';
import { useStore } from '../context/StoreContext';

const STORY_ICON_MAP: Record<StoryIconKey, typeof Shirt> = {
  shirt: Shirt,
  sparkles: Sparkles,
  shoppingBag: ShoppingBag,
  layers: Layers,
  sun: Sun,
  heart: Heart,
  palette: Palette,
  packageCheck: PackageCheck,
};

export function StoryBar() {
  const { setActiveStoryId } = useStore();
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  return (
    <section aria-label="استوری‌های منتخب هانَک" className="py-4 sm:py-5">
      <div className="max-w-[1380px] mx-auto">
        <div className="overflow-x-auto no-scrollbar">
          {/* w-max + mx-auto centers the group when it fits, while keeping start/end reachable when scrolling */}
          <div className="flex items-start gap-4 sm:gap-6 w-max mx-auto px-4 sm:px-6 pt-1 pb-2">
            {STORIES.map((story) => {
              const IconComponent = STORY_ICON_MAP[story.icon];
              return (
                <button
                  key={story.id}
                  ref={(el) => {
                    triggerRefs.current[story.id] = el;
                  }}
                  type="button"
                  data-story-trigger={story.id}
                  onClick={() => setActiveStoryId(story.id)}
                  className="group flex flex-col items-center w-[76px] sm:w-[86px] shrink-0 focus:outline-none cursor-pointer"
                >
                  <div
                    dir="ltr"
                    className="relative flex items-center justify-center w-[72px] h-[72px] sm:w-[82px] sm:h-[82px] rounded-full p-[3px] ring-2 ring-[var(--brand-primary)] ring-offset-2 ring-offset-[var(--brand-background)] bg-[var(--brand-surface)] shadow-[0_6px_18px_rgba(140,106,88,0.18)] transition-transform duration-200 group-hover:scale-[1.03] group-focus-visible:ring-offset-4"
                  >
                    <div className="w-full h-full rounded-full bg-[var(--brand-dark)] text-[#f5ede5] flex items-center justify-center">
                      <IconComponent
                        className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    {story.badge && (
                      <span
                        dir="rtl"
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-[var(--brand-primary)] text-white text-[10px] font-bold leading-none shadow-sm whitespace-nowrap"
                      >
                        {story.badge}
                      </span>
                    )}
                  </div>

                  <span className="mt-3 text-[11px] sm:text-xs font-medium text-[var(--brand-text)] text-center leading-tight line-clamp-1 w-full">
                    {story.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
