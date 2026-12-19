'use client'

import { useEffect, useState } from 'react'
import styles from './WhatsAppButton.module.css'

const KEY = 'asul-wa-bubble-closed'

export function WhatsAppButton({ href }: { href: string }) {
  const [bubble, setBubble] = useState(false)

  // Greeting bubble after 4 s, unless closed earlier in this session.
  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return
    const t = setTimeout(() => setBubble(true), 4000)
    return () => clearTimeout(t)
  }, [])

  const close = () => {
    setBubble(false)
    sessionStorage.setItem(KEY, '1')
  }

  return (
    <>
      {bubble && (
        <div className={styles.bubble} role="status">
          <b>Hello!</b> Questions about applying? Chat with our admissions team.
          <button type="button" onClick={close} aria-label="Close message">
            ×
          </button>
        </div>
      )}
      <a
        className={styles.wa}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with admissions on WhatsApp"
        onClick={close}
      >
        <span className={styles.ico}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" aria-hidden="true">
            <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z" />
            <path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1.2-1.2 2 1-.5 1.7c-3.5.3-8-4.2-7.7-7.7l1.7-.5 1 2z" />
          </svg>
          <span className={styles.dot} />
        </span>
        <span className={styles.lbl}>
          Chat with admissions<small>We reply on WhatsApp</small>
        </span>
      </a>
    </>
  )
}
