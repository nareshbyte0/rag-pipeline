import { fileURLToPath } from "node:url";

export const EMBEDDING_MODEL_NAME = "text-embedding-3-small";
export const VECTOR_DIMENSION = 1536;
export const DOCUMENT_PATHS = ["andrej", "dario", "elon", "sam", "virat"].map(
  (name) => fileURLToPath(new URL(`../docs/${name}.txt`, import.meta.url)),
);
