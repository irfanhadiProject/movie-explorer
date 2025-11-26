function Navbar() {
  const styles = {
    sidebar:
      'hidden lg:flex flex-col justify-between w-[250px] shrink-0 rounded-3xl p-6 bg-[var(--color-surface)] text-[var(--color-text)] shadow-[var(--shadow-soft)] border border-[var(--color-border)]',
    logo: 'font-bold text-xl mb-6 text-[var(--color-accent)] tracking-wide',
    navList: 'flex flex-col gap-3',
    navItem:
      'cursor-pointer text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors duration-200',
    nowPlaying:
      'rounded-2xl p-4 mt-8 bg-[var(--color-bg)] border border-[var(--color-border)] shadow-inner',
    nowPlayingItem: 'flex items-center gap-3',
    avatar:
      'w-10 h-10 rounded-full bg-[var(--color-border)] flex-shrink-0 shadow-[0_0_10px_rgba(0,0,0,0.3)]',
    npTitle: 'text-sm font-semibold text-[var(--color-text)]',
    npEpisode: 'text-xs text-[var(--color-text-muted)]',
    playBtn:
      'text-xs font-semibold bg-[var(--color-accent)] hover:bg-[var(--color-accent-soft)] text-black px-3 py-1 rounded-full shadow transition-all duration-200',
    topbarMobile:
      'flex lg:hidden items-center justify-between rounded-3xl px-5 py-3 mb-5 bg-[var(--color-surface)] text-[var(--color-text)] shadow-[var(--shadow-soft)] border border-[var(--color-border)]',
    topbarLogo:
      'font-bold text-lg text-[var(--color-accent)] tracking-wide drop-shadow-sm',
    topbarIcons: 'flex items-center gap-4',
    iconBtn:
      'text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors duration-200',
  }

  return (
    <>
      {/* Sidebar for desktop */}
      <aside className={styles.sidebar}>
        <div>
          <p className={styles.logo}>🎬 Movie</p>
          <nav className={styles.navList}>
            <li className={styles.navItem}>Home</li>
            <li className={styles.navItem}>Explore</li>
            <li className={styles.navItem}>Favorites</li>
          </nav>
        </div>

        <div className={styles.nowPlaying}>
          <ul>
            <li className={styles.nowPlayingItem}>
              <p className={styles.avatar}></p>
              <div className="flex-1">
                <h3 className={styles.npTitle}>Inception</h3>
                <p className={styles.npEpisode}>Sci-Fi · 2010</p>
              </div>
              <button className={styles.playBtn}>▶</button>
            </li>
          </ul>
        </div>
      </aside>

      {/* Topbar for mobile */}
      <div className={styles.topbarMobile}>
        <p className={styles.topbarLogo}>🎬 Movie</p>
        <div className={styles.topbarIcons}>
          <button className={styles.iconBtn}>🏠</button>
          <button className={styles.iconBtn}>🔍</button>
          <button className={styles.iconBtn}>⭐</button>
        </div>
      </div>
    </>
  )
}

export default Navbar
