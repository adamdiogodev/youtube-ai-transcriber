const MOCK_DATA = {
  status: "Aguardando inicio",
  transcript: "",
  summary: "",
  topics: [] as string[],
  highlights: [] as string[],
  questions: [] as string[],
};

export default function StatusPanel() {
  return (
    <section className="card">
      <h2>Status do processamento</h2>
      <p className="status">{MOCK_DATA.status}</p>

      <h3>Transcricao</h3>
      <pre className="box">{MOCK_DATA.transcript || "Nenhum dado ainda."}</pre>

      <h3>Resumo e Insights</h3>
      <div className="box">
        <p>{MOCK_DATA.summary || "Nenhum dado ainda."}</p>
        <p>
          <strong>Topicos:</strong>{" "}
          {MOCK_DATA.topics.length ? MOCK_DATA.topics.join(", ") : "—"}
        </p>
        <p>
          <strong>Highlights:</strong>{" "}
          {MOCK_DATA.highlights.length ? MOCK_DATA.highlights.join("; ") : "—"}
        </p>
        <p>
          <strong>Perguntas:</strong>{" "}
          {MOCK_DATA.questions.length ? MOCK_DATA.questions.join("; ") : "—"}
        </p>
      </div>
    </section>
  );
}
