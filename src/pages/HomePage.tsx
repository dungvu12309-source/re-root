import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROBOTS, WORLD_LOCATIONS } from '@/data/content';

export function HomePage() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  return (
    <div className="bg-black text-white">
      {/* 1. Hero Section */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-20 lg:pt-24">
        <img
          src="/assets/home/hero-bg.png"
          alt="RE-ROOT Hero"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1920px] px-6 py-24 lg:px-20 2xl:px-[200px]">
          <div className="max-w-4xl space-y-10">
            <h1 className="font-extrabold leading-[1.12] tracking-tight text-white">
              <span className="block text-[clamp(2.4rem,5vw,6rem)]">
                Khám Phá Tàn Tích
              </span>
              <span className="mt-2 block text-[clamp(1.75rem,3.3vw,4rem)]">
                Tìm Lại Sự Sống
              </span>
            </h1>

            <button
              type="button"
              onClick={() => setDownloadModalOpen(true)}
              className="group inline-flex cursor-pointer items-center gap-5 rounded-[28px] border-2 border-white bg-black/25 px-7 py-4 text-xl font-medium text-white backdrop-blur-sm transition hover:bg-[#E4542E] hover:border-[#E4542E] hover:text-black sm:px-10 sm:py-5 sm:text-2xl lg:text-3xl"
            >
              <span>Tải xuống cho PC</span>
              <img
                src="/assets/common/icon-download.svg"
                alt=""
                className="h-8 w-8 object-contain transition group-hover:invert sm:h-11 sm:w-11"
              />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Cốt Truyện RE:ROOT */}
      <section className="relative flex min-h-[75vh] items-center overflow-hidden py-24 lg:min-h-[920px] lg:py-32">
        <img
          src="/assets/home/story-bg.png"
          alt="Cốt Truyện RE:ROOT"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1920px] px-6 lg:px-20 2xl:px-[168px]">
          <h2 className="mb-8 text-3xl font-bold text-[#E4542E] sm:text-5xl 2xl:text-[64px] 2xl:leading-[70px]">
            Cốt Truyện RE:ROOT
          </h2>
          <p className="max-w-[1583px] text-justify text-lg font-medium leading-relaxed text-white/95 sm:text-2xl lg:text-3xl 2xl:text-[40px] 2xl:leading-[70px]">
            Trong một tương lai hậu tận thế, ô nhiễm và sự cạn kiệt tài nguyên đã khiến
            Trái Đất trở nên hoang tàn, buộc nhân loại phải rời bỏ quê hương. Người Gieo
            Hạt cùng người bạn robot AI Navie bắt đầu hành trình khám phá thế giới, khôi
            phục hệ sinh thái và tìm hiểu nguyên nhân dẫn đến thảm họa.
          </p>
        </div>
      </section>

      {/* 2.5 Showcase / Trailer Slot (Rectangle 99) */}
      <section className="bg-black py-16 lg:py-24">
        <div className="mx-auto max-w-[1558px] px-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-[32px] border border-white/15 bg-black shadow-2xl lg:rounded-[51px]">
            <iframe
              src="https://www.youtube.com/embed/3Jch7bbC41Q?rel=0"
              title="RE:ROOT Official Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </section>

      {/* 3. Bối Cảnh Trong Game */}
      <section className="bg-black py-24 lg:py-32">
        <div className="mx-auto max-w-[1920px] px-6 lg:px-20 2xl:px-[168px]">
          <h2 className="mb-16 text-3xl font-bold text-[#E4542E] sm:text-5xl 2xl:mb-24 2xl:text-[64px] 2xl:leading-[70px]">
            Bối Cảnh Trong Game
          </h2>

          <div className="space-y-20 lg:space-y-28">
            {WORLD_LOCATIONS.map((loc) => {
              const isImageLeft = loc.homeAlign === 'left';
              return (
                <Link
                  key={loc.id}
                  to={`/world#${loc.id}`}
                  className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={`lg:col-span-6 ${
                      isImageLeft ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="overflow-hidden rounded-[24px] lg:rounded-[30px] shadow-[5px_7px_16px_rgba(0,0,0,0.45)]">
                      <img
                        src={loc.homeCardImage}
                        alt={loc.name}
                        className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <div
                    className={`space-y-4 lg:col-span-6 ${
                      isImageLeft
                        ? 'lg:order-2 lg:text-left'
                        : 'lg:order-1 lg:text-right'
                    }`}
                  >
                    <h3
                      className="text-3xl font-bold transition-opacity group-hover:opacity-85 sm:text-5xl 2xl:text-[64px] 2xl:leading-[70px]"
                      style={{ color: loc.color }}
                    >
                      {loc.name}
                    </h3>
                    <p className="text-base font-light leading-relaxed text-white/90 sm:text-xl lg:text-2xl 2xl:text-[32px] 2xl:leading-[56px]">
                      {loc.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Root Keeper */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <img
          src="/assets/home/rootkeeper-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />

        <div className="relative z-10 mx-auto max-w-[1920px] px-6 lg:px-20 2xl:px-[200px]">
          <h2 className="mb-10 text-3xl font-bold text-[#E4542E] sm:text-5xl 2xl:text-[64px] 2xl:leading-[70px]">
            Root Keeper
          </h2>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Character Portrait + White Circle Backdrop */}
            <div className="relative flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-[520px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[17%] z-0 aspect-square w-[56%] -translate-x-1/2 rounded-full bg-white shadow-2xl"
                />
                <img
                  src="/assets/home/rootkeeper-char.png"
                  alt="Root Keeper"
                  className="relative z-10 w-full object-contain drop-shadow-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[6%] left-1/2 z-0 h-10 w-[52%] -translate-x-1/2 rounded-full bg-black/50 blur-[6px]"
                />
              </div>
            </div>

            {/* Description + Thumbnails + CTA */}
            <div className="flex flex-col gap-10 lg:col-span-7">
              <p className="text-lg font-normal leading-relaxed text-white/95 sm:text-2xl lg:text-3xl 2xl:text-[32px] 2xl:leading-[64px]">
                Root Keeper là danh xưng dành cho người mang sứ mệnh khôi phục sự sống
                trên Trái Đất sau thảm họa môi trường. Là một con người bình thường, Root
                Keeper không sở hữu sức mạnh phi thường mà có lòng tò mò, sự kiên trì và
                niềm tin rằng thiên nhiên vẫn có thể hồi sinh.
              </p>

              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-5 sm:gap-8">
                  <img
                    src="/assets/home/rootkeeper-thumb-1.png"
                    alt="Root Keeper mặt trước"
                    className="h-36 w-36 object-contain transition-transform hover:scale-105 sm:h-52 sm:w-52 2xl:h-[260px] 2xl:w-[260px]"
                  />
                  <img
                    src="/assets/home/rootkeeper-thumb-2.png"
                    alt="Root Keeper mặt sau"
                    className="h-36 w-36 object-contain transition-transform hover:scale-105 sm:h-52 sm:w-52 2xl:h-[260px] 2xl:w-[260px]"
                  />
                </div>

                <Link
                  to="/character"
                  className="relative inline-flex h-[76px] w-[270px] items-center justify-center transition-transform hover:scale-105 sm:h-[85px] sm:w-[306px]"
                >
                  <img
                    src="/assets/home/btn-learn-more-shape.svg"
                    alt=""
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                  <span className="relative z-10 text-xl font-semibold text-black sm:text-2xl 2xl:text-[28px]">
                    TÌM HIỂU THÊM
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Robot Showcase */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <img
          src="/assets/common/bg-dark-texture.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="relative z-10 mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-14">
          <h2 className="mb-16 px-4 font-poppins text-4xl font-bold text-[#E4542E] sm:text-5xl lg:px-16 2xl:mb-24 2xl:text-[64px]">
            Robot
          </h2>

          <div className="space-y-16 lg:space-y-24">
            {ROBOTS.map((robot) => {
              const isTextLeft = robot.bannerAlign === 'left';
              return (
                <Link
                  key={robot.slug}
                  to={`/robot/${robot.slug}`}
                  className="group relative block mx-auto w-full max-w-[1745px]"
                >
                  <div className="relative flex min-h-[190px] items-center sm:min-h-[280px] lg:min-h-[380px] 2xl:min-h-[520px]">
                    <img
                      src={robot.bannerSvg}
                      alt=""
                      className="w-full h-auto object-contain drop-shadow-[1px_4px_8px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-[1.01]"
                    />

                    {/* Robot Image */}
                    <img
                      src={robot.bannerImage}
                      alt={robot.name}
                      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 object-contain transition-transform duration-500 group-hover:scale-105 ${
                        isTextLeft
                          ? 'right-[4%] w-[40%] max-h-[118%]'
                          : 'left-[2%] w-[44%] max-h-[122%]'
                      }`}
                    />

                    {/* Robot Title */}
                    <div
                      className={`absolute top-1/2 -translate-y-1/2 ${
                        isTextLeft
                          ? 'left-[10%] sm:left-[18%]'
                          : 'right-[10%] sm:right-[14%]'
                      }`}
                    >
                      <span
                        className="block font-medium tracking-tight text-3xl sm:text-5xl md:text-6xl lg:text-7xl 2xl:text-[96px]"
                        style={{ color: robot.bannerTitleColor }}
                      >
                        {robot.name}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Download Modal */}
      {downloadModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={() => setDownloadModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-[28px] border border-white/15 bg-[#0f0f0f] p-8 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-[#E4542E]">
                Tải xuống RE:ROOT (PC)
              </h3>
              <button
                type="button"
                onClick={() => setDownloadModalOpen(false)}
                aria-label="Đóng"
                className="cursor-pointer rounded-full px-3 py-1 text-xl text-white/70 hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>
            <p className="mb-5 text-base leading-relaxed text-white/85">
              Phiên bản demo PC (Windows 10/11 64-bit) đang được hoàn thiện. Đăng ký email
              để nhận link tải sớm nhất khi bản build chính thức phát hành.
            </p>
            <div className="mb-6 rounded-2xl border border-white/10 bg-black/60 p-4 text-sm text-white/75 space-y-1.5">
              <p>
                <strong className="text-white">Hệ điều hành:</strong> Windows 10 / 11 (64-bit)
              </p>
              <p>
                <strong className="text-white">CPU:</strong> Intel Core i5 / AMD Ryzen 5 trở lên
              </p>
              <p>
                <strong className="text-white">RAM:</strong> 8 GB • <strong className="text-white">Dung lượng:</strong> 4 GB trống
              </p>
            </div>
            <div className="flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setDownloadModalOpen(false)}
                className="cursor-pointer rounded-xl border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
              >
                Đóng
              </button>
              <Link
                to="/register"
                onClick={() => setDownloadModalOpen(false)}
                className="rounded-xl bg-[#E4542E] px-6 py-2.5 text-sm font-bold text-black transition hover:bg-[#ff6a42]"
              >
                Đăng ký nhận bản tải
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
