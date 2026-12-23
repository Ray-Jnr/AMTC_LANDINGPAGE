import { useState } from 'react'
import background from '../assets/images/bg-enquiry.webp'
import backgroundPhone from '../assets/images/bg-enquiry-phone.webp'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select.jsx'
import { useIsPhone } from '../components/useIsPhone.js'
import { ENQUIRY_ENDPOINT, enquiryRoles } from '../data/content.js'

const fields = [
  { name: 'name', label: 'Full Name', autoComplete: 'name', maxLength: 100, hint: 'Enter your full name', gap: 'mt-[0.375rem]', error: 'Please enter your full name.' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 254, hint: 'you@example.com', error: 'Please enter a valid email address.' },
  { name: 'role', label: 'I am a', hint: 'Select an option', choices: enquiryRoles, error: 'Please tell us who you are, for example a patient or a hotel.' },
  { name: 'message', label: 'How can we help?', multiline: true, maxLength: 3000, hint: 'Tell us about the care you need', error: 'Please tell us how we can help.' },
]

const inputClass =
  'block w-full rounded-[1rem] border bg-white px-[1rem] text-body-xl text-neutral-900 outline-none focus:border-ring focus:ring-1 focus:ring-ring phone:mt-[0.5rem] phone:rounded-[0.75rem] phone:text-body-md phone:placeholder:text-neutral-500'

export default function Enquiry() {
  const isPhone = useIsPhone()
  const [role, setRole] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const found = {}
    for (const { name, error } of fields) {
      if (!data.get(name)?.trim() || !document.getElementById(name).validity.valid) found[name] = error
    }
    setErrors(found)
    setStatus(null)

    const firstInvalid = fields.find(({ name }) => found[name])
    if (firstInvalid) {
      document.getElementById(firstInvalid.name).focus()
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
        /* Sent as plain text because Google Apps Script cannot answer the check browsers make before sending JSON. */
        body: JSON.stringify(Object.fromEntries(data)),
        credentials: 'omit',
        signal: AbortSignal.timeout(30000),
      })
      const result = await response.json()
      if (!result.ok) throw new Error(result.reason)
      form.reset()
      setRole('')
      setStatus({ ok: true, text: 'Thank you. Your enquiry has been sent.' })
    } catch {
      setStatus({ ok: false, text: 'Your enquiry could not be sent. Please try again.' })
    }
  }

  return (
    <section id="enquiry" className="relative min-h-[49.75rem] phone:min-h-0 overflow-hidden">
      <img
        src={background}
        alt=""
        loading="lazy"
        className="absolute -top-[0.375rem] -left-[0.375rem] h-[calc(100%+0.75rem)] w-[calc(100%+0.8125rem)] max-w-none object-cover object-bottom @min-[3000px]:object-[50%_55%] @min-[4500px]:object-[50%_35%] @min-[1441px]:-top-[1.5rem] @min-[1441px]:-left-[1.5rem] @min-[1441px]:h-[calc(100%+3rem)] @min-[1441px]:w-[calc(100%+3rem)] laptop:-top-[1.5rem] laptop:-left-[1.5rem] laptop:h-[calc(100%+3rem)] laptop:w-[calc(100%+3rem)] phone:hidden"
      />
      <img src={backgroundPhone} alt="" loading="lazy" className="absolute inset-0 hidden size-full object-cover phone:block" />
      <div className="absolute inset-0 hidden bg-[#00000069] phone:block" />
      <div className="relative mx-auto flex w-1440 items-start justify-between pt-[7.125rem] pr-96 pb-[5.4375rem] pl-96 tablet:flex-col tablet:gap-[2.5rem] tablet:pt-[4.5rem] tablet:pb-[4.5rem] phone:gap-[2rem] phone:py-[4rem] tablet:gutter">
        <div data-reveal="" className="w-590 tablet:w-full tablet:max-w-[38rem]">
          <h2 className="nudge-px font-display text-display font-semibold text-secondary-50">Exploring medical tourism in Ghana?</h2>
          <p className="mt-[1.75rem] phone:mt-[1rem] phone:nudge-px text-body-xl text-neutral-50">
            Tell us about the healthcare you are looking for, and the AMTC team will point you to the right hospitals and care partners.
          </p>
        </div>

        <form data-reveal="" noValidate onSubmit={handleSubmit} className="flex w-624 tablet:w-full flex-col gap-[1rem] rounded-[2rem] bg-white px-[1.5rem] py-[2rem] phone:rounded-[1.5rem] phone:px-[1.25rem] phone:py-[1.5rem]">
          {fields.map(({ name, label, type = 'text', multiline, choices, hint, gap = 'mt-[0.3125rem]', autoComplete, maxLength }) => {
            const Input = multiline ? 'textarea' : 'input'
            const invalid = Boolean(errors[name])
            const shared = {
              id: name,
              'aria-invalid': invalid,
              'aria-describedby': invalid ? `${name}-error` : undefined,
            }
            return (
              <div key={name}>
                <label htmlFor={name} className="nudge-px block text-body-lg text-neutral-800 phone:top-0 phone:text-label-md phone:font-medium">{label}</label>
                {choices ? (
                  <Select name={name} value={role} onValueChange={setRole} required>
                    <SelectTrigger {...shared} className={`mt-[0.3125rem] h-[3.375rem] rounded-[1rem] text-body-xl phone:mt-[0.5rem] phone:h-[3.25rem] phone:rounded-[0.75rem] phone:text-body-md ${isPhone ? '' : 'border-neutral-300'}`}>
                      <SelectValue placeholder={hint} />
                    </SelectTrigger>
                    <SelectContent>
                      {choices.map((choice) => <SelectItem key={choice} value={choice} className={isPhone ? '' : 'text-body-xl'}>{choice}</SelectItem>)}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    {...shared}
                    name={name}
                    type={multiline ? undefined : type}
                    placeholder={isPhone ? hint : undefined}
                    autoComplete={autoComplete}
                    maxLength={maxLength}
                    required
                    className={`${inputClass} ${gap} ${multiline ? 'h-[7.25rem] resize-none py-[0.625rem] phone:h-[7.5rem] phone:py-[0.75rem]' : 'h-[3.375rem] phone:h-[3.25rem]'} ${invalid ? 'border-primary-600' : 'border-neutral-300 phone:border-neutral-500'}`}
                  />
                )}
                {invalid && <p id={`${name}-error`} className="mt-[0.25rem] text-label-md text-primary-600">{errors[name]}</p>}
              </div>
            )
          })}
          {/* Hidden from people. Bots fill it in, and the script then refuses the message. */}
          <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <div className="mt-[0.5rem] flex items-center justify-end gap-[1rem] phone:mt-0 phone:flex-col-reverse phone:items-stretch phone:gap-0">
            <p role="status" className={`text-label-md phone:not-empty:mt-[0.75rem] ${status?.ok ? 'text-neutral-800' : 'text-primary-600'}`}>{status?.text}</p>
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
