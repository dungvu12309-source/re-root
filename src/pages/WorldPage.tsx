import { WORLD_LOCATIONS } from '@/data/content';

export function WorldPage() {
  return (
    <div className="bg-black text-white pt-20 lg:pt-24">
      {WORLD_LOCATIONS.map((loc) => {
        const isHeaderRight = loc.worldHeaderAlign === 'right';
        return (
          <section key={loc.id} id={loc.id} className="scroll-mt-24">
            {/* Upper 16:9 Hero Banner */}
            <div className="relative aspect-[16/9] min-h-[380px] w-full overflow-hidden">
              <img
                src={loc.worldHeroImage}
                alt={loc.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-black" />

              <div
                className={`relative z-10 mx-auto flex h-full max-w-[1920px] items-end px-6 pb-10 lg:px-24 lg:pb-16 2xl:px-[132px] ${
                  isHeaderRight ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`flex items-center gap-4 sm:gap-7 ${
                    isHeaderRight ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  <img
                    src={loc.worldIcon}
                    alt=""
                    className="h-14 w-auto object-contain sm:h-24 2xl:h-[118px]"
                  />
                  <span
                    className="h-14 w-1.5 shrink-0 sm:h-24"
                    style={{ backgroundColor: loc.color }}
                  />
                  <h2
                    className="text-3xl font-bold sm:text-5xl lg:text-7xl 2xl:text-[96px] 2xl:leading-[70px]"
                    style={{ color: loc.color }}
                  >
                    {loc.name}
                  </h2>
                </div>
              </div>
            </div>

            {/* Lower Showcase Section */}
            <div className="relative overflow-hidden py-20 lg:py-32">
              <img
                src={loc.worldBgImage}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/55" />
              <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent" />

              <div className="relative z-10 mx-auto flex max-w-[1015px] flex-col items-center px-6 text-center">
                <div className="w-full overflow-hidden rounded-[18px] shadow-[3px_8px_24px_rgba(0,0,0,0.55)]">
                  <img
                    src={loc.worldCardImage}
                    alt={loc.name}
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <p
                  className="mt-10 max-w-[889px] text-left text-lg font-medium leading-relaxed sm:text-2xl lg:text-3xl 2xl:text-[36px] 2xl:leading-[56px]"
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
