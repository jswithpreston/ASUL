import type { Field } from 'payload'

/** { status, by, date } on every fact that ASUL must confirm (fees, dates, phones, names, stats). */
export const verifiedGroup = (): Field => ({
  name: 'verified',
  type: 'group',
  admin: { description: 'Who at ASUL confirmed this value. Live production pages cannot use unverified values.' },
  fields: [
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'unverified',
      options: [
        { label: 'Unverified', value: 'unverified' },
        { label: 'Verified by ASUL', value: 'verified' },
      ],
    },
    {
      name: 'by',
      type: 'text',
      label: 'Verified by',
      validate: (val: string | null | undefined, { siblingData }: { siblingData?: { status?: string } }) =>
        siblingData?.status === 'verified' && !val ? 'Say who at ASUL verified this.' : true,
    },
    {
      name: 'date',
      type: 'date',
      validate: (val: unknown, { siblingData }: { siblingData?: { status?: string } }) =>
        siblingData?.status === 'verified' && !val ? 'Add the date it was verified.' : true,
    },
  ],
})

/** A fact = a value plus its verification record. */
/** A field definition without its name (the helper names it `value`). */
type ValueField = { type: 'text' | 'email' | 'number' | 'textarea' | 'checkbox' | 'richText' } & Record<string, unknown>

export const fact = (name: string, label: string, value: ValueField, admin?: Record<string, unknown>): Field => ({
  name,
  label,
  type: 'group',
  admin,
  fields: [{ ...value, name: 'value', label } as unknown as Field, verifiedGroup()],
})

/** Marks seed/demo content so it can never be mistaken for real ASUL content. */
export const sampleField: Field = {
  name: 'isSample',
  type: 'checkbox',
  defaultValue: false,
  label: 'Sample content (not from ASUL)',
  admin: { position: 'sidebar', description: 'Blocks a production build while ticked.' },
}
