import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1626184079046 implements MigrationInterface {
  name = "migration1626184079046";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("ALTER TABLE `car` ADD `isCopart` tinyint NULL");
    await queryRunner.query("ALTER TABLE `car` ADD `isIaai` tinyint NULL");
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("ALTER TABLE `car` DROP COLUMN `isIaai`");
    await queryRunner.query("ALTER TABLE `car` DROP COLUMN `isCopart`");
  }
}
