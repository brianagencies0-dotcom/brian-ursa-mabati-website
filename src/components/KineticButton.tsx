import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface BaseProps {
  label: string;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  className?: string;
  ariaLabel?: string;
}

type AnchorProps = BaseProps & {
  href: string;
  external?: boolean;
  to?: never;
  onClick?: never;
};

type RouterLinkProps = BaseProps & {
  to: string;
  href?: never;
  external?: never;
  onClick?: never;
};

type ButtonProps = BaseProps & {
  onClick: () => void;
  type?: 'button' | 'submit';
  to?: never;
  href?: never;
  external?: never;
};

export type KineticButtonProps = AnchorProps | RouterLinkProps | ButtonProps;

function Inner({
  label,
  icon,
  trailingIcon,
}: {
  label: string;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
}) {
  return (
    <>
      {icon && <span className="shrink-0 flex items-center">{icon}</span>}
      <span className="kinetic-label">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
      {trailingIcon && (
        <span className="shrink-0 flex items-center transition-transform duration-300 group-hover:translate-x-0.5">
          {trailingIcon}
        </span>
      )}
    </>
  );
}

/**
 * Kinetic rolling-text button inspired by trans-cendance.vercel.app.
 * Preserves native <a>, <Link>, and <button> semantics.
 */
export function KineticButton(props: KineticButtonProps) {
  const shared = `group inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200 ${
    props.className ?? ''
  }`;

  if ('href' in props && typeof props.href === 'string') {
    return (
      <a
        href={props.href}
        aria-label={props.ariaLabel}
        target={props.external ? '_blank' : undefined}
        rel={props.external ? 'noopener noreferrer' : undefined}
        className={shared}
      >
        <Inner
          label={props.label}
          icon={props.icon}
          trailingIcon={props.trailingIcon}
        />
      </a>
    );
  }

  if ('to' in props && typeof props.to === 'string') {
    return (
      <Link to={props.to} aria-label={props.ariaLabel} className={shared}>
        <Inner
          label={props.label}
          icon={props.icon}
          trailingIcon={props.trailingIcon}
        />
      </Link>
    );
  }

  if ('onClick' in props) {
    return (
      <button
        type={props.type ?? 'button'}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        className={shared}
      >
        <Inner
          label={props.label}
          icon={props.icon}
          trailingIcon={props.trailingIcon}
        />
      </button>
    );
  }

  return null;
}
