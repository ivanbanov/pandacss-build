import type { ButtonHTMLAttributes } from 'react'
import { cva, type RecipeVariantProps } from '../styled-system/css'

const button = cva({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'md',
    fontWeight: 'semibold',
    cursor: 'pointer',
    borderWidth: '1px',
    borderStyle: 'solid',
  },
  variants: {
    visual: {
      solid: {
        backgroundColor: '#5b21b6',
        color: 'white',
        borderColor: '#5b21b6',
      },
      outline: {
        backgroundColor: 'transparent',
        color: '#5b21b6',
        borderColor: '#5b21b6',
      },
    },
    size: {
      sm: { paddingX: '3', paddingY: '1', fontSize: 'sm' },
      lg: { paddingX: '6', paddingY: '3', fontSize: 'lg' },
    },
  },
  defaultVariants: {
    visual: 'solid',
    size: 'sm',
  },
})

type ButtonVariants = RecipeVariantProps<typeof button>

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonVariants

export function Button({ visual, size, ...props }: ButtonProps) {
  return <button className={button({ visual, size })} {...props} />
}
