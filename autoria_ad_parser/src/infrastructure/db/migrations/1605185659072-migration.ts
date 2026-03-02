import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1605185659072 implements MigrationInterface {
  name = "migration1605185659072";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `request` ADD `url` varchar(255) NULL",
      undefined
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `request` DROP COLUMN `url`",
      undefined
    );
  }
}
