import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1624397283372 implements MigrationInterface {
  name = "migration1624397283372";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE `car_category` (`created_at` datetime NOT NULL, `updated_at` datetime NOT NULL, `id` int NOT NULL AUTO_INCREMENT, `apiId` int NOT NULL, `title` varchar(255) NOT NULL, UNIQUE INDEX `IDX_7c321d94e06fa96d9e1012b771` (`apiId`), PRIMARY KEY (`id`)) ENGINE=InnoDB"
    );
    await queryRunner.query("ALTER TABLE `car` ADD `carCategoryId` int NULL");
    await queryRunner.query(
      "ALTER TABLE `car` ADD CONSTRAINT `FK_f3fc8b5fffdc591b7d680895a66` FOREIGN KEY (`carCategoryId`) REFERENCES `car_category`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION"
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `car` DROP FOREIGN KEY `FK_f3fc8b5fffdc591b7d680895a66`"
    );
    await queryRunner.query("ALTER TABLE `car` DROP COLUMN `carCategoryId`");
    await queryRunner.query(
      "DROP INDEX `IDX_7c321d94e06fa96d9e1012b771` ON `car_category`"
    );
    await queryRunner.query("DROP TABLE `car_category`");
  }
}
