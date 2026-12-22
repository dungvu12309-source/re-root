import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROBOTS } from '@/data/content';

interface NavLinkItem {
  label: string;
  to: string;
  match: (pathname: string) => boolean;
}

const NAV_ITEMS: NavLinkItem[] = [
  { label: 'Trang chủ', to: '/', match: (p) => p === '/' },
  { label: 'Nhân vật', to: '/character', match: (p) => p.startsWith('/character') },
  { label: 'Thế giới', to: '/world', match: (p) => p.startsWith('/world') },
  { label: 'Robot', to: '/robot/navie', match: (p) => p.startsWith('/robot') },
  { label: 'Bảng tin', to: '/news', match: (p) => p.startsWith('/news') },
  { label: 'Đăng ký', to: '/register', match: (p) => p.startsWith('/register') },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [robotOpen, setRobotOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setRobotOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 sm:h-16 bg-black/90 md:h-20 md:bg-black/25 lg:h-24 2xl:h-[140px] backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1920px] items-center justify-between px-5 sm:px-6 lg:px-14 2xl:px-[101px]">
        <Link to="/" className="flex shrink-0 items-center" aria-label="RE-ROOT Trang chủ">
          <img
            src="/assets/common/logo-nav.png"
            alt="RE-ROOT"
            className="h-6 w-auto object-contain sm:h-8 md:h-10 lg:h-12 2xl:h-[67px]"
          />
        </Link>

        <nav className="hidden h-full items-stretch md:flex md:gap-2 lg:gap-5 xl:gap-8 2xl:gap-12">
          {NAV_ITEMS.map((item) => {
            const isActive = item.match(pathname);

            if (item.label === 'Robot') {
              return (
                <div
                  key={item.to}
                  ref={dropdownRef}
                  className="relative flex h-full items-stretch"
                  onMouseEnter={() => setRobotOpen(true)}
                  onMouseLeave={() => setRobotOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setRobotOpen((prev) => !prev)}
                    aria-expanded={robotOpen}
                    className={`flex h-full cursor-pointer items-center justify-center px-4 lg:px-6 2xl:w-[190px] font-bold text-base lg:text-lg xl:text-xl 2xl:text-2xl whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#E4542E] text-black'
                        : 'text-white hover:text-[#E4542E]'
                    }`}
                  >
                    {item.label}
                  </button>

                  {robotOpen && (
                    <div className="absolute left-0 top-full w-[200px] bg-black shadow-2xl border-t border-white/10">
                      {ROBOTS.map((robot) => {
                        const isRobotActive = pathname === `/robot/${robot.slug}`;
                        return (
                          <Link
                            key={robot.slug}
                            to={`/robot/${robot.slug}`}
                            onClick={() => setRobotOpen(false)}
                            className={`flex h-[72px] 2xl:h-[90px] w-full items-center justify-center px-4 text-center text-lg lg:text-xl 2xl:text-2xl font-medium transition-colors ${
                              isRobotActive
                                ? 'bg-white/10 text-[#E4542E]'
                                : 'text-white hover:bg-[#E4542E] hover:text-black'
                            }`}
                          >
                            {robot.navLabel}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex h-full items-center justify-center px-4 lg:px-6 2xl:w-[190px] font-bold text-base lg:text-lg xl:text-xl 2xl:text-2xl whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#E4542E] text-black'
                    : 'text-white hover:text-[#E4542E]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Mở menu"
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 cursor-pointer flex-col items-center justify-center gap-1.5 text-white md:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-white transition-transform ${
              mobileOpen ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-white transition-opacity ${
              mobileOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-white transition-transform ${
              mobileOpen ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 bg-black px-5 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => {
              const isActive = item.match(pathname);
              if (item.label === 'Robot') {
                return (
                  <div key={item.to} className="py-2">
                    <div
                      className={`rounded-lg px-4 py-2.5 text-base font-bold ${
                        isActive ? 'bg-[#E4542E] text-black' : 'text-white'
                      }`}
                    >
                      Robot
                    </div>
                    <div className="mt-1 ml-4 flex flex-col gap-1 border-l border-white/15 pl-3">
                      {ROBOTS.map((robot) => (
                        <Link
                          key={robot.slug}
                          to={`/robot/${robot.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className={`rounded-md px-3 py-2 text-sm font-medium ${
                            pathname === `/robot/${robot.slug}`
                              ? 'text-[#E4542E]'
                              : 'text-white/85 hover:text-white'
                          }`}
                        >
                          {robot.navLabel}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <div key={item.to} className="py-1.5">
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-4 py-2.5 text-base font-bold ${
                      isActive
                        ? 'bg-[#E4542E] text-black'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
