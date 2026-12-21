import { useState } from 'react';
import { FeatureCard } from '@/components/FeatureCard';

const FEATURES = [
  {
    title: 'React + TypeScript',
    description: 'Strict type-checking với tsconfig tách riêng cho app và build config.',
    badge: 'Strict TS',
  },
  {
    title: 'Vite HMR',
    description: 'Khởi động dev server tức thì, hỗ trợ path alias @/* sẵn sàng.',
    badge: 'Fast Build',
  },
  {
    title: 'Tailwind CSS',
    description: 'Tích hợp trực tiếp qua @tailwindcss/vite, cấu hình tối giản.',
    badge: 'Utility CSS',
  },
];

export default function App() {
  const [count, setCount] = useState<number>(0);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto flex max-w-4xl flex-col gap-12">
        <header className="space-y-4">
          <span className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
            React • Vite • TypeScript • Tailwind CSS
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            re-root Frontend
          </h1>
          <p className="max-w-2xl text-base text-slate-400 sm:text-lg">
            Project đã sẵn sàng phát triển. Chỉnh sửa{' '}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 text-sm text-sky-300">
              src/App.tsx
            </code>{' '}
            để bắt đầu xây dựng giao diện của bạn.
          </p>
        </header>

        <section className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <button
            type="button"
            onClick={() => setCount((prev) => prev + 1)}
            className="cursor-pointer rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 active:scale-[0.98]"
          >
            Đã bấm: {count}
          </button>
          <button
            type="button"
            onClick={() => setCount(0)}
            className="cursor-pointer rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:text-white"
          >
            Đặt lại
          </button>
          <span className="text-sm text-slate-400">
            Demo React state với TypeScript
          </span>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </section>
      </div>
    </main>
  );
}
