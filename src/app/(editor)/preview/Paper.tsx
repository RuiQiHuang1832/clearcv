'use client'

type PaperProps = {
  children: React.ReactNode
  className?: string
}

/**
 * A fixed-size A4 "sheet" for on-screen preview + correct print sizing.
 * - On screen: shows a white sheet with shadow
 * - On print: uses @page A4, drops shadow/borders
 */
export function Paper({ children, className = '' }: PaperProps) {
  return (
    <div className="page w-[8.27in] h-[11.69in] bg-white text-black border border-neutral-200 rounded-none p-12 mx-auto overflow-hidden print:p-0 print:shadow-none print:border-0 print:rounded-none paper">
      <div className={className}>{children}</div>
    </div>
  )
}
