import { useState } from 'react';
import { CHARACTER_EQUIPMENT, CHARACTER_MISSIONS } from '@/data/content';

export function CharacterPage() {
  const [activeMissionIdx, setActiveMissionIdx] = useState(1);

  const prevIdx =
    (activeMissionIdx - 1 + CHARACTER_MISSIONS.length) % CHARACTER_MISSIONS.length;
  const nextIdx = (activeMissionIdx + 1) % CHARACTER_MISSIONS.length;

  return (
    <div className="relative bg-black text-white overflow-hidden">
      {/* Upper Hero Backdrop */}
      <section className="relative pt-20 lg:pt-24">
        <div className="relative min-h-[420px] sm:min-h-[540px] lg:min-h-[720px] w-full overflow-hidden">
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
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
        />

        {/* Bio Section */}
        <section className="relative z-10 mx-auto max-w-[1920px] px-6 pb-20 lg:px-16 2xl:px-[120px]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="relative -mt-32 flex justify-center lg:-mt-72 lg:col-span-5">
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
        <section className="relative z-10 mx-auto max-w-[1920px] px-4 py-16 lg:px-0 lg:py-24">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-[#E4542E] sm:text-5xl 2xl:text-[64px]">
              TRANG BỊ
            </h2>
            <div className="mx-auto mt-4 h-px w-64 bg-white/25" />
          </div>

          {/* Desktop Proportional Callout Diagram */}
          <div className="hidden lg:block">
            {/* Front View Stage */}
            <div className="relative mx-auto w-full max-w-[1920px] aspect-[1920/1220]">
              {/* White Circle Backdrop */}
              <div className="absolute left-[30.6%] top-[14%] w-[38.7%] aspect-square rounded-full bg-white shadow-2xl" />

              {/* Front Character */}
              <img
                src="/assets/character/char-front-16af7f.png"
                alt="Root Keeper Mặt Trước"
                className="pointer-events-none absolute left-[21.9%] top-[8.5%] w-[56.25%] object-contain"
              />

              {/* Gear Items */}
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

              {/* Callout SVG Lines */}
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

              {/* Labels */}
              <div className="absolute left-[77.1%] top-[25.9%] w-[18.2%]">
                <h3 className="text-xl xl:text-2xl 2xl:text-[32px] font-bold text-white">
                  Mặt nạ phòng độc
                </h3>
                <p className="mt-2 text-xs xl:text-sm 2xl:text-base leading-relaxed text-white/90">
                  {CHARACTER_EQUIPMENT[0].description}
                </p>
              </div>

              <div className="absolute left-[9.7%] top-[57.6%] w-[18.2%]">
                <h3 className="font-alt text-xl xl:text-2xl 2xl:text-[32px] font-bold text-white">
                  Găng tay hở ngón
                </h3>
                <p className="mt-2 font-alt text-xs xl:text-sm 2xl:text-base leading-relaxed text-white/90">
                  {CHARACTER_EQUIPMENT[1].description}
                </p>
              </div>

              <div className="absolute left-[74.8%] top-[57.6%] w-[18.2%]">
                <h3 className="text-xl xl:text-2xl 2xl:text-[32px] font-bold text-white">
                  Ủng cao cổ
                </h3>
                <p className="mt-2 text-xs xl:text-sm 2xl:text-base leading-relaxed text-white/90">
                  {CHARACTER_EQUIPMENT[2].description}
                </p>
              </div>
            </div>

            {/* Back View Stage */}
            <div className="relative mx-auto w-full max-w-[1920px] aspect-[1920/1220]">
              {/* White Circle Backdrop */}
              <div className="absolute left-[30.6%] top-[19.5%] w-[38.7%] aspect-square rounded-full bg-white shadow-2xl" />

              {/* Back Character */}
              <img
                src="/assets/character/char-back.png"
                alt="Root Keeper Mặt Sau"
                className="pointer-events-none absolute left-[25.7%] top-[0%] w-[50.6%] object-contain"
              />

              {/* Gear Items */}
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

              {/* Callout SVG Lines */}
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

              {/* Labels */}
              <div className="absolute left-[9.7%] top-[22.8%] w-[18.2%]">
                <h3 className="font-alt text-xl xl:text-2xl 2xl:text-[32px] font-bold text-white">
                  Balo dã chiến
                </h3>
                <p className="mt-2 font-alt text-xs xl:text-sm 2xl:text-base leading-relaxed text-white/90">
                  {CHARACTER_EQUIPMENT[3].description}
                </p>
              </div>

              <div className="absolute left-[74.8%] top-[70.1%] w-[18.2%]">
                <h3 className="font-alt text-xl xl:text-2xl 2xl:text-[32px] font-bold text-white">
                  Áo choàng
                </h3>
                <p className="mt-2 font-alt text-xs xl:text-sm 2xl:text-base leading-relaxed text-white/90">
                  {CHARACTER_EQUIPMENT[4].description}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile / Tablet Responsive Equipment Grid */}
          <div className="space-y-10 lg:hidden">
            <div className="relative mx-auto flex max-w-xs items-center justify-center">
              <div className="h-60 w-60 rounded-full bg-white" />
              <img
                src="/assets/character/char-front-16af7f.png"
                alt="Root Keeper"
                className="absolute inset-0 m-auto h-72 object-contain"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {CHARACTER_EQUIPMENT.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col items-center gap-4 rounded-2xl border border-white/15 bg-black/70 p-6 text-center backdrop-blur-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-36 w-36 object-contain"
                  />
                  <h3 className="text-xl font-bold text-white">{item.name}</h3>
                  <p className="text-sm leading-relaxed text-white/85">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* NHIỆM VỤ Interactive Carousel */}
        <section className="relative z-10 mx-auto max-w-[1920px] px-6 py-20 lg:px-16 2xl:py-28">
          <div className="mb-14 text-center">
            <h2 className="text-4xl font-bold text-[#E4542E] sm:text-5xl 2xl:text-[64px]">
              NHIỆM VỤ
            </h2>
            <div className="mx-auto mt-4 h-px w-64 bg-white/25" />
          </div>

          <div className="mx-auto flex max-w-[1832px] flex-col items-center">
            <div className="grid w-full grid-cols-1 items-center gap-6 md:grid-cols-12">
              {/* Left Small Card */}
              <button
                type="button"
                onClick={() => setActiveMissionIdx(prevIdx)}
                className="hidden cursor-pointer overflow-hidden rounded-[15px] opacity-75 transition hover:opacity-100 md:col-span-3 md:block"
              >
                <img
                  src={CHARACTER_MISSIONS[prevIdx].image}
                  alt={CHARACTER_MISSIONS[prevIdx].title}
                  className="aspect-video w-full object-cover shadow-[4px_7px_12px_rgba(0,0,0,0.4)]"
                />
              </button>

              {/* Center Active Card */}
              <div className="md:col-span-6">
                <div className="overflow-hidden rounded-[17px] border border-white/15 shadow-[5px_10px_24px_rgba(0,0,0,0.6)]">
                  <img
                    src={CHARACTER_MISSIONS[activeMissionIdx].image}
                    alt={CHARACTER_MISSIONS[activeMissionIdx].title}
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </div>

              {/* Right Small Card */}
              <button
                type="button"
                onClick={() => setActiveMissionIdx(nextIdx)}
                className="hidden cursor-pointer overflow-hidden rounded-[15px] opacity-75 transition hover:opacity-100 md:col-span-3 md:block"
              >
                <img
                  src={CHARACTER_MISSIONS[nextIdx].image}
                  alt={CHARACTER_MISSIONS[nextIdx].title}
                  className="aspect-video w-full object-cover shadow-[4px_7px_12px_rgba(0,0,0,0.4)]"
                />
              </button>
            </div>

            <div className="mt-8 flex items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveMissionIdx(prevIdx)}
                aria-label="Nhiệm vụ trước"
                className="cursor-pointer rounded-full border border-white/25 px-4 py-2 text-lg text-white hover:bg-[#E4542E] hover:border-[#E4542E] hover:text-black"
              >
                ‹
              </button>
              <p className="min-w-[240px] text-center text-2xl font-medium text-white sm:text-3xl 2xl:text-[40px]">
                {CHARACTER_MISSIONS[activeMissionIdx].title}
              </p>
              <button
                type="button"
                onClick={() => setActiveMissionIdx(nextIdx)}
                aria-label="Nhiệm vụ tiếp theo"
                className="cursor-pointer rounded-full border border-white/25 px-4 py-2 text-lg text-white hover:bg-[#E4542E] hover:border-[#E4542E] hover:text-black"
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
