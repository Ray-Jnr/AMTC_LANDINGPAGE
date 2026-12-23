import Button from '../components/Button.jsx'

export default function Hero() {
  return (
    <section className="min-h-613 bg-neutral-950 pt-113 pb-113 tablet:py-[6rem] phone:min-h-0 phone:py-[5rem]">
      <div className="mx-auto flex w-1440 tablet:gutter translate-x-[0.03125rem] phone:translate-x-0 flex-col items-center text-center">
        <h1 data-reveal="" className="nudge-px phone:top-0 w-795 max-w-full font-display tablet:w-[48rem] tablet:text-[3.25rem] compact:text-[2.5rem] phone:text-[2.25rem] text-display font-semibold text-secondary-50">
          World class care, coordinated across Ghana
        </h1>
        <p data-reveal="" className="mt-[1.5rem] phone:mt-[1rem] w-[35.25rem] max-w-full phone:nudge-px text-body-xl text-neutral-50">
          We connect hospitals, hotels and travel partners, so visitors can find planned care in Ghana with support all the way.
        </p>
        <div data-reveal="" className="mt-[2.5625rem] flex items-center gap-[1rem] phone:mt-[2rem] phone:w-full phone:flex-col phone:gap-[0.75rem]">
          <Button target="enquiry">Start an enquiry</Button>
          <Button target="enquiry" variant="outline">Become a partner</Button>
        </div>
      </div>
    </section>
  )
}
