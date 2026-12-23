import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { storeEmbeddings } from "./storeEmbeddings.js";
import { DOCUMENT_PATHS } from "./config.js";

for (const filePath of DOCUMENT_PATHS) {
  await indexDocuments(filePath);
}

async function indexDocuments(filePath) {
  const data = await loadDocument(filePath);

  const chunks = chunkDocument(data);

  const embeddings = await createEmbeddings(chunks);

  await storeEmbeddings(filePath, chunks, embeddings);
}