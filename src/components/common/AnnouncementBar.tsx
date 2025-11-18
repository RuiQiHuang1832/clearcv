'use client'
import { useEffect, useState } from 'react'
export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 10000)
    return () => clearTimeout(timer)
  })
  if (!isVisible) return null
  return (
    <div className="w-full bg-black text-yellow-900 text-center py-1">
      <span className="font-medium">
        ⚠️ ClearCV is currently in active development. Some features may not work as intended or may
        change without notice. ⚠️
      </span>
    </div>
  )
}
