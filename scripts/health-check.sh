#!/bin/sh
# Check the /health endpoint of each demo service.
set -e
for url in http://localhost:3000/health http://localhost:3001/health http://localhost:3002/health; do
  echo "Checking $url"
  curl -fsS "$url"
  echo
done
echo "All health checks passed."
