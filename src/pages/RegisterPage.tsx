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

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 pt-28 pb-20 lg:pt-36">
      <img
        src="/assets/register/register-bg-7bd9ef.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
      />
      <div className="pointer-events-none absolute inset-0 bg-black/35" />

      {!submitted ? (
        <div className="relative z-10 w-full max-w-[702px] rounded-[30px] bg-black px-6 py-12 shadow-2xl sm:px-14 sm:py-16">
          <img
            src="/assets/common/logo-emblem.png"
            alt="RE-ROOT"
            className="mx-auto mb-4 h-36 w-36 object-contain sm:h-48 sm:w-48"
          />

          <h1 className="text-center text-2xl font-black uppercase leading-tight text-white sm:text-4xl">
            ĐĂNG KÝ
            <br />
            NHẬN THÔNG TIN
          </h1>

          <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-6">
            <div>
              <label
                htmlFor="fullName"
                className="mb-2.5 block text-xl font-normal text-white sm:text-3xl 2xl:text-[42px]"
              >
                Họ và tên
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Trần Quốc Khánh"
                className="h-12 w-full rounded-[20px] bg-white px-6 text-lg font-light text-black placeholder:text-black/35 focus:outline-none focus:ring-2 focus:ring-[#E4542E] sm:h-[52px] sm:text-2xl"
              />
              {errors.fullName && (
                <p className="mt-1.5 text-sm text-[#FF9A68]">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2.5 block text-xl font-normal text-white sm:text-3xl 2xl:text-[42px]"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Quockhanh2004@gmail.com"
                className="h-12 w-full rounded-[20px] bg-white px-6 text-lg font-light text-black placeholder:text-black/35 focus:outline-none focus:ring-2 focus:ring-[#E4542E] sm:h-[52px] sm:text-2xl"
              />
              {errors.email && (
                <p className="mt-1.5 text-sm text-[#FF9A68]">{errors.email}</p>
              )}
            </div>

            <div className="pt-6 text-center">
              <button
                type="submit"
                className="inline-flex h-16 w-full max-w-[319px] cursor-pointer items-center justify-center rounded-[20px] bg-[#E4542E] text-2xl font-black text-black transition hover:bg-[#ff6a42] active:scale-[0.98] sm:h-[84px] sm:text-4xl 2xl:text-[44px]"
              >
                ĐĂNG KÝ
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="relative z-10 w-full max-w-[926px] rounded-[30px] bg-black px-8 py-14 text-center shadow-2xl sm:px-20 sm:py-20">
          <img
            src="/assets/common/logo-emblem.png"
            alt="RE-ROOT"
            className="mx-auto mb-6 h-40 w-40 object-contain sm:h-56 sm:w-56"
          />

          <h1 className="text-2xl font-black uppercase text-white sm:text-4xl">
            ĐĂNG KÝ THÀNH CÔNG!
          </h1>

          <p className="mx-auto mt-6 max-w-[592px] text-justify text-lg font-normal leading-relaxed text-white/95 sm:text-2xl 2xl:text-[32px] 2xl:leading-[56px]">
            Đăng ký thành công. Chúng tôi sẽ thông báo cập nhật về game sớm nhất thông
            qua email bạn đã cung cấp!
          </p>

          <div className="mt-12">
            <Link
              to="/"
              className="inline-flex h-16 w-full max-w-[319px] items-center justify-center rounded-[20px] bg-[#E4542E] text-2xl font-black text-black transition hover:bg-[#ff6a42] sm:h-[84px] sm:text-3xl 2xl:text-[36px]"
            >
              VỀ TRANG CHỦ
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
