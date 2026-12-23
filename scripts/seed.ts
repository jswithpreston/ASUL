/**
 * Seed SAMPLE content so the site and menus work before ASUL sends the real data.
 * Every record is flagged `isSample` and every fact is `unverified`; a live production
 * build refuses to ship them. Idempotent: re-running updates the same records.
 * Run: pnpm seed
 */
import config from '@payload-config'
import { getPayload } from 'payload'
import { lexical } from '../src/lib/lexical'
import { slugify } from '../src/lib/slug'

const payload = await getPayload({ config })
const U = { status: 'unverified' as const }
const fact = (value: string) => ({ value, verified: U })

async function upsert(collection: any, slug: string, data: Record<string, unknown>) {
  const found = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true })
  const body = { ...data, slug, _status: 'published' } as any
  if (found.docs[0]) return payload.update({ collection, id: found.docs[0].id, data: body, draft: false })
  return payload.create({ collection, data: body, draft: false })
}

// ── Site settings (phones from uniRank: NOT confirmed by ASUL)
await payload.updateGlobal({
  slug: 'siteSettings',
  data: {
    phoneMain: fact('+256 782 003 301'),
    phoneAdmissions: fact('+256 779 399 341'),
    whatsappNumber: fact('256782003301'),
    applyUrl: fact('/admissions'),
  },
})

// ── Campuses (main is real; the other two are named placeholders pending ASUL)
const campusData = [
  { name: 'Lira main campus', town: 'Boroboro, Lira City', address: 'Canon Lawrence Campus, Boroboro, Lira City', isMain: true, order: 1, image: 'campus-building-entrance-6927', isSample: false },
  { name: 'Second campus', town: 'To be confirmed', isMain: false, order: 2, image: 'campus-pathway-6924', isSample: true },
  { name: 'Third campus', town: 'To be confirmed', isMain: false, order: 3, image: 'campus-pathway-gardens-6925', isSample: true },
]
const campusSlugs: Record<string, number> = {}
for (const c of campusData) {
  const doc = await upsert('campuses', c.isMain ? 'main' : slugify(c.name), c)
  campusSlugs[c.isMain ? 'main' : slugify(c.name)] = doc.id as number
}

// ── Faculties and departments (names to be confirmed by ASUL; summaries from the approved demo)
const faculties = [
  ['Education', 'Teachers and education leaders', 'Preparing teachers and education leaders for schools across Lango and beyond.', 'events-classroom-session-8760', ['Foundations of Education', 'Curriculum and Teaching', 'Educational Management']],
  ['Business and Management', 'Accounting, management, enterprise', 'Accounting, management and enterprise for a growing northern Uganda economy.', 'events-boardroom-meeting-6051', ['Accounting and Finance', 'Management', 'Entrepreneurship']],
  ['Science and Technology', 'Computing and applied science', 'Computing and applied science with hands-on lab and project work.', 'campus-building-entrance-6927', ['Computing and IT', 'Applied Sciences']],
  ['Theology and Humanities', 'Theology, ministry, humanities', 'Theology, ministry and the humanities, rooted in the Anglican tradition of service.', 'events-bishop-at-lectern-6107', ['Theology and Religious Studies', 'Languages and Social Sciences']],
] as const
const facultyIds: Record<string, number> = {}
let order = 1
for (const [name, summary, lead, image, depts] of faculties) {
  const f = await upsert('faculties', slugify(name), { name, summary, lead, image, order: order++, isSample: true, dean: { value: '', verified: U } })
  facultyIds[slugify(name)] = f.id as number
  for (const d of depts) await upsert('departments', slugify(`${name} ${d}`), { name: `Department of ${d}`, faculty: f.id, isSample: true })
}

// ── Sample programmes (from the demo; NOT ASUL's real list)
const programmes: Array<[string, string, string, string]> = [
  ['Bachelor of Arts with Education', 'education', 'degree', '3 years'],
  ['Bachelor of Science with Education', 'education', 'degree', '3 years'],
  ['Diploma in Primary Education', 'education', 'diploma', '2 years'],
  ['Postgraduate Studies in Education', 'education', 'postgraduate', '1 year'],
  ['Master of Education', 'education', 'masters', '2 years'],
  ['Bachelor of Business Administration', 'business-and-management', 'degree', '3 years'],
  ['Bachelor of Accounting and Finance', 'business-and-management', 'degree', '3 years'],
  ['Diploma in Business Administration', 'business-and-management', 'diploma', '2 years'],
  ['Certificate in Accounting', 'business-and-management', 'certificate', '1 year'],
  ['Bachelor of Information Technology', 'science-and-technology', 'degree', '3 years'],
  ['Diploma in Computer Science', 'science-and-technology', 'diploma', '2 years'],
  ['Certificate in ICT', 'science-and-technology', 'certificate', '1 year'],
  ['Bachelor of Divinity', 'theology-and-humanities', 'degree', '3 years'],
  ['Diploma in Theology', 'theology-and-humanities', 'diploma', '2 years'],
  ['Certificate in Christian Ministry', 'theology-and-humanities', 'certificate', '1 year'],
  ['Master of Arts in Theology', 'theology-and-humanities', 'masters', '2 years'],
]
for (const [name, fac, level, duration] of programmes) {
  await upsert('programmes', slugify(name), {
    name,
    level,
    faculty: facultyIds[fac],
    campuses: [campusSlugs.main],
    duration: fact(duration),
    intakes: fact('To be confirmed'),
    studyModes: ['day'],
    entryRequirements: { value: lexical(['Entry requirements will be published once confirmed by the university.']), verified: U },
    overview: lexical([`Sample overview for the ${name}. The faculty will supply the approved description.`]),
    isSample: true,
  })
}

