const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";

export async function createJob(youtubeUrl: string) {
  const response = await fetch(`${API_BASE_URL}/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ youtubeUrl }),
  });

  if (!response.ok) {
    throw new Error("Falha ao iniciar processamento.");
  }

  return response.json();
}
