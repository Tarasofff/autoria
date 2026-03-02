import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1596669929272 implements MigrationInterface {
  name = "migration1596669929272";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `seller` CHANGE `countOfActiveAuto` `countOfActiveAuto` smallint UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller` CHANGE `countOfSoldAuto` `countOfSoldAuto` smallint UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car` CHANGE `updateDate` `updateDate` datetime NULL",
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
      "ALTER TABLE `car` CHANGE `updateDate` `updateDate` datetime NOT NULL",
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
  }
}
