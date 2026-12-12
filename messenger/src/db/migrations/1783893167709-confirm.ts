import { MigrationInterface, QueryRunner } from 'typeorm';

export class Confirm1783893167709 implements MigrationInterface {
  name = 'Confirm1783893167709';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "confirm_email" ("id" SERIAL NOT NULL, "isConfirm" boolean NOT NULL DEFAULT false, "expiredAt" TIMESTAMP, "confirmToken" character varying, "userID" integer, CONSTRAINT "REL_edd49f76e54299a6c139fb9628" UNIQUE ("userID"), CONSTRAINT "PK_1250505e3ccf1d5a92f0bc1fae5" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_978b2033800e58b29f399cc44c" ON "confirm_email" ("confirmToken") `,
    );
    await queryRunner.query(
      `ALTER TABLE "confirm_email" ADD CONSTRAINT "FK_edd49f76e54299a6c139fb96285" FOREIGN KEY ("userID") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "confirm_email" DROP CONSTRAINT "FK_edd49f76e54299a6c139fb96285"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_978b2033800e58b29f399cc44c"`,
    );
    await queryRunner.query(`DROP TABLE "confirm_email"`);
  }
}
