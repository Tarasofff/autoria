export enum RabbitMQConfig {
  "MAIN_EXCHANGE" = "main-exchange-1",
  "PROCESS_UNIT_QUEUE" = "process-unit",
  "REPROCESS_UNIT_QUEUE" = "reprocess-unit",
  "PROCESS_UNIT_ROUTE" = "process-unit",
  "REPROCESS_UNIT_ROUTE" = "reprocess-unit",
  "PREPARE_SITE_UNIT_QUEUE" = "prepare-site-unit",
  "PREPARE_SITE_UNIT_ROUTE" = "prepare-site-unit",
  "PREPARE_DATABASE_UNIT_QUEUE" = "prepare-db-unit",
  "PREPARE_DATABASE_UNIT_ROUTE" = "prepare-db-unit"
}

export enum MessageType {
  "PROCESS_MANY_TYPE" = "process-many",
  "PROCESS_ONE_TYPE" = "process-one"
}
