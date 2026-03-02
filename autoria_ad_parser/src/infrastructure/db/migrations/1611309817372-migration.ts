import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1611309817372 implements MigrationInterface {
  name = "migration1611309817372";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `car` ADD `hiddenVin` varchar(40) NULL",
      undefined
    );
    await queryRunner.query(
      "CREATE INDEX `IDX_b29742f7eb3cda903f696d0251` ON `car` (`hiddenVin`)",
      undefined
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "DROP INDEX `IDX_b29742f7eb3cda903f696d0251` ON `car`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car` DROP COLUMN `hiddenVin`",
      undefined
    );
  }
}
