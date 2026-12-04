import { HTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx('rounded-2xl border-[2.5px] border-[#111116] bg-white shadow-card', className)}
      {...props}
    />
  ),
);
Card.displayName = 'Card';

export default Card;
