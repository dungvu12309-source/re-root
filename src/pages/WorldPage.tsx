import { WORLD_LOCATIONS } from '@/data/content';

export function WorldPage() {
  return (
    <div className="bg-black text-white pt-14 sm:pt-16 md:pt-20 lg:pt-24">
      {WORLD_LOCATIONS.map((loc) => {
        const isHeaderRight = loc.worldHeaderAlign === 'right';
        return (
          <section key={loc.id} id={loc.id} className="scroll-mt-20 md:scroll-mt-24">
            {/* Upper 16:9 Hero Banner */}
            <div className="relative aspect-[16/10] min-h-[210px] w-full overflow-hidden md:aspect-[16/9] md:min-h-[380px]">
              <img
                src={loc.worldHeroImage}
                alt={loc.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-black" />

              <div
                className={`relative z-10 mx-auto flex h-full max-w-[1920px] items-end px-5 pb-5 sm:px-6 sm:pb-8 lg:px-24 lg:pb-16 2xl:px-[132px] ${
                  isHeaderRight ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`flex items-center gap-3 sm:gap-5 md:gap-7 ${
                    isHeaderRight ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  <img
                    src={loc.worldIcon}
                    alt=""
                    className="h-8 w-auto object-contain sm:h-12 md:h-24 2xl:h-[118px]"
                  />
                  <span
                    className="h-8 w-1 shrink-0 md:h-24 md:w-1.5"
                    style={{ backgroundColor: loc.color }}
                  />
                  <h2
                    className="text-xl font-bold sm:text-3xl md:text-5xl lg:text-7xl 2xl:text-[96px] 2xl:leading-[70px]"
                    style={{ color: loc.color }}
                  >
                    {loc.name}
                  </h2>
                </div>
              </div>
            </div>

            {/* Lower Showcase Section */}
            <div className="relative overflow-hidden py-10 md:py-20 lg:py-32">
              <img
                src={loc.worldBgImage}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/55" />
              <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black to-transparent md:h-28" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent md:h-28" />

              <div className="relative z-10 mx-auto flex max-w-[1015px] flex-col items-center px-5 text-center sm:px-6">
                <div className="w-[78%] overflow-hidden rounded-2xl shadow-[3px_8px_24px_rgba(0,0,0,0.55)] sm:w-[82%] md:w-full md:rounded-[18px]">
                  <img
                    src={loc.worldCardImage}
                    alt={loc.name}
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <p
                  className="mt-6 max-w-[889px] text-center text-xs font-medium leading-relaxed sm:text-base md:mt-10 md:text-left md:text-2xl lg:text-3xl 2xl:text-[36px] 2xl:leading-[56px]"
                  style={{ color: loc.color }}
                >
                  {loc.description}
                </p>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
