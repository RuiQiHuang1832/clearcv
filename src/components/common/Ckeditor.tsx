import { CKEditor } from '@ckeditor/ckeditor5-react'
import type { EditorConfig } from 'ckeditor5'
import {
  Alignment,
  AutoLink,
  Autosave,
  Bold,
  ClassicEditor,
  Essentials,
  Italic,
  Link,
  List,
  Paragraph,
  Underline,
} from 'ckeditor5'
import { useEffect, useMemo, useRef, useState } from 'react'

import 'ckeditor5/ckeditor5.css'

const LICENSE_KEY = 'GPL' // or <YOUR_LICENSE_KEY>.
interface CkeditorProps {
  placeholder?: string
  value?: string
  onChange?: (data: string) => void
}
export default function Ckeditor({ placeholder, value, onChange }: CkeditorProps) {
  const editorContainerRef = useRef(null)
  const editorRef = useRef(null)
  const [isLayoutReady, setIsLayoutReady] = useState(false)

  useEffect(() => {
    setIsLayoutReady(true)
    return () => setIsLayoutReady(false)
  }, [])
  const editorConfig = useMemo<EditorConfig | undefined>(() => {
    if (!isLayoutReady) return undefined

    return {
      toolbar: {
        items: [
          'undo',
          'redo',
          '|',
          'bold',
          'italic',
          'underline',
          '|',
          'link',
          '|',
          'alignment',
          '|',
          'bulletedList',
          'numberedList',
        ],
        shouldNotGroupWhenFull: false,
      },
      plugins: [
        Alignment,
        AutoLink,
        Autosave,
        Bold,
        Essentials,
        Italic,
        Link,
        List,
        Paragraph,
        Underline,
      ],
      initialData: '',
      licenseKey: LICENSE_KEY,
      link: {
        addTargetToExternalLinks: true,
        defaultProtocol: 'https://',
        decorators: {
          toggleDownloadable: {
            mode: 'manual' as const,
            label: 'Downloadable',
            attributes: {
              download: 'file',
            },
          },
        },
      },
      placeholder:
        placeholder || 'Highlight your expertise and what makes you stand out professionally.',
    } as EditorConfig
  }, [isLayoutReady, placeholder])

  return (
    <div className="main-container">
      <div
        className="editor-container editor-container_classic-editor w-full"
        ref={editorContainerRef}
      >
        <div className="editor-container__editor">
          <div ref={editorRef}>
            {editorConfig && (
              <CKEditor
                editor={ClassicEditor}
                config={editorConfig}
                data={value}
                onChange={(event, editor) => onChange?.(editor.getData())}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
// editor-container_classic-editor .editor-container__editor
