import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export function Button({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={cn(
        'rounded-lg bg-sky-600 px-4 py-2 font-medium text-white hover:bg-sky-500',
        className,
      )}
      {...props}
    />
  )
}
