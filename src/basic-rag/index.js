import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbedding.js";
import { storeEmbeddings } from "./storeEmbeddings.js";
const filePath = "./src/docs/sam.txt";
 

 
  const data = await loadDocument(filePath);

  const chunks =await chunkDocument(data);

  const embeddings = await createEmbeddings(chunks);
      // console.log(embeddings);
  await storeEmbeddings(filePath, chunks, embeddings);
 