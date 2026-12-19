import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

/** Server-rendered Lexical content (no client JS). */
export function Rich({ data }: { data?: unknown }) {
  const state = data as SerializedEditorState | null | undefined
  if (!state?.root?.children?.length) return null
  return (
    <div className="prose">
      <RichText data={state} />
    </div>
  )
}
