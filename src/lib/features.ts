/** Phase 2 (news, events, campus life, staff access) is built but hidden until this flag is on. */
export const PHASE2 = process.env.FEATURE_PHASE2 === 'true'

/**
 * 'production' = the live site: the guard fails the build on unverified facts, placeholder
 * images and sample data. Anything else (preview, staging, local) shows visible markers instead.
 */
export const IS_LIVE = process.env.ASUL_ENV === 'production'
