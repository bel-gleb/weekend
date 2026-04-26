import OpenAI from "openai";

type RouteStop = {
  name: string;
  description: string;
  type: string;
};

type GeneratedRoute = {
  title: string;
  summary: string;
  duration: string;
  distance_km: number;
  stops: RouteStop[];
};

type RequestPayload = {
  city?: unknown;
  tags?: unknown;
  count?: unknown;
};

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const systemPrompt =
  'Ты — эксперт по городским прогулкам и автор маршрутов. Твоя задача — предложить несколько разнообразных пеших маршрутов по указанному городу на основе пользовательских тегов. Каждый маршрут должен быть реалистичным, логичным по последовательности точек и подходить под интересы пользователя. Для каждого маршрута укажи: title — короткое название маршрута; summary — 1-2 предложения, чем он интересен; duration — примерная длительность (например, 2-3 часа); distance_km — примерная длина маршрута в км (number); stops — массив остановок, где каждая остановка содержит: name — название места; description — что там посмотреть/сделать (1-2 предложения); type — тип места (например: парк, музей, кафе, смотровая). Верни от 2 до 5 маршрутов (ориентируйся на count, если он передан). Отвечай в формате JSON: массив объектов с полями title, summary, duration, distance_km, stops. Отвечай только JSON без markdown.';

function normalizeCount(value: unknown): number {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return 3;
  }

  const rounded = Math.round(value);
  return Math.max(2, Math.min(5, rounded));
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestPayload;
    const city = typeof body.city === "string" ? body.city.trim() : "";
    const tags = Array.isArray(body.tags)
      ? body.tags.filter((tag): tag is string => typeof tag === "string" && tag.trim().length > 0)
      : [];
    const count = normalizeCount(body.count);

    if (!city || tags.length === 0) {
      return Response.json(
        { results: [], error: "Invalid input. `city` and `tags` are required." },
        { status: 400 }
      );
    }

    const userPrompt = `Город: ${city}\nТеги интересов: ${tags.join(", ")}\nКоличество маршрутов: ${count}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.8,
    });

    const content = completion.choices[0]?.message?.content ?? "[]";

    let results: GeneratedRoute[] = [];
    try {
      results = JSON.parse(content) as GeneratedRoute[];
    } catch {
      results = [];
    }

    return Response.json({ results });
  } catch (error) {
    console.error("Failed to generate routes:", error);
    return Response.json({ results: [] }, { status: 500 });
  }
}
