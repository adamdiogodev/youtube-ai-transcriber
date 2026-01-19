import StatusPanel from "../components/StatusPanel";
import { createJob } from "../lib/api";

export default function HomePage() {
  async function handleSubmit(formData: FormData) {
    "use server";
    const url = String(formData.get("youtubeUrl") || "");
    if (!url) {
      return { error: "Informe uma URL valida." };
    }
    await createJob(url);
    return { ok: true };
  }

  return (
    <main className="page">
      <h1>YouTube AI Transcriber & Insight Generator</h1>
      <p className="subtitle">
        Cole a URL do YouTube para transcrever e gerar insights automaticamente.
      </p>

      <form action={handleSubmit} className="card">
        <label htmlFor="youtubeUrl">URL do YouTube</label>
        <input
          id="youtubeUrl"
          name="youtubeUrl"
          type="url"
          placeholder="https://www.youtube.com/watch?v=..."
          required
        />
        <button type="submit">Iniciar processamento</button>
      </form>

      <StatusPanel />
    </main>
  );
}
