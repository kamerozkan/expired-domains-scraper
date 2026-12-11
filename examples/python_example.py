"""Run expired-domains-scraper on Apify and print the results. pip install apify-client"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = {'lists': ['godaddy-expired-domains'], 'maxItems': 25, 'maxPagesPerList': 2}
run = client.actor("kamerozkan/expired-domains-scraper").call(run_input=run_input)
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
