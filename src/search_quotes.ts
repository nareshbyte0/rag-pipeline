import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const client = new QdrantClient({
    url: process.env.Qdrant_HOST,
    apiKey: process.env.Qdrant_API_KEY,
});

// Usage: npm run search -- "never give up" [Category] [minRating]
const queryText = process.argv[2] ?? "never give up and keep trying";
const category = process.argv[3];
const minRating = process.argv[4] ? parseFloat(process.argv[4]) : undefined;

const must: any[] = [];
if (category) must.push({ key: "category", match: { value: category } });
if (minRating !== undefined) must.push({ key: "rating", range: { gte: minRating } });

const results = await client.query("quotes", {
    query: {
        text: queryText,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    filter: must.length ? { must } : undefined,
    with_payload: true,
    limit: 5,
});

console.log(`Query: "${queryText}"${category ? ` | category: ${category}` : ""}${minRating ? ` | rating >= ${minRating}` : ""}\n`);

for (const result of results.points) {
    console.log(`Quote: ${result.payload?.quote || "N/A"}`);
    console.log(`Score: ${result.score}`);
    console.log(`Description: ${result.payload?.description || "N/A"}`);
    console.log(`Category: ${result.payload?.category || "N/A"}`);
    console.log(`Rating: ${result.payload?.rating ?? "N/A"}`);
    console.log("---");
}