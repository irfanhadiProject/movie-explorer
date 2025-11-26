import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'

function MoviePlaceholderGrid() {
  const scrollRef = useRef(null)

  const scroll = (direction) => {
    const container = scrollRef.current
    const scrollAmount = 220 * 4
    if (direction === 'left') {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
    } else {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  const styles = {
    wrapper: 'relative w-full max-w-5xl mx-auto',
    scrollBtn:
      'absolute top-1/2 -translate-y-1/2 bg-[var(--color-surface)]/80 hover:bg-[var(--color-accent)] text-[var(--color-text)] hover:text-black rounded-full p-2 shadow-lg z-10 transition duration-300',
    grid: `
      flex overflow-x-auto gap-4 px-10 py-4 scroll-smooth no-scrollbar 
      from-[var(--color-bg)] to-[var(--color-surface)]
      rounded-3xl
    `,
    card: `
      min-w-[150px] sm:min-w-[200px] 
      h-[220px] sm:h-[300px] 
      rounded-xl flex-shrink-0
      bg-[var(--color-surface)]
      border border-[var(--color-border)] 
      shadow-[0_4px_15px_rgba(0,0,0,0.35)]
      hover:scale-[1.05] hover:shadow-[0_6px_25px_rgba(0,0,0,0.55)]
      hover:border-[var(--color-accent)]
      transition-transform duration-300
    `,
  }

  return (
    <div className={styles.wrapper}>
      {/* Left arrow button*/}
      <button
        onClick={() => scroll('left')}
        className={`${styles.scrollBtn} left-2`}
        aria-label="Scroll left"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Grid scrollable */}
      <div ref={scrollRef} className={styles.grid}>
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className={styles.card}></div>
        ))}
      </div>

      {/* Right arrow button */}
      <button
        onClick={() => scroll('right')}
        className={`${styles.scrollBtn} right-2`}
        aria-label="Scroll right"
      >
        <ChevronRight size={22} />
      </button>
    </div>
  )
}

export default MoviePlaceholderGrid
