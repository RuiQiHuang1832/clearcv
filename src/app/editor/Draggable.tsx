interface DraggableProps {
  title: string | undefined
  subtitle?: string | undefined
  fallback?: string
  isDescription?: boolean
}
export default function Draggable({
  title,
  subtitle,
  fallback = 'Add New Entry...',
  isDescription = false,
}: DraggableProps) {
  return (
    <div className="text-base ms-3">
      {title ? (
        <>
          <span
            className={` ${
              isDescription
                ? 'line-clamp-2 '
                : 'font-bold truncate inline-block max-w-full align-middle'
            } `}
          >
            {title}
            {subtitle && <span className="text-muted-foreground font-normal">, {subtitle}</span>}
          </span>
        </>
      ) : (
        <span className="font-bold">{fallback}</span>
      )}
    </div>
  )
}
