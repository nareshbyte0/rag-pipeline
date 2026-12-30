import { createEmbeddings } from "./createEmbedding.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { buildContext } from "./buildContext.js";
import { generateResponse } from "./generateResponse.js";
import { retrieveBM25 } from "./retrieveBM25.js";
import { rrf } from "./rrf.js";

const query = "Who studied at Bryanston High School?";

const [bm25Chunks, vectorChunks] = await Promise.all([
  retrieveBM25(query),
  createEmbeddings([query]).then(([embedding]) => retrieveChunks(embedding)),
]);

const relevantChunks = rrf([vectorChunks, bm25Chunks], 3);

const context = buildContext(relevantChunks);

const response = await generateResponse(query, context);

console.log("RESPONSE:", response);