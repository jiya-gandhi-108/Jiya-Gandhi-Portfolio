import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

// Instagram's in-app browser can block the clipboard API, so fall back to the older copy command.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch { /* try the fallback */ }
  const el = document.createElement('textarea')
  el.value = text
  el.readOnly = true
  el.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'
  document.body.appendChild(el)
  el.focus({ preventScroll: true })
  el.setSelectionRange(0, text.length)
  let ok = false
  try { ok = document.execCommand('copy') } catch { /* reported by the caller */ }
  el.remove()
  return ok
}

export default function CopyButton({ text, label = 'Copy', onResult, className = '', small = false }) {
  const [state, setState] = useState('idle')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    const ok = await copyText(text)
    onResult?.(ok)
    setState(ok ? 'done' : onResult ? 'idle' : 'failed')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2500)
  }
  const size = small ? 14 : 17
  return (
    <button type="button" onClick={copy}
      className={`${small ? 'inline-flex items-center gap-1.5 rounded-full border border-ink/25 px-3 py-2 text-xs font-600 text-ink transition-colors hover:border-accent hover:text-accent' : 'btn-primary justify-center'} ${className}`}>
      {state === 'done' ? <Check size={size} strokeWidth={2.5} /> : <Copy size={size} strokeWidth={2.5} />}
      <span aria-live="polite">{state === 'done' ? 'Copied' : state === 'failed' ? 'Select the text to copy' : label}</span>
    </button>
  )
}
