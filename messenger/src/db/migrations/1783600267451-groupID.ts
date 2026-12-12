import { MigrationInterface, QueryRunner } from 'typeorm';

export class GroupID1783600267451 implements MigrationInterface {
  name = 'GroupID1783600267451';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "session" ADD "groupID" character varying NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "session" DROP COLUMN "groupID"`);
  }
}
