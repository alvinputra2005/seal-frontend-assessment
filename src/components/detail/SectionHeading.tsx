interface SectionHeadingProps {
  title: string
}

export default function SectionHeading({
  title,
}: SectionHeadingProps) {
  return (
    <div className="nd-section-heading">
      <span
        className="nd-section-accent"
        aria-hidden="true"
      />

      <h2>{title}</h2>
    </div>
  )
}