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

      <div className="relative z-10 mx-auto max-w-[1920px] px-6 pt-10 pb-6 lg:px-14 lg:pt-12 lg:pb-6 2xl:px-[160px]">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="order-2 mx-auto w-full max-w-md space-y-3 border-t border-white/50 pt-6 lg:order-1 lg:mx-0 lg:max-w-none lg:border-t-0 lg:pt-0">
            <h3 className="text-center text-base font-semibold text-white lg:text-left lg:text-lg">
              Thông tin liên hệ
            </h3>
            <ul className="mx-auto w-fit max-w-full space-y-2.5 text-xs font-medium text-white/95 lg:mx-0 lg:w-full lg:text-sm">
              <li className="flex items-start gap-2.5">
                <img
                  src="/assets/common/icon-place.svg"
                  alt=""
                  className="mt-0.5 h-4 w-4 shrink-0 lg:h-5 lg:w-5"
                />
                <span className="leading-snug">
                  Học viện Công Nghệ Bưu Chính Viễn Thông cơ sở tại TP.HCM
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <img
                  src="/assets/common/icon-contact-2.svg"
                  alt=""
                  className="h-4 w-4 shrink-0 lg:h-5 lg:w-5"
                />
                <span>+97 888 8888</span>
              </li>
              <li className="flex items-center gap-2.5">
                <img
                  src="/assets/common/icon-contact-3.svg"
                  alt=""
                  className="h-4 w-4 shrink-0 lg:h-5 lg:w-5"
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
              className="w-44 object-contain sm:w-52 lg:w-full lg:max-w-[260px] 2xl:max-w-[300px]"
            />
          </div>

          <div className="order-3 mx-auto flex w-full max-w-md flex-col items-center space-y-3 border-t border-white/50 pt-6 text-center lg:mx-0 lg:max-w-none lg:items-end lg:border-t-0 lg:pt-0 lg:text-left">
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-white lg:text-lg">
                Theo dõi chúng tôi
              </h3>
              <div className="flex items-center justify-center gap-5 lg:justify-start">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    className="opacity-90 transition-transform hover:scale-110 hover:opacity-100"
                  >
                    <img src={item.icon} alt={item.name} className="h-5 w-5 object-contain" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 text-center font-poppins text-xs font-medium text-[#DFDFDF] lg:mt-10 lg:text-sm">
          Copyright © 2026 RE-ROOT. All rights reserved
        </div>
      </div>
    </footer>
  );
}
