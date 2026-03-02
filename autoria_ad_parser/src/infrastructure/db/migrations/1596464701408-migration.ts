import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1596464701408 implements MigrationInterface {
  name = "migration1596464701408";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `countOfActiveAuto`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `countOfSoldAuto`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `isActive`",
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
      "ALTER TABLE `car_history` DROP COLUMN `USD`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `isActive` tinyint NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `EUR` float NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `UAH` float NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `USD` float NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `countOfActiveAuto` smallint UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `countOfSoldAuto` smallint UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller` ADD UNIQUE INDEX `IDX_55f4b789e460f05940f8ed02e5` (`siteId`)",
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
      "ALTER TABLE `car` ADD UNIQUE INDEX `IDX_eef8f1224d66ebab14385b0b94` (`siteId`)",
      undefined
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `car` DROP INDEX `IDX_eef8f1224d66ebab14385b0b94`",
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
      "ALTER TABLE `seller` DROP INDEX `IDX_55f4b789e460f05940f8ed02e5`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `countOfSoldAuto`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `countOfActiveAuto`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `USD`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `UAH`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `EUR`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `isActive`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `USD` float NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `UAH` float NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `EUR` float NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `isActive` tinyint NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `countOfSoldAuto` smallint(5) UNSIGNED NOT NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `countOfActiveAuto` smallint(5) UNSIGNED NOT NULL",
      undefined
    );
  }
}
