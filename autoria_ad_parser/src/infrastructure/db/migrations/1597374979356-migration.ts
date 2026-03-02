import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1597374979356 implements MigrationInterface {
  name = "migration1597374979356";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE `request` (`id` int NOT NULL AUTO_INCREMENT, `sentAt` datetime NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB",
      undefined
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE `request`", undefined);
  }
}
