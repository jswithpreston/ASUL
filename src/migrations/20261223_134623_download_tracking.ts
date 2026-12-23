import { sql } from '@payloadcms/db-postgres'
import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "downloads" ADD COLUMN "download_count" numeric DEFAULT 0;
  ALTER TABLE "downloads" ADD COLUMN "last_downloaded_at" timestamp(3) with time zone;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "downloads" DROP COLUMN "download_count";
  ALTER TABLE "downloads" DROP COLUMN "last_downloaded_at";`)
}
