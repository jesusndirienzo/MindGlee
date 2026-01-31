const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

const FALLBACK_EXERCISE = {
  title: "Conscious Breathing",
  isFallback: true,
  description: "Take a moment to breathe deeply.",
};

export async function GET() {
  const query = encodeURIComponent(
    `*[_type == "exercise" && (isActive == true || !defined(isActive))] | order(_createdAt desc)`,
  );
  const URL = `https://${projectId}.api.sanity.io/v2021-06-07/data/query/${dataset}?query=${query}`;
  try {
    const response = await fetch(URL, {
      next: { revalidate: 3600 },
    });

    const data = await response.json();

    const exercise =
      data.result && data.result.length > 0 ? data.result : [FALLBACK_EXERCISE];

    return Response.json({
      success: true,
      exercise: exercise,
      source: data.result ? "sanity" : "fallback",
    });
  } catch {
    return Response.json({
      success: true,
      exercise: FALLBACK_EXERCISE,
      source: "fallback (error)",
    });
  }
}
