import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";


  const filePath = "./src/docs/sam.txt";
 

// async function indexDocuments(filePath) {
  const data = await loadDocument(filePath);

  const chunks = chunkDocument(data);

//   const embeddings = await createEmbeddings(chunks);

//   await storeEmbeddings(filePath, chunks, embeddings);
// }