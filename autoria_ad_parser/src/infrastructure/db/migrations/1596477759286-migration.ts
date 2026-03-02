import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1596477759286 implements MigrationInterface {
  name = "migration1596477759286";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `seller` CHANGE `countOfActiveAuto` `countOfActiveAuto` smallint UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller` CHANGE `countOfSoldAuto` `countOfSoldAuto` smallint UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query("ALTER TABLE `car` DROP COLUMN `EUR`", undefined);
    await queryRunner.query("ALTER TABLE `car` ADD `EUR` int NULL", undefined);
    await queryRunner.query("ALTER TABLE `car` DROP COLUMN `UAH`", undefined);
    await queryRunner.query("ALTER TABLE `car` ADD `UAH` int NULL", undefined);
    await queryRunner.query("ALTER TABLE `car` DROP COLUMN `USD`", undefined);
    await queryRunner.query("ALTER TABLE `car` ADD `USD` int NULL", undefined);
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `EUR`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `EUR` int NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `UAH`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `UAH` int NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `USD`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `USD` int NULL",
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
      "ALTER TABLE `car_history` DROP COLUMN `USD`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `USD` float NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `UAH`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `UAH` float NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `EUR`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `EUR` float NULL",
      undefined
    );
    await queryRunner.query("ALTER TABLE `car` DROP COLUMN `USD`", undefined);
    await queryRunner.query(
      "ALTER TABLE `car` ADD `USD` float NULL",
      undefined
    );
    await queryRunner.query("ALTER TABLE `car` DROP COLUMN `UAH`", undefined);
    await queryRunner.query(
      "ALTER TABLE `car` ADD `UAH` float NULL",
      undefined
    );
    await queryRunner.query("ALTER TABLE `car` DROP COLUMN `EUR`", undefined);
    await queryRunner.query(
      "ALTER TABLE `car` ADD `EUR` float NULL",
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
