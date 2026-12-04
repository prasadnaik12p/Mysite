import { useState } from 'react'
import {
  ArrowUpRight,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react'
import { RevealBlock, RevealLine } from './MotionPrimitives'

const SOCIALS = [
  {
    label: 'GitHub',
    handle: 'prasadnaik12p',
    href: 'https://github.com/prasadnaik12p',
  },
  {
    label: 'LinkedIn',
    handle: 'prasad-naikmoodbidri',
    href: 'https://linkedin.com/in/prasad-naik-moodbidri',
  },
  {
    label: 'LeetCode',
    handle: 'mdbprasad223',
    href: 'https://leetcode.com/u/mdbprasad223',
  },
]

export default function Contact() {
  const [messageOpen, setMessageOpen] = useState(false)
  const [anonymousMessage, setAnonymousMessage] = useState('')
  const [sendingMessage, setSendingMessage] = useState(false)
  const [messageStatus, setMessageStatus] = useState(null)
  const email = 'mdbprasad223@gmail.com'

  const handleAnonymousSubmit = async (event) => {
    event.preventDefault()
    const message = anonymousMessage.trim()

    if (message.length < 2 || message.length > 2000) {
      setMessageStatus({
        type: 'error',
        text: 'Please enter a message between 2 and 2,000 characters.',
      })
      return
    }

    setSendingMessage(true)
    setMessageStatus(null)

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })
      const responseBody = await response.text()
      let result

      try {
        result = responseBody ? JSON.parse(responseBody) : null
      } catch {
        result = null
      }

      if (response.status === 404) {
        throw new Error('Message service unavailable. Please try again later.')
      }

      if (!result || typeof result !== 'object') {
        throw new Error('Message service unavailable. Please try again later.')
      }

      if (!response.ok || result.ok !== true) {
        throw new Error(result.error || 'Your message could not be sent.')
      }

      setAnonymousMessage('')
      setMessageStatus({ type: 'success', text: 'Your message was sent.' })
    } catch (error) {
      setMessageStatus({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'Your message could not be sent. Please try again.',
      })
    } finally {
      setSendingMessage(false)
    }
  }

  return (
    <footer id="contact" className="py-20 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-heritage-red mb-3">
            05 / Contact
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-charcoal">
            <RevealLine>Let&apos;s build something</RevealLine>
            <RevealLine delay={0.07} className="text-graphite">
              worth shipping.
            </RevealLine>
          </h2>

          <RevealBlock delay={0.12} className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-heritage-red text-white px-5 py-3 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Mail className="w-4 h-4" />
              <span>{email}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setMessageOpen((isOpen) => !isOpen)
                setMessageStatus(null)
              }}
              aria-expanded={messageOpen}
              aria-controls="anonymous-message-form"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-hairline bg-surface text-sm font-medium text-charcoal hover:border-charcoal/50 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{messageOpen ? 'Close Message Form' : 'Message Anonymously'}</span>
            </button>

            <a
              href="tel:+918792013419"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-hairline bg-surface text-sm font-medium text-charcoal hover:border-charcoal/50 transition-colors"
            >
              <Phone className="w-4 h-4 text-heritage-red" />
              <span>+91 8792013419</span>
            </a>
          </RevealBlock>

          {messageOpen && (
            <form
            id="anonymous-message-form"
            onSubmit={handleAnonymousSubmit}
            className="mt-5 rounded-2xl border border-hairline bg-surface p-5 sm:p-6"
            >
            <label
              htmlFor="anonymous-message"
              className="mb-2 block font-display text-base font-semibold text-charcoal"
            >
              Your message
            </label>
            <textarea
              id="anonymous-message"
              value={anonymousMessage}
              onChange={(event) => {
                setAnonymousMessage(event.target.value)
                setMessageStatus(null)
              }}
              minLength={2}
              maxLength={2000}
              rows={5}
              required
              placeholder="Write your message here..."
              className="w-full resize-y rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm leading-relaxed text-charcoal placeholder:text-steel focus:border-heritage-red/70 focus:outline-none"
            />
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-steel">
                No name or email is required.
              </p>
              <button
                type="submit"
                disabled={sendingMessage}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-heritage-red px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
              >
                <span>{sendingMessage ? 'Sending...' : 'Send message'}</span>
                <Send className="h-4 w-4" />
              </button>
            </div>
            {messageStatus && (
              <p
                role={messageStatus.type === 'error' ? 'alert' : 'status'}
                className={`mt-3 text-sm ${
                  messageStatus.type === 'error'
                    ? 'text-heritage-red'
                    : 'text-tach-amber'
                }`}
              >
                {messageStatus.text}
              </p>
            )}
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-steel mb-3">
            Profiles
          </p>
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between p-4 rounded-xl border border-hairline bg-surface hover:border-heritage-red/60 transition-colors"
            >
              <div>
                <p className="font-display font-semibold text-sm text-charcoal">
                  {s.label}
                </p>
                <p className="font-mono text-xs text-steel">{s.handle}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-graphite group-hover:text-heritage-red group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-16 pt-6 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-steel font-mono">
        <span>
          © {new Date().getFullYear()}{' '}
          <strong className="font-semibold text-charcoal">Prasad</strong> ·
          Karnataka, India
        </span>
        <div className="flex items-center gap-2">
          <span className="h-1 w-10 heritage-stripe rounded-full" />
        </div>
      </div>
    </footer>
  )
}
