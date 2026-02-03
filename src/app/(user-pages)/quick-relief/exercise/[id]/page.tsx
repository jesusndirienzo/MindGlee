export default async function ExercisePage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  return (
    <div className="flex items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold text-slate-800">exercise: {id}</h1>
    </div>
  );
}
