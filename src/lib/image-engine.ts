import path from 'node:path'
import { ImageEngine, JobQueue, LocalStorage } from 'image-engine'

/** Shared engine for staff uploads: writes variants to public/media, one image at a time. */
export const MEDIA_DIR = process.env.MEDIA_DIR ?? path.resolve(process.cwd(), 'public/media')
export const ORIGINALS_DIR = process.env.ORIGINALS_DIR ?? path.resolve(process.cwd(), 'uploads/originals')

export const engine = new ImageEngine(new LocalStorage(MEDIA_DIR), { publicBase: '/media' })
export const imageQueue = new JobQueue(1)
