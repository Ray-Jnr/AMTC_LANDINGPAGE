import Button from '../components/Button.jsx'

export default function Hero() {
  return (
    <section className="min-h-613 bg-neutral-950 pt-113 pb-113">
      <div className="mx-auto flex w-1440 translate-x-[0.5px] flex-col items-center text-center">
        <h1 className="nudge-px w-795 font-display text-display font-semibold text-secondary-50">
          World class care, coordinated across Ghana
        </h1>
        <p className="mt-[24px] w-[564px] text-body-xl text-neutral-50">
          We connect hospitals, hotels and travel partners, so visitors can find planned care in Ghana with support all the way.
        </p>
        <div className="mt-[41px] flex items-center gap-[16px]">
          <Button target="enquiry">Start an enquiry</Button>
          <Button target="enquiry" variant="outline">Become a partner</Button>
        </div>
      </div>
    </section>
  )
}
