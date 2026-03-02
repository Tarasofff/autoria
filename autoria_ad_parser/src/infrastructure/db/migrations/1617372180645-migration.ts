import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1617372180645 implements MigrationInterface {
  name = "migration1617372180645";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE `unit_in_reprocess` (`siteId` int NOT NULL, `createdAt` datetime NOT NULL, PRIMARY KEY (`siteId`)) ENGINE=InnoDB",
      undefined
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE `unit_in_reprocess`", undefined);
  }
}
