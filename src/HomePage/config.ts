import type { GlobalConfig } from 'payload'

import { linkGroup } from '@/fields/linkGroup'
import { revalidateHomePage } from './hooks/revalidateHomePage'

const heroTrustIconOptions = [
  {
    label: 'Verified',
    value: 'verified',
  },
  {
    label: 'Payments',
    value: 'payments',
  },
  {
    label: 'Handshake',
    value: 'handshake',
  },
]

export const HomePage: GlobalConfig = {
  slug: 'homePage',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'Premium land and wealth creation',
    },
    {
      name: 'heroTitle',
      type: 'text',
      required: true,
      defaultValue: 'Invest in land. Build wealth. Secure your future.',
    },
    {
      name: 'heroDescription',
      type: 'textarea',
      required: true,
      defaultValue:
        'Helping Kenyan and diaspora investors acquire strategic land in high-growth locations with verified titles and flexible payment plans.',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
    linkGroup({
      appearances: false,
      overrides: {
        maxRows: 2,
      },
    }),
    {
      name: 'trustPoints',
      type: 'array',
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'verified',
          options: heroTrustIconOptions,
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
      maxRows: 4,
    },
    {
      name: 'aboutHeading',
      type: 'text',
      defaultValue: 'Why choose Home Point?'
    },
    {
      name: 'aboutDescription',
      type: 'textarea',
      defaultValue:
        'We position land as a premium, long-term wealth vehicle by combining verified due diligence, strategic locations, and a transparent buying process.',
    },
    {
      name: 'reasons',
      type: 'array',
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
      ],
      maxRows: 6,
    },
    {
      name: 'stats',
      type: 'array',
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'value',
          type: 'text',
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
      maxRows: 4,
    },
    {
      name: 'testimonial',
      type: 'group',
      fields: [
        {
          name: 'quote',
          type: 'textarea',
        },
        {
          name: 'name',
          type: 'text',
        },
        {
          name: 'role',
          type: 'text',
        },
      ],
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        {
          name: 'heading',
          type: 'text',
          defaultValue: 'Get in touch',
        },
        {
          name: 'description',
          type: 'textarea',
          defaultValue:
            'Our advisors are ready to help you evaluate current projects, schedule a site visit, and choose a payment plan that fits your goals.',
        },
        {
          name: 'address',
          type: 'text',
          defaultValue: 'Gituamba Plaza, 2nd Floor, Ruiru Town, Kenya',
        },
        {
          name: 'primaryPhone',
          type: 'text',
          defaultValue: '+254 700 000 000',
        },
        {
          name: 'secondaryPhone',
          type: 'text',
          defaultValue: '+254 711 000 000',
        },
        {
          name: 'email',
          type: 'email',
          defaultValue: 'hello@homepointinvestments.co.ke',
        },
        {
          name: 'whatsAppUrl',
          type: 'text',
          defaultValue: 'https://wa.me/254700000000',
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateHomePage],
  },
}