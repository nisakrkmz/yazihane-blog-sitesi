// src/components/shared/Card.tsx
import React from 'react'
import clsx from 'clsx'

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  children?: React.ReactNode
}

/**
 * Basit, yeniden kullanılabilir Card wrapper.
 * - className ile ekstra stiller ekleyebilirsin (ör. "p-8")
 * - ...props ile id, role, aria-* veya onClick gibi attribute'leri geçebilirsin
 */
export const Card: React.FC<CardProps> = ({
  children,
  className,
  ...props
}) => {
  const base =
    'bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700'

  return (
    <div className={clsx(base, className)} {...props}>
      {children}
    </div>
  )
}
