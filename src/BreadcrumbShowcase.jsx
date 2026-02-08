import Breadcrumb from './Breadcrumb'

const items2 = [
  { label: 'Text', href: '#' },
  { label: 'Text', href: '#' },
]

const items3 = [
  { label: 'Text', href: '#' },
  { label: 'Text', href: '#' },
  { label: 'Text', href: '#' },
]

const items4 = [
  { label: 'Text', href: '#' },
  { label: 'Text', href: '#' },
  { label: 'Text', href: '#' },
  { label: 'Text', href: '#' },
]

const items5 = [
  { label: 'Text', href: '#' },
  { label: 'Text', href: '#' },
  { label: 'Text', href: '#' },
  { label: 'Text', href: '#' },
  { label: 'Text', href: '#' },
]

function Section({ title, children }) {
  return (
    <div className="breadcrumb-showcase-section">
      <h3>{title}</h3>
      {children}
    </div>
  )
}

function Divider({ dark }) {
  return <hr className={`breadcrumb-showcase-divider${dark ? ' breadcrumb-showcase-divider--dark' : ''}`} />
}

function VariantGroup({ separator, showIcons, dark }) {
  const groupClass = `breadcrumb-showcase-group${dark ? ' breadcrumb-showcase-group--dark' : ''}`
  return (
    <div className={groupClass}>
      {/* Arrow variant */}
      <Breadcrumb items={items2} separator="arrow" showIcons={showIcons} />
      <Breadcrumb items={items3} separator="arrow" showIcons={showIcons} />
      <Breadcrumb items={items4} separator="arrow" showIcons={showIcons} />
      <Breadcrumb items={items5} separator="arrow" maxItems={4} showIcons={showIcons} />

      <Divider dark={dark} />

      {/* With icons */}
      <Breadcrumb items={items2} separator="arrow" showIcons />
      <Breadcrumb items={items3} separator="arrow" showIcons />
      <Breadcrumb items={items4} separator="arrow" showIcons />
      <Breadcrumb items={items5} separator="arrow" maxItems={4} showIcons />

      <Divider dark={dark} />

      {/* Slash variant */}
      <Breadcrumb items={items2} separator="slash" showIcons={showIcons} />
      <Breadcrumb items={items3} separator="slash" showIcons={showIcons} />
      <Breadcrumb items={items4} separator="slash" showIcons={showIcons} />
      <Breadcrumb items={items5} separator="slash" maxItems={4} showIcons={showIcons} />

      <Divider dark={dark} />

      {/* Dot variant */}
      <Breadcrumb items={items2} separator="dot" />
      <Breadcrumb items={items3} separator="dot" />
      <Breadcrumb items={items4} separator="dot" />
      <Breadcrumb items={items5} separator="dot" maxItems={4} />
    </div>
  )
}

export default function BreadcrumbShowcase() {
  return (
    <div className="breadcrumb-showcase">
      <Section title="Light">
        <VariantGroup />
      </Section>

      <Section title="Dark">
        <VariantGroup dark />
      </Section>
    </div>
  )
}
