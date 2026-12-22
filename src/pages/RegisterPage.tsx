import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

export function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: { fullName?: string; email?: string } = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Vui lòng nhập họ và tên của bạn.';
    }

    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Vui lòng nhập địa chỉ email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Địa chỉ email không hợp lệ.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  }

  function handleReset() {
    setFullName('');
    setEmail('');
    setErrors({});
    setSubmitted(false);
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 pt-20 pb-14 sm:pt-28 sm:pb-20 lg:pt-36">
      <img
        src="/assets/register/register-bg-7bd9ef.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/85" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E4542E]/15 blur-[120px]" />

      {!submitted ? (
        <div className="relative z-10 w-full max-w-[540px] overflow-hidden rounded-3xl border border-white/15 bg-black/80 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl">
          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-[#E4542E] to-transparent" />

          <div className="px-5 py-8 sm:px-12 sm:py-12">
            <img
              src="/assets/common/logo-nav.png"
              alt="RE-ROOT"
              className="mx-auto mb-6 h-10 w-auto object-contain sm:h-12"
            />

            <h1 className="text-center text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl">
              ĐĂNG KÝ NHẬN THÔNG TIN
            </h1>
            <p className="mt-2.5 text-center text-sm text-white/65 sm:text-base">
              Cập nhật sớm nhất về bản demo, cốt truyện và ngày ra mắt của RE:ROOT.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/80 sm:text-sm"
                >
                  Họ và tên
                </label>
                <div className="relative">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/45"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                    />
                  </svg>
                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder="Trần Quốc Khánh"
                    className={`h-13 w-full rounded-xl border bg-white/[0.07] pl-11 pr-4 text-base text-white placeholder:text-white/35 transition focus:border-[#E4542E] focus:bg-white/[0.1] focus:outline-none focus:ring-2 focus:ring-[#E4542E]/30 ${
                      errors.fullName ? 'border-[#FF9A68]' : 'border-white/15'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1.5 text-xs font-medium text-[#FF9A68]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/80 sm:text-sm"
                >
                  Email
                </label>
                <div className="relative">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/45"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                    />
                  </svg>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="quockhanh2004@gmail.com"
                    className={`h-13 w-full rounded-xl border bg-white/[0.07] pl-11 pr-4 text-base text-white placeholder:text-white/35 transition focus:border-[#E4542E] focus:bg-white/[0.1] focus:outline-none focus:ring-2 focus:ring-[#E4542E]/30 ${
                      errors.email ? 'border-[#FF9A68]' : 'border-white/15'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-[#FF9A68]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#E4542E] to-[#f0653e] text-base font-extrabold tracking-wider text-black shadow-[0_8px_28px_rgba(228,84,46,0.35)] transition hover:brightness-110 hover:shadow-[0_10px_34px_rgba(228,84,46,0.5)] active:scale-[0.99] sm:text-lg"
                >
                  <span>ĐĂNG KÝ</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.4}
                    aria-hidden="true"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </button>
              </div>
            </form>

            <p className="mt-6 text-center text-xs text-white/45">
              Chúng tôi cam kết bảo mật thông tin và không gửi thư rác.
            </p>
          </div>
        </div>
      ) : (
        <div className="relative z-10 w-full max-w-[580px] overflow-hidden rounded-3xl border border-white/15 bg-black/80 text-center shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl">
          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-[#E4542E] to-transparent" />

          <div className="px-7 py-12 sm:px-14 sm:py-14">
            <img
              src="/assets/common/logo-nav.png"
              alt="RE-ROOT"
              className="mx-auto mb-8 h-10 w-auto object-contain sm:h-12"
            />

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#E4542E]/40 bg-[#E4542E]/15 text-[#E4542E] shadow-[0_0_32px_rgba(228,84,46,0.3)]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
                className="h-8 w-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>
            </div>

            <h1 className="text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl">
              ĐĂNG KÝ THÀNH CÔNG!
            </h1>

            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
              Đăng ký thành công. Chúng tôi sẽ thông báo cập nhật về game sớm nhất thông
              qua email{' '}
              <span className="font-semibold text-[#FF9A68]">{email.trim()}</span>!
            </p>

            <div className="mt-9 flex flex-col items-center gap-3">
              <Link
                to="/"
                className="inline-flex h-13 w-full max-w-xs items-center justify-center rounded-xl bg-gradient-to-r from-[#E4542E] to-[#f0653e] text-base font-extrabold uppercase tracking-wider text-black shadow-[0_8px_28px_rgba(228,84,46,0.35)] transition hover:brightness-110"
              >
                VỀ TRANG CHỦ
              </Link>
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer rounded-lg px-4 py-2 text-xs font-medium text-white/55 transition hover:text-white"
              >
                Đăng ký email khác
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
