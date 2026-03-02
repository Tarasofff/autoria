import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1625492495994 implements MigrationInterface {
  name = "migration1625492495994";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `seller` ADD `region` varchar(255) NULL"
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("ALTER TABLE `seller` DROP COLUMN `region`");
  }
}
