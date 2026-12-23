import { useState } from 'react'
import background from '../assets/images/bg-enquiry.webp'
import { ENQUIRY_ENDPOINT } from '../data/content.js'

const fields = [
  { name: 'name', label: 'Full Name', autoComplete: 'name', gap: 'mt-[6px]', error: 'Please enter your full name.' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', error: 'Please enter a valid email address.' },
  { name: 'role', label: 'I am a', error: 'Please tell us who you are, for example a patient or a hotel.' },
  { name: 'message', label: 'How can we help?', multiline: true, error: 'Please tell us how we can help.' },
]

const inputClass =
  'block w-full rounded-[16px] border bg-white px-[16px] text-body-xl text-neutral-900 outline-none focus:border-neutral-700 focus:ring-1 focus:ring-neutral-700'

export default function Enquiry() {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const found = {}
    for (const { name, error } of fields) {
      const input = form.elements[name]
      if (!input.value.trim() || !input.validity.valid) found[name] = error
    }
    setErrors(found)
    setStatus(null)

    const firstInvalid = fields.find(({ name }) => found[name])
    if (firstInvalid) {
      form.elements[firstInvalid.name].focus()
      return
    }
    if (!ENQUIRY_ENDPOINT) {
      setStatus({ ok: false, text: 'This form is not connected yet, so your enquiry was not sent.' })
      return
    }

    setStatus({ sending: true, ok: true, text: 'Sending your enquiry…' })
    try {
      const response = await fetch(ENQUIRY_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!response.ok) throw new Error(response.statusText)
      form.reset()
      setStatus({ ok: true, text: 'Thank you. Your enquiry has been sent.' })
    } catch {
      setStatus({ ok: false, text: 'Your enquiry could not be sent. Please try again.' })
    }
  }

  return (
    <section id="enquiry" className="relative min-h-[796px] @min-[1441px]:overflow-hidden">
      <img
        src={background}
        alt=""
        loading="lazy"
        className="absolute -top-[6px] -left-[6px] h-[calc(100%+12px)] w-[calc(100%+13px)] max-w-none object-cover object-bottom @min-[1441px]:-top-[24px] @min-[1441px]:-left-[24px] @min-[1441px]:h-[calc(100%+48px)] @min-[1441px]:w-[calc(100%+48px)]"
      />
      <div className="relative mx-auto flex w-1440 items-start justify-between pt-[114px] pr-96 pb-[87px] pl-96">
        <div className="w-590">
          <h2 className="nudge-px font-display text-display font-semibold text-secondary-50">Exploring medical tourism in Ghana?</h2>
          <p className="mt-[28px] text-body-xl text-neutral-50">
            Tell us about the healthcare you are looking for, and the AMTC team will point you to the right hospitals and care partners.
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit} className="flex w-624 flex-col gap-[16px] rounded-[32px] bg-white px-[24px] py-[32px]">
          {fields.map(({ name, label, type = 'text', multiline, gap = 'mt-[5px]', autoComplete }) => {
            const Input = multiline ? 'textarea' : 'input'
            const invalid = Boolean(errors[name])
            return (
              <div key={name}>
                <label htmlFor={name} className="nudge-px block text-body-lg text-neutral-800">{label}</label>
                <Input
                  id={name}
                  name={name}
                  type={multiline ? undefined : type}
                  autoComplete={autoComplete}
                  required
                  aria-invalid={invalid}
                  aria-describedby={invalid ? `${name}-error` : undefined}
                  className={`${inputClass} ${gap} ${multiline ? 'h-[116px] resize-none py-[10px]' : 'h-[54px]'} ${invalid ? 'border-primary-600' : 'border-neutral-300'}`}
                />
                {invalid && <p id={`${name}-error`} className="mt-[4px] text-label-md text-primary-600">{errors[name]}</p>}
              </div>
            )
          })}
          <div className="mt-[8px] flex items-center justify-end gap-[16px]">
            <p role="status" className={`text-label-md ${status?.ok ? 'text-neutral-800' : 'text-primary-600'}`}>{status?.text}</p>
            <button
              type="submit"
              disabled={status?.sending}
              className="shrink-0 rounded-[8px] bg-primary-600 px-[24px] py-[12px] text-body-md font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
