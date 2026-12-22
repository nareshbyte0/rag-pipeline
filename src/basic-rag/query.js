import { createEmbeddings } from "./createEmbedding.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { buildContext } from "./buildContext.js";
import { generateResponse } from "./generateResponse.js";
const query = "when was sam altman born?";

const [embedding] = await createEmbeddings([query]);

const relevantChunks = await retrieveChunks(embedding);


const context = buildContext(relevantChunks);

const response = await generateResponse(query, context);

console.log("response:", response);