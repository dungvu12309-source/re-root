import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NEWS_ITEMS, type NewsItem } from '@/data/content';

export function NewsPage() {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  return (
    <div className="bg-black text-white pt-32 pb-24 lg:pt-44 lg:pb-32">
      <div className="mx-auto max-w-[989px] space-y-20 px-5 sm:px-8 lg:space-y-28">
        {NEWS_ITEMS.map((item) => {
          if (item.variant === 'welcome') {
            return (
              <article
                key={item.id}
                onClick={() => setSelectedNews(item)}
                className="group cursor-pointer"
              >
                <div className="relative flex flex-col items-center">
                  <div className="relative -mb-10 flex aspect-square w-[280px] items-end justify-center overflow-hidden rounded-full bg-white shadow-2xl sm:-mb-16 sm:w-[460px] lg:-mb-20 lg:w-[669px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="relative z-10 w-full rounded-full bg-white px-6 py-6 text-center shadow-2xl transition-transform duration-300 group-hover:scale-[1.01] sm:py-9 lg:py-11">
                    <h2 className="text-xl font-bold leading-tight text-black sm:text-3xl lg:text-[44px]">
                      {item.title}
                    </h2>
                  </div>
                </div>
              </article>
            );
          }

          return (
            <article
              key={item.id}
              onClick={() => setSelectedNews(item)}
              className="group block w-full cursor-pointer overflow-hidden rounded-[32px] bg-white shadow-2xl transition-transform duration-300 hover:scale-[1.01] lg:rounded-[45px]"
            >
              <div className="aspect-[986/600] w-full overflow-hidden rounded-[32px] lg:rounded-[46px]">
                <img
                  src={item.image}
                  alt={item.title}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    item.imageClassName ?? ''
                  }`}
                />
              </div>
              <div className="px-6 py-7 text-center sm:py-9 lg:py-11">
                <h2 className="text-xl font-bold leading-tight text-black sm:text-3xl lg:text-[44px]">
                  {item.title}
                </h2>
              </div>
            </article>
          );
        })}
      </div>

      {/* News Detail Modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 backdrop-blur-sm"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#101010] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video w-full overflow-hidden bg-black">
              <img
                src={selectedNews.image}
                alt={selectedNews.title}
                className={`h-full w-full object-cover ${
                  selectedNews.imageClassName ?? ''
                }`}
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold text-[#E4542E] sm:text-2xl">
                  {selectedNews.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedNews(null)}
                  aria-label="Đóng"
                  className="cursor-pointer rounded-full px-3 py-1 text-xl text-white/70 hover:bg-white/10 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                {selectedNews.summary}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-white/75 sm:text-base">
                {selectedNews.details.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="mt-1 text-[#E4542E]">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedNews(null)}
                  className="cursor-pointer rounded-xl border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
                >
                  Đóng
                </button>
                <Link
                  to="/register"
                  onClick={() => setSelectedNews(null)}
                  className="rounded-xl bg-[#E4542E] px-6 py-2.5 text-sm font-bold text-black transition hover:bg-[#ff6a42]"
                >
                  Đăng ký nhận thông tin
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
