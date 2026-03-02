import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1611681390541 implements MigrationInterface {
  name = "migration1611681390541";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `car` ADD `vinCheckStatus` varchar(40) NULL",
      undefined
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `car` DROP COLUMN `vinCheckStatus`",
      undefined
    );
  }
}
