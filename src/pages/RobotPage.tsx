import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ROBOTS } from '@/data/content';

export function RobotPage() {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const currentIdx = Math.max(
    0,
    ROBOTS.findIndex((r) => r.slug === (slug ?? 'navie')),
  );
  const robot = ROBOTS[currentIdx];

  const prevRobot = ROBOTS[(currentIdx - 1 + ROBOTS.length) % ROBOTS.length];
  const nextRobot = ROBOTS[(currentIdx + 1) % ROBOTS.length];

  return (
    <div className="bg-black text-white pt-14 sm:pt-16 md:pt-20 lg:pt-24">
      {/* 1. Hero Section */}
      <section className="relative flex min-h-[240px] items-center overflow-hidden sm:min-h-[340px] md:min-h-[60vh] lg:min-h-[820px] 2xl:min-h-[1080px]">
        <img
          src={robot.heroImage}
          alt={robot.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(270deg, rgba(0, 0, 0, 0.08) 0%, rgba(0, 0, 0, 0.92) 70%, #000000 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent md:h-28" />

        <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 py-10 sm:px-8 md:py-20 lg:px-20 2xl:px-[190px]">
          <div className="max-w-[55%] space-y-2 sm:max-w-xl sm:space-y-4 md:max-w-2xl md:space-y-6">
            <h1
              className="text-xl font-semibold tracking-tight sm:text-4xl md:text-6xl lg:text-7xl 2xl:text-[96px] 2xl:leading-[96px]"
              style={{ color: robot.accentColor }}
            >
              {robot.heroTitle}
            </h1>

            <ul className="space-y-1 text-xs font-semibold text-white sm:space-y-1.5 sm:text-base md:space-y-2 md:text-3xl lg:text-4xl 2xl:text-[48px] 2xl:leading-[68px]">
              {robot.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2 md:gap-3">
                  <span>•</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Left / Right Robot Switcher Arrows */}
        <button
          type="button"
          onClick={() => navigate(`/robot/${prevRobot.slug}`)}
          aria-label={`Xem ${prevRobot.name}`}
          className="absolute left-[47%] top-1/2 z-20 -translate-y-1/2 cursor-pointer p-1.5 opacity-85 transition hover:scale-110 hover:opacity-100 md:p-2"
        >
          <img
            src="/assets/common/arrow-left.svg"
            alt=""
            className="h-8 w-auto sm:h-14 md:h-24 lg:h-32 2xl:h-[150px]"
          />
        </button>

        <button
          type="button"
          onClick={() => navigate(`/robot/${nextRobot.slug}`)}
          aria-label={`Xem ${nextRobot.name}`}
          className="absolute right-[4%] top-1/2 z-20 -translate-y-1/2 cursor-pointer p-1.5 opacity-85 transition hover:scale-110 hover:opacity-100 md:right-[5%] md:p-2"
        >
          <img
            src="/assets/common/arrow-right.svg"
            alt=""
            className="h-8 w-auto sm:h-14 md:h-24 lg:h-32 2xl:h-[150px]"
          />
        </button>
      </section>

      {/* 2. Anatomy & Preview Section */}
      <section className="relative overflow-hidden py-10 md:py-20 lg:py-28">
        <img
          src="/assets/common/bg-dark-texture.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
        />

        <div className="relative z-10 mx-auto max-w-[1920px]">
          {robot.centerImage && robot.anatomyParts ? (
            <>
              {/* Proportional Anatomy Stage (All Viewports — matches Mobile 4130:1109 & 4130:1276 + Desktop) */}
              <div className="relative mx-auto aspect-[1920/1100] w-full max-w-[1920px]">
                {/* Inline Connector SVG Lines */}
                <svg
                  viewBox="0 0 1920 1100"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                >
                  {robot.anatomyParts.map((part) => {
                    if (part.polylinePoints) {
                      return (
                        <polyline
                          key={part.id}
                          points={part.polylinePoints}
                          stroke="#FFFFFF"
                          strokeWidth={2}
                        />
                      );
                    }
                    if (part.lineCoords) {
                      return (
                        <line
                          key={part.id}
                          x1={part.lineCoords.x1}
                          y1={part.lineCoords.y1}
                          x2={part.lineCoords.x2}
                          y2={part.lineCoords.y2}
                          stroke="#FFFFFF"
                          strokeWidth={2}
                        />
                      );
                    }
                    return null;
                  })}
                </svg>

                {/* Center Robot Cutout */}
                <img
                  src={robot.centerImage}
                  alt={robot.name}
                  className={`pointer-events-none absolute object-contain ${
                    robot.slug === 'navie'
                      ? 'left-[31.9%] top-[20.8%] w-[35.9%]'
                      : 'left-[31.7%] top-[20.3%] w-[36.6%]'
                  }`}
                />

                {/* Circular Detail Thumbnails + Labels */}
                {robot.anatomyParts.map((part) => (
                  <div
                    key={part.id}
                    style={{ left: part.circleLeft, top: part.circleTop }}
                    className="absolute w-[15.6%]"
                  >
                    {part.labelPosition === 'above' && (
                      <p className="mb-1 text-center text-[9px] font-semibold leading-tight text-white sm:text-xs md:mb-3 md:text-sm lg:text-base xl:text-xl 2xl:text-[32px]">
                        {part.label}
                      </p>
                    )}
                    <div className="aspect-square w-full overflow-hidden rounded-full shadow-2xl">
                      <img
                        src={part.image}
                        alt={part.label}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {part.labelPosition === 'below' && (
                      <p className="mt-1 text-center text-[9px] font-semibold leading-tight text-white sm:text-xs md:mt-3 md:text-sm lg:text-base xl:text-xl 2xl:text-[32px]">
                        {part.label}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Video / Trailer Preview Card */}
              {robot.videoImage && (
                <div className="mx-auto mt-10 w-[84%] max-w-[1422px] sm:w-[90%] md:mt-16 md:w-full md:px-6 lg:mt-24">
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(true)}
                    aria-label={`Xem giới thiệu ${robot.name}`}
                    className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl shadow-[5px_6px_20px_rgba(0,0,0,0.5)] md:rounded-[20px]"
                  >
                    <img
                      src={robot.videoImage}
                      alt={`${robot.name} gameplay preview`}
                      className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/15 transition group-hover:bg-black/30">
                      <svg
                        viewBox="0 0 100 100"
                        className="h-12 w-12 text-white/35 transition-transform duration-300 group-hover:scale-110 group-hover:text-white/60 sm:h-20 sm:w-20 md:h-28 md:w-28 lg:h-36 lg:w-36"
                        fill="currentColor"
                      >
                        <polygon points="28,16 86,50 28,84" />
                      </svg>
                    </div>
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Showcase Layout for Robot Cua & Robot Ong */
            <div className="mx-auto max-w-5xl px-5 py-6 md:px-6 md:py-10">
              <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-white/15 bg-black/70 p-6 backdrop-blur-sm md:grid-cols-2 md:gap-10 md:rounded-[28px] md:p-8 lg:p-12">
                <img
                  src={robot.bannerImage}
                  alt={robot.name}
                  className="mx-auto w-full max-w-xs object-contain md:max-w-md"
                />
                <div className="space-y-4 md:space-y-5">
                  <h2
                    className="text-2xl font-bold sm:text-3xl md:text-4xl"
                    style={{ color: robot.accentColor }}
                  >
                    {robot.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
                    {robot.summary}
                  </p>
                  <ul className="space-y-1.5 text-sm font-medium text-white/80 md:space-y-2 md:text-base">
                    {robot.features.map((feat) => (
                      <li key={feat}>• {feat}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Video Lightbox Modal */}
      {videoModalOpen && robot.videoImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 backdrop-blur-sm"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-[24px] border border-white/15 bg-[#101010] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <h3
                className="text-xl font-bold"
                style={{ color: robot.accentColor }}
              >
                {robot.name} — Trailer Giới Thiệu
              </h3>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Đóng"
                className="cursor-pointer rounded-full px-3 py-1 text-xl text-white/70 hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="relative aspect-video bg-black">
              <img
                src={robot.videoImage}
                alt={robot.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 p-6 text-center">
                <p className="text-xl font-semibold text-white">
                  Video gameplay {robot.name} sẽ sớm ra mắt
                </p>
                <p className="mt-2 text-sm text-white/75">
                  Đăng ký nhận thông báo để xem bản demo đầy đủ ngay khi phát hành.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
