interface BrandBadgeProps {
  name: string
}

function BrandBadge({ name }: BrandBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-cyan-600/30 bg-cyan-50 px-4 py-1.5 text-sm font-semibold tracking-wide text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-950/60 dark:text-cyan-200">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
      {name}
    </span>
  )
}

export default BrandBadge
