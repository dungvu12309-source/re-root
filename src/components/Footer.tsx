const SOCIAL_LINKS = [
  { name: 'Facebook', icon: '/assets/common/icon-social-1.svg', href: 'https://facebook.com' },
  { name: 'Twitter', icon: '/assets/common/icon-social-2.svg', href: 'https://twitter.com' },
  { name: 'YouTube', icon: '/assets/common/icon-social-3.svg', href: 'https://youtube.com' },
  { name: 'Instagram', icon: '/assets/common/icon-social-4.svg', href: 'https://instagram.com' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <img
        src="/assets/common/footer-bg-2ba294.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover blur-[2.5px]"
      />
      <div className="pointer-events-none absolute inset-0 bg-black/55" />

      <div className="relative z-10 mx-auto max-w-[1920px] px-6 pt-16 pb-8 lg:px-16 2xl:px-[232px] 2xl:pt-[218px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-3 lg:gap-8">
          <div className="space-y-5">
            <h3 className="text-xl font-semibold text-white lg:text-2xl">
              Thông tin liên hệ
            </h3>
            <ul className="space-y-4 text-sm font-medium text-white/95 lg:text-base 2xl:text-lg">
              <li className="flex items-start gap-3">
                <img
                  src="/assets/common/icon-place.svg"
                  alt=""
                  className="mt-0.5 h-6 w-6 shrink-0"
                />
                <span className="leading-snug">
                  Học viện Công Nghệ Bưu Chính Viễn Thông cơ sở tại TP.HCM
                </span>
              </li>
              <li className="flex items-center gap-3">
                <img
                  src="/assets/common/icon-contact-2.svg"
                  alt=""
                  className="h-6 w-6 shrink-0"
                />
                <span>+97 888 8888</span>
              </li>
              <li className="flex items-center gap-3">
                <img
                  src="/assets/common/icon-contact-3.svg"
                  alt=""
                  className="h-5 w-5 shrink-0"
                />
                <a
                  href="mailto:contactreroot32@gmail.com"
                  className="transition-colors hover:text-[#E4542E]"
                >
                  contactreroot32@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div className="flex justify-center">
            <img
              src="/assets/common/logo-nav.png"
              alt="RE-ROOT"
              className="w-60 sm:w-80 lg:w-full lg:max-w-[440px] 2xl:max-w-[530px] object-contain"
            />
          </div>

          <div className="flex flex-col items-start space-y-6 lg:items-end">
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-white lg:text-2xl">
                Theo dõi chúng tôi
              </h3>
              <div className="flex items-center gap-8">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    className="transition-transform hover:scale-110 opacity-90 hover:opacity-100"
                  >
                    <img src={item.icon} alt={item.name} className="h-7 w-7 object-contain" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 text-center font-poppins text-sm font-medium text-[#DFDFDF] lg:mt-24 lg:text-base 2xl:text-lg">
          Copyright © 2026 RE-ROOT. All rights reserved
        </div>
      </div>
    </footer>
  );
}
