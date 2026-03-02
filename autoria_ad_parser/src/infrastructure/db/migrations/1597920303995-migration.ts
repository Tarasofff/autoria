import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1597920303995 implements MigrationInterface {
  name = "migration1597920303995";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `car` CHANGE `carType` `plateNumber` varchar(100) NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `EUR`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `UAH`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `requester` DROP COLUMN `currentNumberOfSent`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller` ADD `type` varchar(20) NULL",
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
      "ALTER TABLE `car` DROP COLUMN `plateNumber`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car` ADD `plateNumber` varchar(10) NULL",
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
      "ALTER TABLE `car` DROP COLUMN `plateNumber`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car` ADD `plateNumber` varchar(100) NULL",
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
    await queryRunner.query(
      "ALTER TABLE `seller` DROP COLUMN `type`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `requester` ADD `currentNumberOfSent` int NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `UAH` int NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `EUR` int NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car` CHANGE `plateNumber` `carType` varchar(100) NULL",
      undefined
    );
  }
}
