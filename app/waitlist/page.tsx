import Link from "next/link";

export default function WaitlistPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-10 text-zinc-900">
      <section className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-bold tracking-tight">Подписка на лучшие мероприятия выходных</h1>
        <p className="mt-3 text-zinc-700">
          Получайте персональную подборку интересных событий по вашему городу и интересам каждую
          неделю.
        </p>

        <ul className="mt-6 list-disc space-y-2 pl-5 text-zinc-800">
          <li>Персональные подборки мероприятий на выходные по вашим тегам интересов</li>
          <li>Умная фильтрация: только актуальные и действительно стоящие события</li>
          <li>Готовые планы выходного дня с удобной структурой и короткими рекомендациями</li>
        </ul>

        <a
          href="https://t.me/belgleb"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
        >
          Написать в Telegram
        </a>

        <p className="mt-3 text-sm text-zinc-600">
          Напишите кодовое слово <span className="font-semibold text-zinc-900">WEEKEND</span> —
          дадим ранний доступ
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex text-sm font-medium text-zinc-700 underline underline-offset-4 transition hover:text-zinc-900"
        >
          Вернуться на главную
        </Link>
      </section>
    </main>
  );
}
