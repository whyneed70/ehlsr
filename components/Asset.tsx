'use client'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { assetPathPrefix } from '@/lib/content'

export function Asset({ file, className, fallback, alt = '' }: { file: string; className?: string; fallback?: ReactNode; alt?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return fallback ? <span className={className} aria-hidden={!alt}>{fallback}</span> : null
  return <img className={className} src={`${assetPathPrefix}/${file}`} alt={alt} onError={() => setFailed(true)} />
}
