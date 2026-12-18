import type { Block } from 'payload'
import { assetImageField } from '@/fields/images'
import { verifiedGroup } from '@/fields/verified'

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: { singular: 'Text', plural: 'Text blocks' },
  fields: [{ name: 'content', type: 'richText', required: true }],
}

export const CardsBlock: Block = {
  slug: 'cards',
  labels: { singular: 'Cards', plural: 'Card groups' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        assetImageField(),
        { name: 'href', type: 'text' },
      ],
    },
  ],
}

/** Leadership names are verified facts: a name and portrait must be confirmed by ASUL. */
export const PeopleBlock: Block = {
  slug: 'people',
  labels: { singular: 'People', plural: 'People groups' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'role', type: 'text', required: true },
        assetImageField('photo', 'Portrait'),
        verifiedGroup(),
      ],
    },
  ],
}

export const DownloadsBlock: Block = {
  slug: 'downloadsList',
  labels: { singular: 'Downloads', plural: 'Download lists' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'downloads', type: 'relationship', relationTo: 'downloads', hasMany: true },
  ],
}

export const FaqBlock: Block = {
  slug: 'faq',
  labels: { singular: 'FAQ', plural: 'FAQs' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
  ],
}

export const StatsBlock: Block = {
  slug: 'stats',
  labels: { singular: 'Statistics', plural: 'Statistics' },
  fields: [
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
        verifiedGroup(),
      ],
    },
  ],
}

export const CtaBlock: Block = {
  slug: 'cta',
  labels: { singular: 'Call to action', plural: 'Calls to action' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    { name: 'buttonLabel', type: 'text', required: true },
    { name: 'href', type: 'text', required: true },
  ],
}

export const pageBlocks: Block[] = [RichTextBlock, CardsBlock, PeopleBlock, DownloadsBlock, FaqBlock, StatsBlock, CtaBlock]
