interface DraggableProps {
  preview: string
}
export default function Draggable({ preview }: DraggableProps) {
  return <div>{preview}</div>
}
