import { type Field } from '@/app/editor/contents/types'

export const requiredFields: Field[] = [
  { label: 'Full Name', id: 'full-name', placeholder: 'Enter your full name' },
  {
    label: 'Professional Title',
    id: 'professional-title',
    placeholder: 'Enter your professional title',
  },
  { label: 'Email', id: 'email', placeholder: 'Enter your email address' },
  { label: 'Phone', id: 'phone', placeholder: 'Enter your phone number' },
  { label: 'Location', id: 'location', placeholder: 'Enter your location' },
]

export const additionalFields: Field[] = [
  { label: 'Website', id: 'website', placeholder: 'Enter your website URL' },
  { label: 'Github', id: 'github', placeholder: 'Enter your Github profile URL' },
  { label: 'LinkedIn', id: 'linkedin', placeholder: 'Enter your LinkedIn profile URL' },
  { label: 'Visa Status', id: 'visaStatus', placeholder: 'Enter your visa/work authorization' },
  { label: 'Marital Status', id: 'maritalStatus', placeholder: 'Enter your marital status' },
  { label: 'Portfolio', id: 'portfolio', placeholder: 'Enter your portfolio link' },
  { label: 'Twitter/X', id: 'twitter', placeholder: 'Enter your Twitter/X handle' },
  { label: 'Blog', id: 'blog', placeholder: 'Enter your personal blog URL' },
]
