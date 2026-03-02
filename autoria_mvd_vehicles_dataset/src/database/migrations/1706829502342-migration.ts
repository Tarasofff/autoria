import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1706829502342 implements MigrationInterface {
    name = 'Migration1706829502342'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE \`dataset\` (
                \`id\` int NOT NULL AUTO_INCREMENT,
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`name\` varchar(255) NOT NULL,
                \`path\` varchar(255) NOT NULL,
                \`initial_count_of_records_in_file\` int NOT NULL DEFAULT '0',
                \`is_uploaded\` tinyint NOT NULL DEFAULT '0',
                UNIQUE INDEX \`IDX_109fd11edd246e0465d2e7e76a\` (\`name\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB
        `);
        await queryRunner.query(`
            CREATE TABLE \`vehicle_info\` (
                \`id\` int NOT NULL AUTO_INCREMENT,
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`person\` varchar(255) NULL,
                \`reg_addr_koatuu\` varchar(255) NULL,
                \`operation_code\` varchar(255) NOT NULL DEFAULT '',
                \`operation_name\` varchar(255) NULL,
                \`date_reg\` varchar(255) NOT NULL DEFAULT '',
                \`department_code\` varchar(255) NULL,
                \`department\` varchar(255) NULL,
                \`brand\` varchar(255) NOT NULL DEFAULT '',
                \`model\` varchar(255) NOT NULL DEFAULT '',
                \`vin\` varchar(255) NULL,
                \`make_year\` varchar(255) NULL,
                \`color\` varchar(255) NULL,
                \`kind\` varchar(255) NULL,
                \`body\` varchar(255) NULL,
                \`purpose\` varchar(255) NULL,
                \`fuel\` varchar(255) NULL,
                \`capacity\` varchar(255) NULL,
                \`own_weight\` varchar(255) NULL,
                \`total_weight\` varchar(255) NULL,
                \`plate_number\` varchar(255) NOT NULL COMMENT 'latin or cyrillic string' DEFAULT '',
                \`dataset_id\` int NOT NULL,
                UNIQUE INDEX \`IDX_ac5c515d4d316003b4d4ae7389\` (
                    \`operation_code\`,
                    \`date_reg\`,
                    \`brand\`,
                    \`model\`,
                    \`plate_number\`
                ),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB
        `);
        await queryRunner.query(`
            ALTER TABLE \`vehicle_info\`
            ADD CONSTRAINT \`FK_b9f6b0cc27ce75f7da09b787a23\` FOREIGN KEY (\`dataset_id\`) REFERENCES \`dataset\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`vehicle_info\` DROP FOREIGN KEY \`FK_b9f6b0cc27ce75f7da09b787a23\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_ac5c515d4d316003b4d4ae7389\` ON \`vehicle_info\`
        `);
        await queryRunner.query(`
            DROP TABLE \`vehicle_info\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_109fd11edd246e0465d2e7e76a\` ON \`dataset\`
        `);
        await queryRunner.query(`
            DROP TABLE \`dataset\`
        `);
    }

}
