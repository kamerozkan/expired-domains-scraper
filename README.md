# ExpiredDomains Scraper - Deleted Domains and Auctions

Scrape expired, deleted, pending-delete, and auction domains from ExpiredDomains.net across 20+ marketplaces (GoDaddy, Sedo, Dynadot, Namecheap, Gname). Extract backlinks, domain pop, Archive.org age, TLD status, valuation, price, and bids.

**[Run it on Apify Store](https://apify.com/kamerozkan/expired-domains-scraper)**: no servers, no proxies to manage, results as JSON, CSV or Excel, or straight into your app through the API.

## Why use it

- Runs in the cloud on [Apify](https://apify.com/kamerozkan/expired-domains-scraper); start it from the browser, the API, a schedule, or tools like Make, n8n and Zapier.
- Pay only for results. The current price and plan discounts are always on the [Store page](https://apify.com/kamerozkan/expired-domains-scraper).
- Cap the cost of any run with the maximum cost per run setting.

## Quick start

1. Open the [Actor page](https://apify.com/kamerozkan/expired-domains-scraper) and click **Try for free**.
2. Paste an input like the one below and click **Start**.
3. Download the dataset or read it over the API.

```json
{
  "lists": [
    "godaddy-expired-domains"
  ],
  "maxItems": 25,
  "maxPagesPerList": 2
}
```

## Use it from code

Python ([examples/python_example.py](examples/python_example.py)), Node.js ([examples/node_example.js](examples/node_example.js)) and cURL ([examples/curl.sh](examples/curl.sh)) examples are in the `examples` folder. All of them need an [Apify API token](https://console.apify.com/settings/integrations).

## Use in n8n & Make

- **n8n:** Import [integrations/n8n-workflow.json](integrations/n8n-workflow.json) directly into your n8n workspace, set your `APIFY_TOKEN` environment variable (or Bearer token header), and click **Execute Workflow**.
- **Make / Zapier:** Call the Apify **Run an Actor** module with Actor ID `kamerozkan/expired-domains-scraper` and the JSON input above, or POST to `https://api.apify.com/v2/acts/kamerozkan~expired-domains-scraper/run-sync-get-dataset-items`.

## Use with AI Agents (Apify MCP)

This Actor works with Claude Desktop, Cursor, Windsurf and any MCP-compatible AI agent through the official [Apify MCP Server](https://mcp.apify.com). Copy [integrations/mcp-config.json](integrations/mcp-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` with your token.

## Sample output

Real rows from a recent run, with any contact details masked. Full sample: [sample-output.json](sample-output.json).

```json
[
  {
    "domain": "hqsy2011.com",
    "sld": "hqsy2011",
    "tld": "com",
    "length": 8,
    "hasNumbers": true,
    "hasHyphens": false,
    "listSlug": "deleted-domains",
    "backlinks": 9000000,
    "domainPop": 4,
    "archiveBirthYear": 2013,
    "archiveFirstSeen": "2013-06-30",
    "archiveCrawls": 42,
    "dmoz": false,
    "statusCom": "registered",
    "statusNet": "available",
    "statusOrg": "available",
    "statusDe": "available",
    "registeredTlds": 1,
    "relatedDomains": 0,
    "status": "registered",
    "dropped": "Yesterday 13:07",
    "traffic": null,
    "valuationUsd": null,
    "priceUsd": null,
    "priceRaw": null,
    "bids": null,
    "endTimeRelative": null,
    "endTimeUtc": null,
    "sourceUrl": "https://www.expireddomains.net/deleted-domains/?o=bl&r=d",
    "scrapedAt": "2026-12-11T13:14:19.926333+00:00"
  }
]
```

## Support

Found a problem or need a field? Open an issue on the [Actor's Issues tab](https://apify.com/kamerozkan/expired-domains-scraper/issues) and include your run link.

---
This repository holds usage examples and sample data. The Actor itself runs on Apify.
