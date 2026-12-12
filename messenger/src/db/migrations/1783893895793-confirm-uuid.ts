import { MigrationInterface, QueryRunner } from 'typeorm';

export class ConfirmUuid1783893895793 implements MigrationInterface {
  name = 'ConfirmUuid1783893895793';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "confirm_email" DROP CONSTRAINT "FK_edd49f76e54299a6c139fb96285"`,
    );
    await queryRunner.query(
      `ALTER TABLE "confirm_email" RENAME COLUMN "userID" TO "userId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "confirm_email" ADD CONSTRAINT "FK_35b272d31566395eeb78929caa7" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "confirm_email" DROP CONSTRAINT "FK_35b272d31566395eeb78929caa7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "confirm_email" RENAME COLUMN "userId" TO "userID"`,
    );
    await queryRunner.query(
      `ALTER TABLE "confirm_email" ADD CONSTRAINT "FK_edd49f76e54299a6c139fb96285" FOREIGN KEY ("userID") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
