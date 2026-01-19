import "../styles/globals.css";

export const metadata = {
  title: "YouTube AI Transcriber",
  description: "Transcreve videos e gera insights com IA",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
