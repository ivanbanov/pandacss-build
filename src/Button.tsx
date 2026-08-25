import type { ReactNode } from 'react'
import { cva } from '../styled-system/css'

const button = cva({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'md',
    fontWeight: 'semibold',
    cursor: 'pointer',
    letterSpacing: '0.02em',
  },
  variants: {
    visual: {
      solid: { bg: 'blue.600', color: 'white', borderWidth: '0' },
      outline: {
        bg: 'transparent',
        color: 'blue.600',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'blue.600',
      },
    },
    size: {
      sm: { paddingInline: '3', height: '8', fontSize: 'sm' },
      lg: { paddingInline: '6', height: '12', fontSize: 'lg' },
    },
  },
  defaultVariants: {
    visual: 'solid',
    size: 'sm',
  },
})

type ButtonProps = {
  children: ReactNode
  visual?: 'solid' | 'outline'
  size?: 'sm' | 'lg'
}

export function Button({ children, visual, size }: ButtonProps) {
  return <button className={button({ visual, size })}>{children}</button>
}
