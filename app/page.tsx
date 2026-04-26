"use client";

import { FormEvent, useState } from "react";

type Stop = {
  name: string;
  description: string;
  type: string;
};

type RouteItem = {
  title: string;
  summary: string;
  duration: string;
  distance_km: number;
  stops: Stop[];
};

export default function Home() {
  const [city, setCity] = useState("");
  const [tags, setTags] = useState("");
  const [count, setCount] = useState(3);
  const [routes, setRoutes] = useState<RouteItem[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const trimmedCity = city.trim();
    const parsedTags = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    if (!trimmedCity || parsedTags.length === 0) {
      setError("Заполните город и хотя бы один тег.");
      return;
    }

    setIsLoading(true);
    setRoutes([]);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          city: trimmedCity,
          tags: parsedTags,
          count,
        }),
      });

      const data = (await response.json()) as { results?: RouteItem[]; error?: string };

      if (!response.ok) {
        setError(data.error ?? "Не удалось сгенерировать маршруты.");
        return;
      }

      setRoutes(Array.isArray(data.results) ? data.results : []);
    } catch {
      setError("Произошла ошибка сети. Попробуйте снова.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-10 text-zinc-900">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold">Генератор прогулочных маршрутов</h1>
          <p className="text-sm text-zinc-600">
            Укажите город и интересы, а мы предложим несколько идей для прогулки.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm font-medium">Город</span>
              <input
                type="text"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder="Например, Тбилиси"
                className="rounded-xl border border-zinc-300 px-3 py-2 outline-none transition focus:border-zinc-500"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium">Теги интересов (через запятую)</span>
              <input
                type="text"
                value={tags}
                onChange={(event) => setTags(event.target.value)}
                placeholder="архитектура, кофейни, парки"
                className="rounded-xl border border-zinc-300 px-3 py-2 outline-none transition focus:border-zinc-500"
              />
            </label>

            <label className="grid gap-2 sm:max-w-48">
              <span className="text-sm font-medium">Количество маршрутов (2-5)</span>
              <input
                type="number"
                min={2}
                max={5}
                value={count}
                onChange={(event) => setCount(Number(event.target.value))}
                className="rounded-xl border border-zinc-300 px-3 py-2 outline-none transition focus:border-zinc-500"
              />
            </label>
          </div>

          {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-5 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-400"
          >
            {isLoading ? "Генерируем маршруты..." : "Сгенерировать маршруты"}
          </button>
        </form>

        <section className="grid gap-4">
          {routes.map((route, index) => (
            <article
              key={`${route.title}-${index}`}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <h2 className="text-xl font-semibold">{route.title}</h2>
              <p className="mt-2 text-zinc-700">{route.summary}</p>
              <p className="mt-2 text-sm text-zinc-600">
                Длительность: {route.duration} • Дистанция: {route.distance_km} км
              </p>

              <div className="mt-4">
                <h3 className="text-sm font-semibold text-zinc-800">Остановки:</h3>
                <ul className="mt-2 grid gap-2">
                  {route.stops?.map((stop, stopIndex) => (
                    <li key={`${stop.name}-${stopIndex}`} className="rounded-lg bg-zinc-50 p-3">
                      <p className="font-medium">
                        {stop.name} <span className="text-zinc-500">({stop.type})</span>
                      </p>
                      <p className="mt-1 text-sm text-zinc-700">{stop.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        {routes.length > 0 ? (
          <section className="rounded-2xl border border-sky-200 bg-sky-50 p-5 shadow-sm sm:p-6">
            <h2 className="text-xl font-semibold text-sky-950">Хотите ещё идеи на выходные?</h2>
            <p className="mt-2 text-sky-900">
              В платной подписке мы каждую неделю подбираем для вас интересные мероприятия на
              выходные с учётом ваших интересов и города.
            </p>
            <a
              href="/waitlist"
              className="mt-4 inline-flex rounded-xl bg-sky-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-600"
            >
              Записаться в waitlist
            </a>
          </section>
        ) : null}
      </div>
    </main>
  );
}
