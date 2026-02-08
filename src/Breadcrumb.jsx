import './Breadcrumb.css'

function HomeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10.5z" />
      <path d="M9 21V12h6v9" />
    </svg>
  )
}

function Separator({ variant }) {
  if (variant === 'slash') {
    return <span className="breadcrumb-separator breadcrumb-separator--slash" aria-hidden="true" />
  }
  if (variant === 'dot') {
    return <span className="breadcrumb-separator breadcrumb-separator--dot" aria-hidden="true" />
  }
  return <span className="breadcrumb-separator breadcrumb-separator--arrow" aria-hidden="true" />
}

export default function Breadcrumb({
  items = [],
  separator = 'arrow',
  maxItems = 0,
  showIcons = false,
}) {
  let displayItems = items

  if (maxItems > 0 && items.length > maxItems) {
    const head = items.slice(0, 1)
    const tail = items.slice(-(maxItems - 1))
    displayItems = [...head, { label: '\u2026', collapsed: true }, ...tail]
  }

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol style={{ display: 'contents', listStyle: 'none', margin: 0, padding: 0 }}>
        {displayItems.map((item, index) => {
          const isFirst = index === 0
          const isLast = index === displayItems.length - 1

          return (
            <li
              key={index}
              className={`breadcrumb-item ${isLast ? 'breadcrumb-item--active' : ''}`}
            >
              {!isFirst && <Separator variant={separator} />}

              {item.collapsed ? (
                <button
                  className="breadcrumb-ellipsis"
                  aria-label="Show hidden breadcrumb items"
                  type="button"
                >
                  <span>{'\u2026'}</span>
                </button>
              ) : (
                <a href={item.href || '#'} aria-current={isLast ? 'page' : undefined}>
                  {showIcons && isFirst && (
                    <span className="breadcrumb-icon" aria-hidden="true">
                      <HomeIcon />
                    </span>
                  )}
                  {item.label}
                </a>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
