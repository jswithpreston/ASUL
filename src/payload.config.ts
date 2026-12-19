import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Campuses } from './collections/Campuses'
import { Departments } from './collections/Departments'
import { Downloads } from './collections/Downloads'
import { Enquiries } from './collections/Enquiries'
import { Events } from './collections/Events'
import { Faculties } from './collections/Faculties'
import { Gallery } from './collections/Gallery'
import { Media } from './collections/Media'
import { News } from './collections/News'
import { Pages } from './collections/Pages'
import { Programmes } from './collections/Programmes'
import { Users } from './collections/Users'
import { SiteSettings } from './globals/SiteSettings'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: { user: Users.slug, importMap: { baseDir: path.resolve(dirname) } },
  collections: [Programmes, Faculties, Departments, Campuses, Pages, Downloads, Gallery, Media, Enquiries, News, Events, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  graphQL: { disable: true },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    push: false, // schema changes only via migrations (pnpm payload migrate:create)
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
})
