# YouTube AI Transcriber & Insight Generator

## Visao geral
Aplicacao web que recebe um link do YouTube, extrai audio, transcreve com o AWS Transcribe e gera insights com LLM (Amazon Bedrock ou OpenAI). O objetivo e escalavel, com processamento assincrono, custo controlado e historico persistido.

## Arquitetura (texto)
**Frontend (Next.js + TypeScript)**
- Formulario para URL do YouTube
- Tela de status (polling por jobId)
- Exibicao de transcricao, resumo e insights

**Backend (AWS)**
- **API Gateway** exposto para criar job e consultar status
- **AWS Lambda** para validacao, download do audio, orquestracao e processamento
- **Step Functions** para encadear etapas, com retries e timeouts
- **S3** para armazenar audio e resultados JSON
- **AWS Transcribe** para Speech to Text
- **DynamoDB** para metadados e historico
- **CloudWatch** para logs e rastreabilidade
- **Amazon Bedrock** (ou OpenAI) para LLM

**Decisoes tecnicas**
- Processamento assincrono evita timeouts no frontend e permite escala horizontal por job.
- Step Functions garante visibilidade, retries e controle de custos por etapa.
- S3 guarda arquivos pesados e resultados, DynamoDB guarda indices e status.
- LLM separado do fluxo de transcricao para controlar custo e permitir reprocessamento.

## Endpoints do backend
- `POST /jobs` cria um job e retorna `jobId`
- `GET /jobs/{jobId}` retorna status e chaves de resultados
- `GET /jobs/{jobId}/result` retorna o JSON final de insights (via presigned URL ou proxy)

## DynamoDB (metadados)
Cada item representa um job. Campos principais:
- `jobId`, `youtubeUrl`, `status`, `createdAt`, `updatedAt`
- `audioS3Key`, `transcriptS3Key`, `resultsS3Key`
- `errorMessage` (quando houver falha)

## Fluxo detalhado da Step Function
1. **Validacao da URL**: verifica dominio e formato do link.
2. **Download do audio**: Lambda baixa o audio (por exemplo via `ytdl-core`) e salva no S3.
3. **Transcricao**: inicia job no AWS Transcribe e aguarda conclusao.
4. **Processamento com LLM**: gera resumo, topicos, highlights e Q&A.
5. **Finalizacao**: grava resultados no S3 e atualiza DynamoDB.

Arquivo de referencia: `backend/step-functions/youtube-transcriber.asl.json`.

## Boas praticas AWS aplicadas
- IAM com menor privilegio por Lambda
- Buckets com versionamento e lifecycle (expirar audio apos N dias)
- CloudWatch Logs e metricas por etapa
- Timeouts e retries configurados no Step Functions

## Escalabilidade e custo
- Jobs independentes e paralelizaveis
- S3 evita custo de armazenamento em banco
- Transcribe e Bedrock usados sob demanda
- Reprocessamento de LLM sem nova transcricao

## Estrutura de pastas
```
frontend/
  app/
    page.tsx
  components/
    StatusPanel.tsx
  lib/
    api.ts
  styles/
    globals.css
backend/
  lambdas/
    submitJob.ts
    validateUrl.ts
    downloadAudio.ts
    startTranscription.ts
    checkTranscription.ts
    generateInsights.ts
    finalize.ts
  prompts/
    summary.md
    topics.md
    highlights.md
    qa.md
  step-functions/
    youtube-transcriber.asl.json
  infra/
    dynamodb-schema.json
    s3-layout.md
  shared/
    types.ts
```

## Exemplos de codigo (Node.js Lambda)
Veja `backend/lambdas/*.ts` para exemplos completos. Exemplo rapido:

```ts
export const handler = async (event) => {
  // valida e cria job no DynamoDB
};
```

## Dependencias sugeridas
- `@aws-sdk/*` (SDK v3)
- `ytdl-core` para download de audio
- `zod` para validacao de payloads

## Prompts do LLM
Arquivos em `backend/prompts/` com instrucoes por tipo:
- `summary.md`
- `topics.md`
- `highlights.md`
- `qa.md`

## Melhorias futuras
- Busca semantica e recomendacao de trechos
- Autenticacao (Cognito) e multi-tenant
- Monetizacao por creditos/assinatura
- Cache de transcricoes e reuso de insights
- Timeline interativa no frontend com timestamps
"# youtube-ai-transcriber" 
