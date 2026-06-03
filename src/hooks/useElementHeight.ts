import { useEffect, useState, type RefObject } from 'react'

export function useElementHeight(ref: RefObject<HTMLElement | null>): number | undefined {
  const [height, setHeight] = useState<number | undefined>(undefined)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const update = () => {
      setHeight(element.getBoundingClientRect().height)
    }

    update()

    const observer = new ResizeObserver(update)
    observer.observe(element)

    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [ref])

  return height
}
