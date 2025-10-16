#!/usr/bin/env bash
set -e
ES=${ES:-http://localhost:9200}
curl -s -X PUT "$ES/units" -H 'Content-Type: application/json' --data-binary @scripts/elastic/mappings/units.mapping.json
curl -s -X PUT "$ES/projects" -H 'Content-Type: application/json' --data-binary @scripts/elastic/mappings/projects.mapping.json
echo "Elasticsearch indexes created."
