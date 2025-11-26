import MovieGrid from '../components/MovieGrid'

function Home() {
  const styles = {
    container:
      'flex flex-col flex-1 gap-8 w-full text-[var(--color-text)] font-[Poppins]',
    topbar:
      'flex flex-wrap justify-between items-center gap-3 rounded-2xl px-4 py-3 ',
    filterBox:
      'flex items-center justify-center gap-2 px-4 rounded-full w-[90px] h-[40px] sm:h-[48px] shrink-0 text-sm sm:text-base bg-[var(--color-surface)] border border-[var(--color-border)] hover:bg-[var(--color-hover)] transition',
    searchBar:
      'flex items-center px-3 rounded-full flex-1 h-[40px] sm:h-[48px] min-w-[150px] sm:min-w-[200px] bg-[var(--color-surface)] border border-[var(--color-border)] focus-within:border-[var(--color-accent)] transition',
    searchInput:
      'flex-1 px-2 py-1 rounded outline-none appearance-none bg-transparent text-sm sm:text-base text-[var(--color-text)] placeholder-[var(--color-text-muted)]',
    notifProfile: 'flex items-center gap-3 shrink-0',
    notifBtn:
      'flex items-center justify-center rounded-full w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] bg-[var(--color-surface)] border border-[var(--color-border)] hover:text-[var(--color-accent-soft)] transition',
    profileBox:
      'flex items-center px-3 rounded-full w-[120px] sm:w-[150px] h-[40px] sm:h-[48px] bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent-soft)] transition',
    profileText: 'text-sm sm:text-base text-[var(--color-text)]',
    banner:
      'rounded-3xl h-[200px] sm:h-[280px] md:h-[380px] w-full bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-soft)] overflow-hidden relative',
    bannerAccent:
      'absolute inset-0 bg-gradient-to-r from-[var(--color-accent)]/30 via-transparent to-transparent',
  }

  return (
    <div className={styles.container}>
      {/* Topbar */}
      <div className={styles.topbar}>
        {/* Filter */}
        <div className={styles.filterBox}>
          <button className="text-[var(--color-text)] font-medium">All</button>
          <span className="text-[var(--color-text-muted)]">∨</span>
        </div>

        {/* Search bar */}
        <div className={styles.searchBar}>
          <form className="flex w-full" method="GET">
            <input
              type="text"
              id="search"
              placeholder="Search movies..."
              className={styles.searchInput}
            />
            <button
              type="submit"
              className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition"
            >
              🔍
            </button>
          </form>
        </div>

        {/* Notif & Profile */}
        <div className={styles.notifProfile}>
          <div className={styles.notifBtn}>🔔</div>

          <div className={styles.profileBox}>
            <span className="mr-2">img</span>
            <p className={styles.profileText}>Irfan</p>
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className={styles.banner}>
        <div className={styles.bannerAccent}></div>
      </div>

      {/* Movie Grid */}
      <MovieGrid />
    </div>
  )
}

export default Home
