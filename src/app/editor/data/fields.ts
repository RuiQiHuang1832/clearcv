import { type Field } from '@/app/editor/contents/types'

export const requiredFields: Field[] = [
  { label: 'Full Name', id: 'name', placeholder: 'Enter your full name', required: true },
  {
    label: 'Professional Title',
    id: 'title',
    placeholder: 'Enter your professional title',
    required: true,
  },
  { label: 'Email', id: 'email', placeholder: 'Enter your email address', required: true },
  { label: 'Phone', id: 'phone', placeholder: 'Enter your phone number', required: true },
  { label: 'Location', id: 'location', placeholder: 'Enter your location', required: true },
]

export const additionalFields: Field[] = [
  { label: 'Website', id: 'website', placeholder: 'Enter your website URL', required: false },
  { label: 'Github', id: 'github', placeholder: 'Enter your Github profile URL', required: false },
  {
    label: 'LinkedIn',
    id: 'linkedin',
    placeholder: 'Enter your LinkedIn profile URL',
    required: false,
  },
  {
    label: 'Visa Status',
    id: 'visaStatus',
    placeholder: 'Enter your visa/work authorization',
    required: false,
  },
  {
    label: 'Marital Status',
    id: 'maritalStatus',
    placeholder: 'Enter your marital status',
    required: false,
  },
  {
    label: 'Portfolio',
    id: 'portfolio',
    placeholder: 'Enter your portfolio link',
    required: false,
  },
  {
    label: 'Twitter/X',
    id: 'twitter',
    placeholder: 'Enter your Twitter/X handle',
    required: false,
  },
  { label: 'Blog', id: 'blog', placeholder: 'Enter your personal blog URL', required: false },
] as const


export type AdditionalFieldId = (typeof additionalFields)[number]['id']
