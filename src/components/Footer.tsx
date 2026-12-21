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
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
          <div className="order-2 mx-auto w-full max-w-md space-y-5 border-t border-white/50 pt-8 lg:order-1 lg:mx-0 lg:max-w-none lg:border-t-0 lg:pt-0">
            <h3 className="text-center text-xl font-semibold text-white lg:text-left lg:text-2xl">
              Thông tin liên hệ
            </h3>
            <ul className="mx-auto w-fit max-w-full space-y-4 text-sm font-medium text-white/95 lg:mx-0 lg:w-full lg:text-base 2xl:text-lg">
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

          <div className="order-1 flex justify-center lg:order-2">
            <img
              src="/assets/common/logo-nav.png"
              alt="RE-ROOT"
              className="w-60 sm:w-80 lg:w-full lg:max-w-[440px] 2xl:max-w-[530px] object-contain"
            />
          </div>

          <div className="order-3 mx-auto flex w-full max-w-md flex-col items-center space-y-6 border-t border-white/50 pt-8 text-center lg:mx-0 lg:max-w-none lg:items-end lg:border-t-0 lg:pt-0 lg:text-left">
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-white lg:text-2xl">
                Theo dõi chúng tôi
              </h3>
              <div className="flex items-center justify-center gap-8 lg:justify-start">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    className="opacity-90 transition-transform hover:scale-110 hover:opacity-100"
                  >
                    <img src={item.icon} alt={item.name} className="h-7 w-7 object-contain" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 text-center font-poppins text-sm font-medium text-[#DFDFDF] lg:mt-24 lg:text-base 2xl:text-lg">
          Copyright © 2026 RE-ROOT. All rights reserved
        </div>
      </div>
    </footer>
  );
}
