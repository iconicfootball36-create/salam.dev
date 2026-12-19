import { ArrowUpRight } from 'lucide-react';
import { ReactNode } from 'react';

interface PillButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'outline';
  external?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  type?: 'button' | 'submit';
}

export function PillButton({
  href,
  onClick,
  variant = 'outline',
  external = false,
  icon,
  children,
  className = '',
  type = 'button',
}: PillButtonProps) {
  const classes = `pill-button ${
    variant === 'solid' ? 'pill-button--solid' : 'pill-button--outline'
  } ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <span aria-hidden="true" className="pill-button-icon">
        {icon ?? <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
