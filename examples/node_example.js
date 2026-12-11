// Run expired-domains-scraper on Apify and print the results. npm install apify-client
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = {
  "lists": [
    "godaddy-expired-domains"
  ],
  "maxItems": 25,
  "maxPagesPerList": 2
};
const run = await client.actor('kamerozkan/expired-domains-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
