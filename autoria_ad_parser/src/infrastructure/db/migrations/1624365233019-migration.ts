import { MigrationInterface, QueryRunner } from "typeorm";

export class migration1624365233019 implements MigrationInterface {
  name = "migration1624365233019";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE INDEX `IDX_7096c082a5ab224e9b1f205488` ON `car` (`importedFrom`)",
      undefined
    );
    await queryRunner.query(
      "CREATE INDEX `IDX_aef3ade6e8e5d50273dfd3f705` ON `car` (`markName`)",
      undefined
    );
    await queryRunner.query(
      "CREATE INDEX `IDX_6efbea4f84c975e0d6c5c7754a` ON `car` (`modelName`)",
      undefined
    );
    await queryRunner.query(
      "CREATE INDEX `IDX_daaceeb02df1f6ef4689f97426` ON `car` (`year`)",
      undefined
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "DROP INDEX `IDX_daaceeb02df1f6ef4689f97426` ON `car`",
      undefined
    );
    await queryRunner.query(
      "DROP INDEX `IDX_6efbea4f84c975e0d6c5c7754a` ON `car`",
      undefined
    );
    await queryRunner.query(
      "DROP INDEX `IDX_aef3ade6e8e5d50273dfd3f705` ON `car`",
      undefined
    );
    await queryRunner.query(
      "DROP INDEX `IDX_7096c082a5ab224e9b1f205488` ON `car`",
      undefined
    );
  }
}
