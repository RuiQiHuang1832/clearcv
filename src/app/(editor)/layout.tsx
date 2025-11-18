import { ResumeProvider } from '@/app/(editor)/editor/resume-store'

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <ResumeProvider>{children}</ResumeProvider>
}
