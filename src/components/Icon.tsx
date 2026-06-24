import type { SVGProps } from 'react'

export type IconName =
  | 'chat' | 'cal' | 'calcheck' | 'repeat' | 'card' | 'pos' | 'trend' | 'clock'
  | 'coins' | 'board' | 'crown' | 'heart' | 'scissors' | 'dumbbell' | 'paw'
  | 'cap' | 'case' | 'mail' | 'phone' | 'wa' | 'check' | 'checkc' | 'arrow-l'
  | 'arrow-r' | 'arrow-ur' | 'plus' | 'x' | 'menu' | 'star' | 'bolt' | 'spark'
  | 'ig' | 'fb' | 'li'

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName
}

/** Renders a sprite symbol. Always carries `.icon` so it inherits currentColor. */
export default function Icon({ name, className, ...rest }: IconProps) {
  return (
    <svg className={className ? `icon ${className}` : 'icon'} aria-hidden="true" {...rest}>
      <use href={`#i-${name}`} />
    </svg>
  )
}
