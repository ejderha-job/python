import { MigrationInterface, QueryRunner } from "typeorm";

export class Session1783505776379 implements MigrationInterface {
    name = 'Session1783505776379'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "session" ("id" SERIAL NOT NULL, "refreshTokenHash" character varying NOT NULL, "expiresAt" TIMESTAMP NOT NULL, "revokedAt" TIMESTAMP, "createdAt" TIMESTAMP, "userIDId" integer, CONSTRAINT "PK_f55da76ac1c3ac420f444d2ff11" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_ff3907da35cc76361715c820ca" ON "session" ("refreshTokenHash") `);
        await queryRunner.query(`ALTER TABLE "session" ADD CONSTRAINT "FK_1a87cdb40556f61e15bf90642f8" FOREIGN KEY ("userIDId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "session" DROP CONSTRAINT "FK_1a87cdb40556f61e15bf90642f8"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_ff3907da35cc76361715c820ca"`);
        await queryRunner.query(`DROP TABLE "session"`);
    }

}
