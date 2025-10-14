import Main from '@/app/editor/contents/Main'
import { lazy } from 'react'
import { FaIdCard, FaRegFolderOpen } from 'react-icons/fa6'
import { IoBriefcase, IoSchoolSharp } from 'react-icons/io5'

import { type EntryType } from '@/app/editor/types'
import { FaTrophy } from 'react-icons/fa'
import { MdInterests } from 'react-icons/md'
import { RiBook2Fill, RiBrainFill, RiTranslate2, RiUserStarFill } from 'react-icons/ri'

type ContentShape = {
  title: string
  component: EntryType
  icon: React.ReactNode
  info: string
  disabled: boolean
}

export const contents= [
  {
    title: 'Profile',
    component: 'Profile',
    icon: <FaIdCard />,
    info: 'A brief summary about yourself.',
    disabled: false,
  },
  {
    title: 'Professional Experience',
    component: 'Experience',
    icon: <IoBriefcase />,
    info: 'A place to highlight your professional experience - including internships.',
    disabled: false,
  },
  {
    title: 'Projects',
    component: 'Projects',
    icon: <FaRegFolderOpen />,
    info: 'Worked on a particular challenging project? Mention it here.',
    disabled: false,
  },
  {
    title: 'Education',
    component: 'Education',
    icon: <IoSchoolSharp />,
    info: 'Show off your primary, secondary, and higher education.',
    disabled: false,
  },
  {
    title: 'Skills',
    component: 'Skills',
    icon: <RiBrainFill />,
    info: 'List your technical, managerial, and soft skills.',
    disabled: false,
  },
  {
    title: 'Languages',
    component: 'Languages',
    icon: <RiTranslate2 />,
    info: 'You speak more than one language? Make sure to list them here.',
    disabled: true,
  },
  {
    title: 'Courses',
    component: 'Courses',
    icon: <RiBook2Fill />,
    info: 'Did you complete MOOCs or an evening course? Showcase them here.',
    disabled: true,
  },
  {
    title: 'Interests',
    component: 'Interests',
    icon: <MdInterests />,
    info: 'Do you have interests or hobbies that reflect your personality?',
    disabled: true,
  },
  {
    title: 'References',
    component: 'References',
    icon: <RiUserStarFill />,
    info: 'If you have former colleagues or managers who can vouch for you, list them.',
    disabled: true,
  },
  {
    title: 'Awards',
    component: 'Awards',
    icon: <FaTrophy />,
    info: 'Awards like student competitions, hackathons, etc.',
    disabled: true,
  },
] as const satisfies readonly ContentShape[]

export type ContentTitle = (typeof contents)[number]['title']

// Lazy load, only load when needed (user clicks), except Main which is the first block and always loaded
export const componentMap = {
  Main: Main,
  Profile: lazy(() => import('@/app/editor/contents/Profile')),
  Experience: lazy(() => import('@/app/editor/contents/Experience')),
  Projects: lazy(() => import('@/app/editor/contents/Projects')),
  Education: lazy(() => import('@/app/editor/contents/Education')),
  Skills: lazy(() => import('@/app/editor/contents/Skills')),
  Language: lazy(() => import('@/app/editor/contents/Language')),
  Courses: lazy(() => import('@/app/editor/contents/Courses')),
  Interests: lazy(() => import('@/app/editor/contents/Interests')),
  Awards: lazy(() => import('@/app/editor/contents/Awards')),
  References: lazy(() => import('@/app/editor/contents/References')),
}
