// Dark paper-fold header in the spirit of the Google Sites theme, drawn from scratch.
export default function Banner({ title, tall }) {
  return (
    <section className={tall ? 'banner tall' : 'banner'}>
      <svg viewBox="0 0 1530 520" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
        <defs>
          <filter id="fold" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="0" stdDeviation="9" floodColor="#000" floodOpacity=".45" />
          </filter>
        </defs>
        <rect width="1530" height="520" fill="#38393a" />
        <polygon points="-60,-40 250,-40 570,520 -60,520" fill="#2f3031" filter="url(#fold)" />
        <polygon points="-60,40 215,520 -60,520" fill="#292a2b" filter="url(#fold)" />
        <polygon points="545,-40 1330,-40 1005,560 200,560" fill="#393a3b" filter="url(#fold)" />
        <polygon points="1320,-40 1600,-40 1600,560 990,560" fill="#3e4344" filter="url(#fold)" />
        <polygon points="1600,300 1600,560 1455,560" fill="#363a3b" filter="url(#fold)" />
      </svg>
      <h1>{title}</h1>
    </section>
  )
}
