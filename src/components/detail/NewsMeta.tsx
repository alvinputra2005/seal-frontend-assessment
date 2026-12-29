interface NewsMetaProps {
  category?: string
  publishedAt: string
  compact?: boolean
}

export default function NewsMeta({
  category,
  publishedAt,
  compact = false,
}: NewsMetaProps) {
  return (
    <div
      className={`nd-meta ${
        compact ? 'nd-meta-compact' : ''
      }`}
    >
      {category && (
        <>
          <span className="nd-meta-category">
            {category}
          </span>

          <span
            className="nd-meta-dot"
            aria-hidden="true"
          />
        </>
      )}

      <span className="nd-meta-date">
        {publishedAt}
      </span>
    </div>
  )
}