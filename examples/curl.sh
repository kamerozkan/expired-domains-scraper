#!/usr/bin/env bash
# Run expired-domains-scraper synchronously and get the dataset items back. Needs APIFY_TOKEN.
curl -s -X POST "https://api.apify.com/v2/acts/kamerozkan~expired-domains-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"lists": ["godaddy-expired-domains"], "maxItems": 25, "maxPagesPerList": 2}'
