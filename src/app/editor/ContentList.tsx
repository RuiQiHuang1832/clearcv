import Main from '@/app/editor/contents/Main'
import { lazy } from 'react'
import { FaIdCard, FaRegFolderOpen } from 'react-icons/fa6'
import { IoBriefcase, IoSchoolSharp } from 'react-icons/io5'

import { FaTrophy } from 'react-icons/fa'
import { MdInterests } from 'react-icons/md'
import { RiBook2Fill, RiBrainFill, RiTranslate2, RiUserStarFill } from 'react-icons/ri'
import { type EntryType } from '@/app/editor/types'

type Content = {
  title: string
  component: EntryType
  icon: React.ReactNode
  info: string
}

export const contents: Content[] = [
  {
    title: 'Profile',
    component: 'Profile',
    icon: <FaIdCard />,
    info: 'A brief summary about yourself.',
  },
  {
    title: 'Professional Experience',
    component: 'Experience',
    icon: <IoBriefcase />,
    info: 'A place to highlight your professional experience - including internships.',
  },
  {
    title: 'Projects',
    component: 'Projects',
    icon: <FaRegFolderOpen />,
    info: 'Worked on a particular challenging project? Mention it here.',
  },
  {
    title: 'Education',
    component: 'Education',
    icon: <IoSchoolSharp />,
    info: 'Show off your primary, secondary, and higher education.',
  },
  {
    title: 'Skills',
    component: 'Skills',
    icon: <RiBrainFill />,
    info: 'List your technical, managerial, and soft skills.',
  },
  {
    title: 'Languages',
    component: 'Languages',
    icon: <RiTranslate2 />,
    info: 'You speak more than one language? Make sure to list them here.',
  },
  {
    title: 'Courses',
    component: 'Courses',
    icon: <RiBook2Fill />,
    info: 'Did you complete MOOCs or an evening course? Showcase them here.',
  },
  {
    title: 'Interests',
    component: 'Interests',
    icon: <MdInterests />,
    info: 'Do you have interests or hobbies that reflect your personality?',
  },
  {
    title: 'References',
    component: 'References',
    icon: <RiUserStarFill />,
    info: 'If you have former colleagues or managers who can vouch for you, list them.',
  },
  {
    title: 'Awards',
    component: 'Awards',
    icon: <FaTrophy />,
    info: 'Awards like student competitions, hackathons, etc.',
  },
]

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
