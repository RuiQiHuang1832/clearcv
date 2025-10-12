import ProfileLayout from '@/app/editor/BasicLayout/ProfileLayout'
import ProjectsLayout from '@/app/editor/BasicLayout/ProjectsLayout'
import { EntryType } from '@/app/editor/types'
import { Separator } from '@/components/ui/separator'
interface SectionProps {
  title: string
  data?: Record<string, string | Date>[]
  block: EntryType
}

export default function Section({ ...props }: SectionProps) {
  return (
    <div className="w-full text-sm">
      <h6 className="font-bold text-sm">{props.title}</h6>
      <Separator className=" !h-[2px] bg-black mb-2" />
      <div>
        {props.data?.map((item, index) => {
          if (props.block === 'Profile') {
            return <ProfileLayout key={index + props.block} data={item} />
          }
          if (props.block === 'Projects') {
            return <ProjectsLayout key={index + props.block} data={item} />
          }
          return null
        })}
      </div>
    </div>
  )
}

// return (
//   <article key={index} className="space-y-1">
//     {Object.entries(item).map(([key, value]) => {
//       // if (typeof value === 'string') {
//       //   switch (key) {
//       //     case 'title':
//       //       return (
//       //         <div key={key}>
//       //           <strong> {value}</strong>
//       //         </div>
//       //       )
//       //     case 'description':
//       //       return (
//       //         <div
//       //           className="description"
//       //           key={key}
//       //           dangerouslySetInnerHTML={{
//       //             __html: DOMPurify.sanitize(value),
//       //           }}
//       //         />
//       //       )
//       //     default:
//       //       return null
//       //   }
//       // }
//       return null
//       //   if (key === 'title' && typeof value === 'string') {
//       //     return (
//       //       <div
//       //         key={key}
//       //         dangerouslySetInnerHTML={{
//       //           __html: DOMPurify.sanitize(value),
//       //         }}
//       //       />
//       //     )
//       //   }
//       // if (key === 'subtitle' && typeof value === 'string') {
//       //   return (
//       //     <div
//       //       key={key}
//       //       dangerouslySetInnerHTML={{
//       //         __html: DOMPurify.sanitize(value),
//       //       }}
//       //     />
//       //   )
//       // }
//       // if (key === 'startDate' || key === 'endDate') {
//       //   const date = new Date(value).toLocaleDateString('en-US', {
//       //     month: '2-digit',
//       //     year: 'numeric',
//       //   })
//       //   // render sanitized HTML
//       //   return (
//       //     <div
//       //       key={key}
//       //       dangerouslySetInnerHTML={{
//       //         __html: DOMPurify.sanitize(date),
//       //       }}
//       //     />
//       //   )
//       // }
//       // // render plain text for everything else
//       // if (typeof value === 'string') {
//       //   return (
//       //     <p key={key}>
//       //       <strong className="capitalize">{key}:</strong> {value}
//       //     </p>
//       //   )
//       // }
//     })}
//   </article>
// )