// ── Flexible pages (placeholder copy; real text comes from ASUL)
const pages: Array<[string, string, string]> = [
  ['About', 'about', 'About All Saints University Lango.'],
  ['Governance', 'governance', 'Governance and leadership of the university.'],
  ['Student services', 'student-services', 'Support for students on campus.'],
  ['Fees', 'fees', 'Fees and how to pay.'],
  ['Contact', 'contact', 'Talk to admissions.'],
  ['Downloads', 'downloads', 'Forms and brochures.'],
  ['Gallery', 'gallery', 'Photos from campus and ceremonies.'],
  ['Admissions', 'admissions', 'How to apply in four steps.'],
  ['Privacy', 'privacy', 'How we handle your personal data.'],
]
for (const [title, template, intro] of pages) {
  await upsert('pages', slugify(title), {
    title,
    template: template === 'generic' ? 'generic' : template,
    intro,
    layout:
      template === 'privacy'
        ? [
            {
              blockType: 'richText',
              content: lexical([
                'Sample draft for ASUL legal review. All Saints University Lango collects personal data only to answer enquiries and run admissions, in line with the Uganda Data Protection and Privacy Act 2019.',
                'What the contact form collects: your name, email address, optional phone number, subject and message. We use it only to reply to you. We also store a one-way hash of your IP address, never the address itself, to limit spam.',
                'What analytics collects: privacy-friendly, cookie-free visit statistics (page views and country), with no personal profile and no advertising. Analytics is to be confirmed before launch.',
                'Who sees it: authorised admissions staff. We do not sell or share your data. WhatsApp chats are handled by WhatsApp under its own policy.',
                'Your rights: you may ask to see, correct or delete your data by contacting admissions. Contact details and the data controller name are to be confirmed by ASUL.',
              ]),
            },
          ]
        : template === 'admissions'
        ? [
            {
              blockType: 'cards',
              heading: 'Apply in four steps',
              items: [
                { title: 'Choose a programme', text: 'Sample: browse programmes and check the entry requirements.', href: '/programmes' },
                { title: 'Apply online', text: 'Sample: complete the official application form.' },
                { title: 'Submit documents', text: 'Sample: send certified copies of your academic documents.' },
                { title: 'Confirm and enrol', text: 'Sample: accept your offer and complete registration.' },
              ],
            },
            { blockType: 'richText', content: lexical(['Sample: entry routes, required documents, important dates and fees will be supplied and approved by ASUL.']) },
            {
              blockType: 'faq',
              heading: 'Questions about applying',
              items: [
                { question: 'When is the next intake?', answer: 'Sample answer. Dates to be confirmed by ASUL.' },
                { question: 'How much are the fees?', answer: 'Sample answer. Fees to be confirmed by ASUL.' },
              ],
            },
          ]
        : [{ blockType: 'richText', content: lexical([`Sample text for ${title}. Replace with approved content from ASUL.`]) }],
    isSample: true,
  })
}

// ── Gallery (photos are real but still placeholder until ASUL approves publication)
const gallery: Array<[string, string]> = [
  ['graduation-graduates-under-tents-6913', 'Graduates in black and orange gowns before the ceremony tents'],
  ['graduation-celebration-red-carpet-6885b', 'Graduates and families celebrate on the red carpet'],
  ['graduation-cultural-dancers-6872', 'Cultural dancers at the graduation ceremony'],
  ['campus-pathway-6924', 'A paved pathway through the campus gardens'],
  ['campus-pathway-gardens-6925', 'A paved walkway lined with hedges'],
  ['campus-building-entrance-6927', 'The entrance of a campus building'],
]
const existing = await payload.count({ collection: 'gallery' })
if (existing.totalDocs === 0) for (const [image, caption] of gallery) await payload.create({ collection: 'gallery', data: { image, caption } })

// ── Downloads: one clearly labelled SAMPLE form so the feature can be shown (ASUL's official form replaces it)
const sampleDownloads = [
  { title: 'Application form (sample)', category: 'Admissions', file: 'ASUL-application-form-SAMPLE.pdf' },
  { title: 'Fee schedule (sample)', category: 'Fees', file: 'ASUL-fee-schedule-SAMPLE.pdf' },
  { title: 'Master of Education brochure (sample)', category: 'Other', file: 'ASUL-programme-brochure-SAMPLE.pdf' },
] as const
for (const d of sampleDownloads) {
  const have = await payload.count({ collection: 'downloads', where: { filename: { equals: d.file } } })
  if (have.totalDocs === 0) {
    await payload.create({ collection: 'downloads', data: { title: d.title, category: d.category, isSample: true }, filePath: `public/samples/${d.file}` })
  }
}
// Show the programme-brochure feature on one programme.
const brochure = await payload.find({ collection: 'downloads', where: { filename: { equals: 'ASUL-programme-brochure-SAMPLE.pdf' } }, limit: 1, depth: 0 })
const med = await payload.find({ collection: 'programmes', where: { slug: { equals: 'master-of-education' } }, limit: 1, depth: 0 })
if (brochure.docs[0] && med.docs[0] && !med.docs[0].brochure) {
  await payload.update({ collection: 'programmes', id: med.docs[0].id, data: { brochure: brochure.docs[0].id } })
}

payload.logger.info('Seed complete (all content is sample/unverified).')
process.exit(0)
