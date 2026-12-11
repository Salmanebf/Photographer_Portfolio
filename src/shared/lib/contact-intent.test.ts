import { beforeEach, describe, expect, it, vi } from 'vitest'
import { isFormatKey, onContactRequest, requestContact } from './contact-intent'

describe('contact intent', () => {
  // Node has EventTarget and CustomEvent; the page's window and document are stood in for
  const scrollIntoView = vi.fn()
  beforeEach(() => {
    vi.stubGlobal('window', new EventTarget())
    vi.stubGlobal('document', { getElementById: (id: string) => (id === 'contact' ? { scrollIntoView } : null) })
  })

  it('accepts only the known format keys', () => {
    for (const k of ['company', 'artist', 'family', 'other']) expect(isFormatKey(k)).toBe(true)
    for (const k of ['Company', '', null, 3, 'wedding']) expect(isFormatKey(k)).toBe(false)
  })
  it('tells the contact form which format was chosen, until it stops listening', () => {
    const seen = vi.fn()
    const stop = onContactRequest(seen)
    requestContact('artist')
    expect(seen).toHaveBeenCalledWith('artist')
    expect(scrollIntoView).toHaveBeenCalled()
    stop()
    requestContact('family')
    expect(seen).toHaveBeenCalledTimes(1)
  })
})
