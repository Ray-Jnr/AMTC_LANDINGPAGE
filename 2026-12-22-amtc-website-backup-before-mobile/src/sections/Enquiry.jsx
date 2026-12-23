import { useState } from 'react'
import background from '../assets/images/bg-enquiry.webp'
import { ENQUIRY_ENDPOINT } from '../data/content.js'

const fields = [
  { name: 'name', label: 'Full Name', autoComplete: 'name', gap: 'mt-[0.375rem]', error: 'Please enter your full name.' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', error: 'Please enter a valid email address.' },
  { name: 'role', label: 'I am a', error: 'Please tell us who you are, for example a patient or a hotel.' },
  { name: 'message', label: 'How can we help?', multiline: true, error: 'Please tell us how we can help.' },
]

const inputClass =
  'block w-full rounded-[1rem] border bg-white px-[1rem] text-body-xl text-neutral-900 outline-none focus:border-neutral-700 focus:ring-1 focus:ring-neutral-700'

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
    <section id="enquiry" className="relative min-h-[49.75rem] overflow-hidden">
      <img
        src={background}
        alt=""
        loading="lazy"
        className="absolute -top-[0.375rem] -left-[0.375rem] h-[calc(100%+0.75rem)] w-[calc(100%+0.8125rem)] max-w-none object-cover object-bottom @min-[3000px]:object-[50%_55%] @min-[4500px]:object-[50%_35%] @min-[1441px]:-top-[1.5rem] @min-[1441px]:-left-[1.5rem] @min-[1441px]:h-[calc(100%+3rem)] @min-[1441px]:w-[calc(100%+3rem)] laptop:-top-[1.5rem] laptop:-left-[1.5rem] laptop:h-[calc(100%+3rem)] laptop:w-[calc(100%+3rem)]"
      />
      <div className="relative mx-auto flex w-1440 items-start justify-between pt-[7.125rem] pr-96 pb-[5.4375rem] pl-96 tablet:flex-col tablet:gap-[2.5rem] tablet:pt-[4.5rem] tablet:pb-[4.5rem] tablet:gutter">
        <div className="w-590 tablet:w-full tablet:max-w-[38rem]">
          <h2 className="nudge-px font-display text-display font-semibold text-secondary-50">Exploring medical tourism in Ghana?</h2>
          <p className="mt-[1.75rem] text-body-xl text-neutral-50">
            Tell us about the healthcare you are looking for, and the AMTC team will point you to the right hospitals and care partners.
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit} className="flex w-624 tablet:w-full flex-col gap-[1rem] rounded-[2rem] bg-white px-[1.5rem] py-[2rem]">
          {fields.map(({ name, label, type = 'text', multiline, gap = 'mt-[0.3125rem]', autoComplete }) => {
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
                  className={`${inputClass} ${gap} ${multiline ? 'h-[7.25rem] resize-none py-[0.625rem]' : 'h-[3.375rem]'} ${invalid ? 'border-primary-600' : 'border-neutral-300'}`}
                />
                {invalid && <p id={`${name}-error`} className="mt-[0.25rem] text-label-md text-primary-600">{errors[name]}</p>}
              </div>
            )
          })}
          <div className="mt-[0.5rem] flex items-center justify-end gap-[1rem]">
            <p role="status" className={`text-label-md ${status?.ok ? 'text-neutral-800' : 'text-primary-600'}`}>{status?.text}</p>
            <button
              type="submit"
              disabled={status?.sending}
              className="shrink-0 rounded-[0.5rem] bg-primary-600 px-[1.5rem] py-[0.75rem] text-body-md font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
