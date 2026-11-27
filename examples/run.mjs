// npm i apify-client ; APIFY_TOKEN=... node run.mjs
import fs from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = JSON.parse(fs.readFileSync(new URL("./input.json", import.meta.url), "utf8"));
const run = await client.actor("sumitr_mardy/airbnb-listing-details").call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(JSON.stringify(item));
