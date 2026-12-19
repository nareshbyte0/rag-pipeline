import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";
import { quoteItems } from "./quotes_items.js";

const client = new QdrantClient({
    url: process.env.Qdrant_HOST,
    apiKey: process.env.Qdrant_API_KEY,
});

const COLLECTION = "quotes";
const MODEL = "sentence-transformers/all-MiniLM-L6-v2";

// 1. Create the collection if it doesn't exist (MiniLM-L6-v2 = 384 dimensions)
const { collections } = await client.getCollections();
if (!collections.some((c) => c.name === COLLECTION)) {
    await client.createCollection(COLLECTION, {
        vectors: { size: 384, distance: "Cosine" },
    });
    console.log(`Collection "${COLLECTION}" created`);
} else {
    console.log(`Collection "${COLLECTION}" already exists, upserting into it`);
}

// 2. Optional payload indexes so filters on category/rating are fast
await client.createPayloadIndex(COLLECTION, {
    field_name: "category",
    field_schema: "keyword",
});
await client.createPayloadIndex(COLLECTION, {
    field_name: "rating",
    field_schema: "float",
});

// 3. Build points
const points = quoteItems.map((quoteItem, idx) => ({
    id: idx,
    vector: {
        text: `${quoteItem[0]} ${quoteItem[1]}`,
        model: MODEL,
    },
    payload: {
        quote: quoteItem[0],
        description: quoteItem[1], // author, source type, year, tags
        rating: parseFloat(quoteItem[2]),
        category: quoteItem[3],
    },
}));

// 4. Upload in batches
const BATCH = 50;
for (let i = 0; i < points.length; i += BATCH) {
    await client.upsert(COLLECTION, { points: points.slice(i, i + BATCH) });
    console.log(`Uploaded ${Math.min(i + BATCH, points.length)} / ${points.length}`);
}

console.log("Indexing complete");