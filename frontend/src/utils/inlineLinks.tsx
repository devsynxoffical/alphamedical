import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

const LINK_RE = /\[([^\]]+)\]\((\/[^)\s]*)\)/g

/**
 * Renders article text with internal links written as [anchor text](/path).
 * Only site-relative paths are turned into links; anything else stays plain text.
 */
export function renderInline(text: string): ReactNode {
  if (!text.includes('](/')) return text
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(LINK_RE)) {
    const i = m.index ?? 0
    if (i > last) out.push(text.slice(last, i))
    out.push(<Link key={i} to={m[2]}>{m[1]}</Link>)
    last = i + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return <Fragment>{out}</Fragment>
}

/** Plain-text version (anchor text only), for meta tags and structured data. */
export const stripInline = (text: string) => text.replace(LINK_RE, '$1')
