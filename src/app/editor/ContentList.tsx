import { FaIdCard, FaRegFolderOpen } from 'react-icons/fa6'
import { IoBriefcase, IoSchoolSharp } from 'react-icons/io5'
import { RiBrain2Fill } from 'react-icons/ri'
export const contents = [
  {
    title: 'Profile',
    component: 'Profile',
    icon: <FaIdCard />,
    info: 'A brief summary about yourself',
  },
  {
    title: 'Professional Experience',
    component: 'Experience',
    icon: <IoBriefcase />,
    info: 'Your work history, roles, and achievements',
  },
  {
    title: 'Projects',
    component: 'Projects',
    icon: <FaRegFolderOpen />,
    info: 'Your personal or professional projects',
  },
  {
    title: 'Education',
    component: 'Education',
    icon: <IoSchoolSharp />,
    info: 'Your academic background and qualifications',
  },
  {
    title: 'Skills',
    component: 'Skills',
    icon: <RiBrain2Fill />,
    info: 'Your professional skills and expertise',
  },
]
