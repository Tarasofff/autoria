import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1596672582623 implements MigrationInterface {
  name = "migration1596672582623";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE `iterations_log` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` datetime NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller` CHANGE `countOfActiveAuto` `countOfActiveAuto` smallint UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller` CHANGE `countOfSoldAuto` `countOfSoldAuto` smallint UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller_history` CHANGE `countOfActiveAuto` `countOfActiveAuto` smallint UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller_history` CHANGE `countOfSoldAuto` `countOfSoldAuto` smallint UNSIGNED NOT NULL",
      undefined
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `seller_history` CHANGE `countOfSoldAuto` `countOfSoldAuto` smallint(5) UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller_history` CHANGE `countOfActiveAuto` `countOfActiveAuto` smallint(5) UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller` CHANGE `countOfSoldAuto` `countOfSoldAuto` smallint(5) UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller` CHANGE `countOfActiveAuto` `countOfActiveAuto` smallint(5) UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query("DROP TABLE `iterations_log`", undefined);
  }
}
