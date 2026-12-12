import { MigrationInterface, QueryRunner } from "typeorm";

export class Unique1783441485490 implements MigrationInterface {
    name = 'Unique1783441485490'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_5d449efcd8196400ca24d3f8ec"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_5d449efcd8196400ca24d3f8ec" ON "room_member" ("roomId", "userId") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_5d449efcd8196400ca24d3f8ec"`);
        await queryRunner.query(`CREATE INDEX "IDX_5d449efcd8196400ca24d3f8ec" ON "room_member" ("roomId", "userId") `);
    }

}
