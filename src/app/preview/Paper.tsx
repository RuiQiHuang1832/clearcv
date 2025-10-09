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
    <div className="page w-[8.5in] h-[11in] bg-white text-black shadow-2xl border border-neutral-200 rounded-none p-8 mx-auto overflow-hidden print:p-0 print:shadow-none print:border-0 print:rounded-none">
      <div className={className}>{children}</div>
    </div>
  )
}
