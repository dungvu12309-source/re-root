import { useState } from 'react';
import { CHARACTER_EQUIPMENT, CHARACTER_MISSIONS } from '@/data/content';

export function CharacterPage() {
  const [activeMissionIdx, setActiveMissionIdx] = useState(1);

  const prevIdx =
    (activeMissionIdx - 1 + CHARACTER_MISSIONS.length) % CHARACTER_MISSIONS.length;
  const nextIdx = (activeMissionIdx + 1) % CHARACTER_MISSIONS.length;

  return (
    <div className="relative overflow-hidden bg-black text-white">
      {/* Upper Hero Backdrop */}
      <section className="relative pt-14 sm:pt-16 md:pt-20 lg:pt-24">
        <div className="relative min-h-[190px] w-full overflow-hidden sm:min-h-[280px] lg:min-h-[720px]">
          <img
            src="/assets/home/rootkeeper-bg.png"
            alt="Root Keeper"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
        </div>
      </section>

      {/* Main Content with Dark Character Background */}
      <div className="relative">
        <img
          src="/assets/character/bg-character.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
        />

        {/* Bio Section */}
        <section className="relative z-10 mx-auto max-w-[1920px] px-6 pb-14 lg:px-16 lg:pb-20 2xl:px-[120px]">
          {/* Mobile Layout (4119:352) */}
          <div className="pt-4 lg:hidden">
            <h1 className="text-center text-2xl font-bold uppercase text-[#E4542E] sm:text-3xl">
              ROOT KEEPER
            </h1>

            <div className="relative mx-auto mt-4 w-full max-w-[220px] sm:max-w-[280px]">
              <img
                src="/assets/home/rootkeeper-char.png"
                alt="Root Keeper"
                className="relative z-10 w-full object-contain drop-shadow-2xl"
              />
              <div className="mx-auto -mt-4 h-6 w-3/5 rounded-full bg-black/50 blur-[5px]" />
            </div>

            <div className="mt-6 space-y-4 font-poppins text-xs leading-relaxed text-white/95 sm:text-sm">
              <p>
                Root Keeper là danh xưng dành cho người mang trên mình sứ mệnh khôi phục
                sự sống trên một Trái Đất đã bị tàn phá bởi ô nhiễm và sự khai thác tài
                nguyên quá mức.
              </p>
              <p>
                Không mang trong mình sức mạnh phi thường hay khả năng chiến đấu vượt
                trội, Root Keeper chỉ là một con người bình thường với lòng tò mò, sự
                kiên trì và niềm tin rằng thiên nhiên vẫn có thể hồi sinh.
              </p>
              <p>
                Dù chưa biết thế giới từng tươi đẹp đến nhường nào, mỗi mầm cây được
                gieo xuống đều giúp Root Keeper hiểu thêm về giá trị của sự sống và trách
                nhiệm của con người đối với hành tinh.
              </p>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden grid-cols-1 items-center gap-12 lg:grid lg:grid-cols-12">
            <div className="relative -mt-72 flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-[560px]">
                <img
                  src="/assets/home/rootkeeper-char.png"
                  alt="Root Keeper"
                  className="relative z-10 w-full object-contain drop-shadow-2xl"
                />
                <div className="mx-auto -mt-8 h-12 w-3/5 rounded-full bg-black/50 blur-[6px]" />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div>
                <h1 className="text-4xl font-bold text-[#E4542E] sm:text-5xl 2xl:text-[64px] 2xl:leading-[70px]">
                  Root Keeper
                </h1>
                <div className="mt-4 h-px w-full max-w-[402px] bg-white/25" />
              </div>

              <div className="space-y-5 font-poppins text-base leading-relaxed text-white/95 sm:text-xl lg:text-2xl 2xl:text-[32px] 2xl:leading-[64px]">
                <p>
                  Root Keeper là danh xưng dành cho người mang trên mình sứ mệnh khôi phục
                  sự sống trên một Trái Đất đã bị tàn phá bởi ô nhiễm và sự khai thác tài
                  nguyên quá mức.
                </p>
                <p>
                  Không mang trong mình sức mạnh phi thường hay khả năng chiến đấu vượt
                  trội, Root Keeper chỉ là một con người bình thường với lòng tò mò, sự
                  kiên trì và niềm tin rằng thiên nhiên vẫn có thể hồi sinh.
                </p>
                <p>
                  Dù chưa biết thế giới từng tươi đẹp đến nhường nào, mỗi mầm cây được
                  gieo xuống đều giúp Root Keeper hiểu thêm về giá trị của sự sống và trách
                  nhiệm của con người đối với hành tinh.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TRANG BỊ Section */}
        <section className="relative z-10 mx-auto max-w-[1920px] px-4 py-10 lg:px-0 lg:py-24">
          <div className="mb-10 text-center lg:mb-12">
            <h2 className="text-2xl font-bold uppercase text-[#E4542E] sm:text-4xl 2xl:text-[64px]">
              TRANG BỊ
            </h2>
            <div className="mx-auto mt-3 h-px w-40 bg-white/25 lg:mt-4 lg:w-64" />
          </div>

          {/* Desktop Proportional Callout Diagram */}
          <div className="hidden lg:block">
            {/* Front View Stage */}
            <div className="relative mx-auto aspect-[1920/1220] w-full max-w-[1920px]">
              <div className="absolute left-[30.6%] top-[14%] aspect-square w-[38.7%] rounded-full bg-white shadow-2xl" />

              <img
                src="/assets/character/char-front-16af7f.png"
                alt="Root Keeper Mặt Trước"
                className="pointer-events-none absolute left-[21.9%] top-[8.5%] w-[56.25%] object-contain"
              />

              <img
                src="/assets/character/gear-mask.png"
                alt="Mặt nạ phòng độc"
                className="absolute left-[72.9%] top-[0%] w-[23%] object-contain"
              />
              <img
                src="/assets/character/gear-gloves.png"
                alt="Găng tay hở ngón"
                className="absolute left-[9.1%] top-[33.2%] w-[16.6%] object-contain"
              />
              <img
                src="/assets/character/gear-boots.png"
                alt="Ủng cao cổ"
                className="absolute left-[76.8%] top-[73.4%] w-[15.1%] object-contain"
              />

              <img
                src="/assets/character/line-mask.svg"
                alt=""
                className="pointer-events-none absolute left-[53.4%] top-[20.6%] w-[24.7%]"
              />
              <img
                src="/assets/character/line-gloves.svg"
                alt=""
                className="pointer-events-none absolute left-[22.6%] top-[38.4%] w-[6.9%]"
              />
              <img
                src="/assets/character/line-boots.svg"
                alt=""
                className="pointer-events-none absolute left-[54.9%] top-[88.1%] w-[25.5%]"
              />

              <div className="absolute left-[77.1%] top-[25.9%] w-[18.2%]">
                <h3 className="text-xl font-bold text-white xl:text-2xl 2xl:text-[32px]">
                  Mặt nạ phòng độc
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/90 xl:text-sm 2xl:text-base">
                  {CHARACTER_EQUIPMENT[0].description}
                </p>
              </div>

              <div className="absolute left-[9.7%] top-[57.6%] w-[18.2%]">
                <h3 className="font-alt text-xl font-bold text-white xl:text-2xl 2xl:text-[32px]">
                  Găng tay hở ngón
                </h3>
                <p className="mt-2 font-alt text-xs leading-relaxed text-white/90 xl:text-sm 2xl:text-base">
                  {CHARACTER_EQUIPMENT[1].description}
                </p>
              </div>

              <div className="absolute left-[74.8%] top-[57.6%] w-[18.2%]">
                <h3 className="text-xl font-bold text-white xl:text-2xl 2xl:text-[32px]">
                  Ủng cao cổ
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/90 xl:text-sm 2xl:text-base">
                  {CHARACTER_EQUIPMENT[2].description}
                </p>
              </div>
            </div>

            {/* Back View Stage */}
            <div className="relative mx-auto aspect-[1920/1220] w-full max-w-[1920px]">
              <div className="absolute left-[30.6%] top-[19.5%] aspect-square w-[38.7%] rounded-full bg-white shadow-2xl" />

              <img
                src="/assets/character/char-back.png"
                alt="Root Keeper Mặt Sau"
                className="pointer-events-none absolute left-[25.7%] top-[0%] w-[50.6%] object-contain"
              />

              <img
                src="/assets/character/gear-backpack.png"
                alt="Balo dã chiến"
                className="absolute left-[7.3%] top-[42.3%] w-[20.1%] object-contain"
              />
              <img
                src="/assets/character/gear-cloak.png"
                alt="Áo choàng"
                className="absolute left-[65.3%] top-[16.3%] w-[34.2%] object-contain"
              />

              <img
                src="/assets/character/line-backpack.svg"
                alt=""
                className="pointer-events-none absolute left-[23.9%] top-[40.1%] w-[22.8%]"
              />
              <img
                src="/assets/character/line-cloak.svg"
                alt=""
                className="pointer-events-none absolute left-[58.0%] top-[48.8%] w-[16.8%]"
              />

              <div className="absolute left-[9.7%] top-[22.8%] w-[18.2%]">
                <h3 className="font-alt text-xl font-bold text-white xl:text-2xl 2xl:text-[32px]">
                  Balo dã chiến
                </h3>
                <p className="mt-2 font-alt text-xs leading-relaxed text-white/90 xl:text-sm 2xl:text-base">
                  {CHARACTER_EQUIPMENT[3].description}
                </p>
              </div>

              <div className="absolute left-[74.8%] top-[70.1%] w-[18.2%]">
                <h3 className="font-alt text-xl font-bold text-white xl:text-2xl 2xl:text-[32px]">
                  Áo choàng
                </h3>
                <p className="mt-2 font-alt text-xs leading-relaxed text-white/90 xl:text-sm 2xl:text-base">
                  {CHARACTER_EQUIPMENT[4].description}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile 2-Stage Proportional Callout Diagram (4119:352) */}
          <div className="space-y-10 lg:hidden">
            {/* Stage 1: Front View */}
            <div className="relative mx-auto aspect-[440/627] w-full max-w-[440px]">
              <svg
                viewBox="0 0 440 627"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                fill="none"
              >
                <polyline points="141,144 141,179 214,179" stroke="#FFFFFF" strokeWidth={2} />
                <line x1="112" y1="234" x2="112" y2="298" stroke="#FFFFFF" strokeWidth={2} />
                <polyline points="239,392 299,392 299,427" stroke="#FFFFFF" strokeWidth={2} />
              </svg>

              <img
                src="/assets/character/char-front-16af7f.png"
                alt="Root Keeper Mặt Trước"
                className="pointer-events-none absolute left-[15.9%] top-[22.5%] z-10 w-[68.4%] object-contain"
              />

              <img
                src="/assets/character/gear-mask.png"
                alt="Mặt nạ phòng độc"
                className="absolute left-[20.2%] top-[11.5%] z-10 w-[21.8%] object-contain"
              />
              <div className="absolute left-[17.5%] top-[0%] z-20 w-[49%]">
                <h3 className="text-[11px] font-bold leading-tight text-white sm:text-xs">
                  Mặt nạ phòng độc
                </h3>
                <p className="mt-0.5 text-[9px] leading-snug text-white/85 sm:text-[10px]">
                  {CHARACTER_EQUIPMENT[0].description}
                </p>
              </div>

              <img
                src="/assets/character/gear-gloves.png"
                alt="Găng tay hở ngón"
                className="absolute left-[15.7%] top-[45.5%] z-10 w-[16.3%] object-contain"
              />
              <div className="absolute left-[12.7%] top-[56.3%] z-20 w-[28%]">
                <h3 className="font-alt text-[11px] font-bold leading-tight text-white sm:text-xs">
                  Găng tay hở ngón
                </h3>
                <p className="mt-0.5 font-alt text-[9px] leading-snug text-white/85 sm:text-[10px]">
                  {CHARACTER_EQUIPMENT[1].description}
                </p>
              </div>

              <img
                src="/assets/character/gear-boots.png"
                alt="Ủng cao cổ"
                className="absolute left-[61.1%] top-[68.1%] z-10 w-[12.5%] object-contain"
              />
              <div className="absolute left-[52.3%] top-[77.7%] z-20 w-[32%]">
                <h3 className="text-[11px] font-bold leading-tight text-white sm:text-xs">
                  Ủng cao cổ
                </h3>
                <p className="mt-0.5 text-[9px] leading-snug text-white/85 sm:text-[10px]">
                  {CHARACTER_EQUIPMENT[2].description}
                </p>
              </div>
            </div>

            {/* Stage 2: Back View */}
            <div className="relative mx-auto aspect-[440/605] w-full max-w-[440px]">
              <svg
                viewBox="0 0 440 605"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                fill="none"
              >
                <polyline points="101,110 101,185 206,185" stroke="#FFFFFF" strokeWidth={2} />
                <polyline points="206,305 335,305 335,410" stroke="#FFFFFF" strokeWidth={2} />
              </svg>

              <img
                src="/assets/character/char-back.png"
                alt="Root Keeper Mặt Sau"
                className="pointer-events-none absolute left-[13.9%] top-[10.6%] z-10 w-[74.8%] object-contain"
              />

              <img
                src="/assets/character/gear-backpack.png"
                alt="Balo dã chiến"
                className="absolute left-[11.4%] top-[1.5%] z-10 w-[23%] object-contain"
              />
              <div className="absolute left-[34.5%] top-[3.3%] z-20 w-[48%]">
                <h3 className="font-alt text-[11px] font-bold leading-tight text-white sm:text-xs">
                  Balo dã chiến
                </h3>
                <p className="mt-0.5 font-alt text-[9px] leading-snug text-white/85 sm:text-[10px]">
                  {CHARACTER_EQUIPMENT[3].description}
                </p>
              </div>

              <img
                src="/assets/character/gear-cloak.png"
                alt="Áo choàng"
                className="absolute left-[56.1%] top-[69.4%] z-10 w-[40.7%] object-contain"
              />
              <div className="absolute left-[15%] top-[78.3%] z-20 w-[48%] text-right">
                <h3 className="font-alt text-[11px] font-bold leading-tight text-white sm:text-xs">
                  Áo choàng
                </h3>
                <p className="mt-0.5 font-alt text-[9px] leading-snug text-white/85 sm:text-[10px]">
                  {CHARACTER_EQUIPMENT[4].description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* NHIỆM VỤ Interactive Carousel */}
        <section className="relative z-10 mx-auto max-w-[1920px] px-6 py-14 lg:px-16 lg:py-20 2xl:py-28">
          <div className="mb-10 text-center lg:mb-14">
            <h2 className="text-2xl font-bold uppercase text-[#E4542E] sm:text-4xl 2xl:text-[64px]">
              NHIỆM VỤ
            </h2>
            <div className="mx-auto mt-3 h-px w-40 bg-white/25 lg:mt-4 lg:w-64" />
          </div>

          <div className="mx-auto flex max-w-[1832px] flex-col items-center">
            {/* Mobile Horizontal Peek Carousel (4119:352) */}
            <div className="-mx-6 flex w-[calc(100%+3rem)] items-center justify-center gap-3 overflow-hidden px-2 md:hidden">
              <button
                type="button"
                onClick={() => setActiveMissionIdx(prevIdx)}
                className="w-[18%] shrink-0 cursor-pointer overflow-hidden rounded-xl opacity-65 transition hover:opacity-100"
              >
                <img
                  src={CHARACTER_MISSIONS[prevIdx].image}
                  alt={CHARACTER_MISSIONS[prevIdx].title}
                  className="aspect-video w-full object-cover"
                />
              </button>

              <div className="w-[72%] shrink-0 overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                <img
                  src={CHARACTER_MISSIONS[activeMissionIdx].image}
                  alt={CHARACTER_MISSIONS[activeMissionIdx].title}
                  className="aspect-video w-full object-cover"
                />
              </div>

              <button
                type="button"
                onClick={() => setActiveMissionIdx(nextIdx)}
                className="w-[18%] shrink-0 cursor-pointer overflow-hidden rounded-xl opacity-65 transition hover:opacity-100"
              >
                <img
                  src={CHARACTER_MISSIONS[nextIdx].image}
                  alt={CHARACTER_MISSIONS[nextIdx].title}
                  className="aspect-video w-full object-cover"
                />
              </button>
            </div>

            {/* Desktop Grid Carousel */}
            <div className="hidden w-full grid-cols-1 items-center gap-6 md:grid md:grid-cols-12">
              <button
                type="button"
                onClick={() => setActiveMissionIdx(prevIdx)}
                className="cursor-pointer overflow-hidden rounded-[15px] opacity-75 transition hover:opacity-100 md:col-span-3"
              >
                <img
                  src={CHARACTER_MISSIONS[prevIdx].image}
                  alt={CHARACTER_MISSIONS[prevIdx].title}
                  className="aspect-video w-full object-cover shadow-[4px_7px_12px_rgba(0,0,0,0.4)]"
                />
              </button>

              <div className="md:col-span-6">
                <div className="overflow-hidden rounded-[17px] border border-white/15 shadow-[5px_10px_24px_rgba(0,0,0,0.6)]">
                  <img
                    src={CHARACTER_MISSIONS[activeMissionIdx].image}
                    alt={CHARACTER_MISSIONS[activeMissionIdx].title}
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveMissionIdx(nextIdx)}
                className="cursor-pointer overflow-hidden rounded-[15px] opacity-75 transition hover:opacity-100 md:col-span-3"
              >
                <img
                  src={CHARACTER_MISSIONS[nextIdx].image}
                  alt={CHARACTER_MISSIONS[nextIdx].title}
                  className="aspect-video w-full object-cover shadow-[4px_7px_12px_rgba(0,0,0,0.4)]"
                />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-4 md:mt-8 md:gap-6">
              <button
                type="button"
                onClick={() => setActiveMissionIdx(prevIdx)}
                aria-label="Nhiệm vụ trước"
                className="cursor-pointer rounded-full border border-white/25 px-3.5 py-1.5 text-base text-white hover:border-[#E4542E] hover:bg-[#E4542E] hover:text-black md:px-4 md:py-2 md:text-lg"
              >
                ‹
              </button>
              <p className="min-w-[180px] text-center text-base font-medium text-white sm:text-xl md:min-w-[240px] md:text-3xl 2xl:text-[40px]">
                {CHARACTER_MISSIONS[activeMissionIdx].title}
              </p>
              <button
                type="button"
                onClick={() => setActiveMissionIdx(nextIdx)}
                aria-label="Nhiệm vụ tiếp theo"
                className="cursor-pointer rounded-full border border-white/25 px-3.5 py-1.5 text-base text-white hover:border-[#E4542E] hover:bg-[#E4542E] hover:text-black md:px-4 md:py-2 md:text-lg"
              >
                ›
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
