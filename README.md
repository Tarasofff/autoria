# AUTORIA crawler

## Install:

`cd docker && docker-compose up -d --build`

generate migration: `docker exec autoria_ad_parser npm run migration:generate`

migrate prod: `docker exec autoria_ad_parser npm run migrate`


## Start Queue prepare-site-unit
`{"step": 1, "type": "process-many"}`

## Next step Queue prepare-db-unit
`{"step": 1, "type": "process-many"}`

## Restart processing
`http://136.243.142.25:9091/queue/process-unit/restart`