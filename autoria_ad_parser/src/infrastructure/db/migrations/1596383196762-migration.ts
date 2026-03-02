import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1596383196762 implements MigrationInterface {
  name = "migration1596383196762";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE `car_photo` (`id` int NOT NULL AUTO_INCREMENT, `url` varchar(255) NULL, `siteId` int NOT NULL, `carId` int NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB",
      undefined
    );
    await queryRunner.query(
      "CREATE TABLE `seller` (`id` int NOT NULL AUTO_INCREMENT, `siteId` int NOT NULL, `siteName` varchar(255) NULL, `city` varchar(100) NULL, `countOfActiveAuto` smallint UNSIGNED NOT NULL, `countOfSoldAuto` smallint UNSIGNED NOT NULL, `email` varchar(255) NULL, `phone` varchar(40) NULL, `registeredDate` datetime NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB",
      undefined
    );
    await queryRunner.query(
      "CREATE TABLE `car` (`created_at` datetime NOT NULL, `updated_at` datetime NOT NULL, `id` int NOT NULL AUTO_INCREMENT, `siteId` int NOT NULL, `statusId` int NOT NULL, `vin` varchar(40) NULL, `userSiteId` varchar(255) NOT NULL, `EUR` float NULL, `UAH` float NULL, `USD` float NULL, `addDate` datetime NOT NULL, `updateDate` datetime NOT NULL, `expireDate` datetime NULL, `soldDate` datetime NULL, `description` varchar(2048) NULL, `additionalDescription` varchar(4096) NULL, `carType` varchar(100) NULL, `driveName` varchar(40) NULL, `fuelName` varchar(40) NULL, `gearboxName` varchar(100) NULL, `importedFrom` varchar(40) NULL, `isActive` tinyint NOT NULL DEFAULT 1, `isSold` tinyint NOT NULL DEFAULT 0, `linkToView` varchar(255) NULL, `markName` varchar(100) NULL, `modelName` varchar(100) NULL, `race` varchar(100) NULL, `raceInt` int NULL, `title` varchar(100) NULL, `year` int NULL, `sellerId` int NULL, INDEX `IDX_e917bf949f80860e817b74006e` (`vin`), PRIMARY KEY (`id`)) ENGINE=InnoDB",
      undefined
    );
    await queryRunner.query(
      "CREATE TABLE `car_history` (`id` int NOT NULL AUTO_INCREMENT, `isActive` tinyint NOT NULL, `EUR` float NULL, `UAH` float NULL, `USD` float NULL, `createdAt` datetime NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB",
      undefined
    );
    await queryRunner.query(
      "CREATE TABLE `unit_in_process` (`siteId` int NOT NULL, PRIMARY KEY (`siteId`)) ENGINE=InnoDB",
      undefined
    );
    await queryRunner.query(
      "CREATE TABLE `requester` (`id` int NOT NULL AUTO_INCREMENT, `isActive` tinyint NOT NULL, `requestsPerMinute` int NOT NULL, `currentNumberOfSent` int NOT NULL, `sentAt` datetime NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB",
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
      "ALTER TABLE `car_photo` ADD CONSTRAINT `FK_5fae673231f891d9a0c010bdc7e` FOREIGN KEY (`carId`) REFERENCES `car`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car` ADD CONSTRAINT `FK_347a242bcae56710f8c8b19e7eb` FOREIGN KEY (`sellerId`) REFERENCES `seller`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION",
      undefined
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `car` DROP FOREIGN KEY `FK_347a242bcae56710f8c8b19e7eb`",
      undefined
    );
    await queryRunner.query(
      "ALTER TABLE `car_photo` DROP FOREIGN KEY `FK_5fae673231f891d9a0c010bdc7e`",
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
    await queryRunner.query("DROP TABLE `requester`", undefined);
    await queryRunner.query("DROP TABLE `unit_in_process`", undefined);
    await queryRunner.query("DROP TABLE `car_history`", undefined);
    await queryRunner.query(
      "DROP INDEX `IDX_e917bf949f80860e817b74006e` ON `car`",
      undefined
    );
    await queryRunner.query("DROP TABLE `car`", undefined);
    await queryRunner.query("DROP TABLE `seller`", undefined);
    await queryRunner.query("DROP TABLE `car_photo`", undefined);
  }
}
