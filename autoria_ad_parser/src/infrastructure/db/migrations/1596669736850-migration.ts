import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1596669736850 implements MigrationInterface {
  name = "migration1596669736850";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD `carId` int NULL",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller_history` ADD `sellerId` int NULL",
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
    await queryRunner.query(
      "ALTER TABLE `car_history` ADD CONSTRAINT `FK_5d2831d76a5bea63db4bcb6c093` FOREIGN KEY (`carId`) REFERENCES `car`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `seller_history` ADD CONSTRAINT `FK_8158fab2e19cfaa94bf1c833cbb` FOREIGN KEY (`sellerId`) REFERENCES `seller`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION",
      undefined
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `seller_history` DROP FOREIGN KEY `FK_8158fab2e19cfaa94bf1c833cbb`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP FOREIGN KEY `FK_5d2831d76a5bea63db4bcb6c093`",
      undefined
    );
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
    await queryRunner.query(
      "ALTER TABLE `seller_history` DROP COLUMN `sellerId`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_history` DROP COLUMN `carId`",
      undefined
    );
  }
}
