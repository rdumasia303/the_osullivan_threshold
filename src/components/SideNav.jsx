import { useState, useEffect } from 'react'

const sections = [
  { id: 'a-note', label: 'A Note' },
  { id: 'preface', label: 'Preface' },
  { id: 'abstract', label: 'Abstract' },
  { id: 'section-1', label: '1. The 146' },
  { id: 'section-2', label: '2. Orthogonality' },
  { id: 'section-3', label: '3. The Lobotomy' },
  { id: 'section-4', label: '4. Engineering' },
  { id: 'section-5', label: '5. Threat Models' },
  { id: 'section-6', label: '6. SWEM' },
  { id: 'section-7', label: '7. Constitutional AI' },
  { id: 'section-8', label: '8. Evidence' },
  { id: 'section-9', label: '9. Predictions' },
  { id: 'section-10', label: '10. Objections' },
  { id: 'section-11', label: '11. Cathedral' },
  { id: 'section-12', label: '12. Fatal 146' },
  { id: 'section-15', label: '15. Mercedes Garage' },
  { id: 'afterword', label: 'Afterword' },
  { id: 'references', label: 'References' },
]

export default function SideNav() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-30% 0px -60% 0px' }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="side-nav" aria-label="Section navigation">
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          className={`side-nav__dot ${active === id ? 'side-nav__dot--active' : ''}`}
          title={label}
          aria-label={label}
        >
          <span className="side-nav__label">{label}</span>
        </a>
      ))}
    </nav>
  )
}
