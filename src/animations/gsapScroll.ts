import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initSectionParallax(
  selector: string,
  options?: { y?: number; scrub?: number }
) {
  const { y = 60, scrub = 1 } = options ?? {}

  gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
    gsap.fromTo(
      el,
      { y: y * 0.5 },
      {
        y: -y * 0.5,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub,
        },
      }
    )
  })
}

export function initTextReveal(selector: string) {
  gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    })
  })
}

export function refreshScrollTriggers() {
  ScrollTrigger.refresh()
}
