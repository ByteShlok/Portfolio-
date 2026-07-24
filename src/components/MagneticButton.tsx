import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

type Props = {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: 'button' | 'a';
  href?: string;
  onClick?: (e?: React.MouseEvent) => void;
  cursor?: string;
  ariaLabel?: string;
  download?: boolean;
  target?: string;
  rel?: string;
};

export default function MagneticButton({
  children,
  className = '',
  strength = 0.4,
  as = 'button',
  href,
  onClick,
  cursor,
  ariaLabel,
  download,
  target,
  rel,
}: Props) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: x * strength, y: y * strength });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const commonProps = {
    ref: ref as never,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    'data-cursor': cursor,
    'aria-label': ariaLabel,
    className,
  };

  return (
    <motion.div
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.4 }}
      className="inline-block"
    >
      {as === 'a' ? (
        <a
          href={href}
          onClick={onClick}
          download={download}
          target={target}
          rel={rel}
          {...commonProps}
        >
          {children}
        </a>
      ) : (
        <button type="button" onClick={onClick} {...commonProps}>
          {children}
        </button>
      )}
    </motion.div>
  );
}
