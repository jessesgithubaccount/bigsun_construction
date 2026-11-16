import useInView from '../hooks/useInView.js';
import useParallax from '../hooks/useParallax.js';

/* variant "reveal": fade up, class "in" (threshold .2)
   variant "rv": staggered fade up, class "in-view", with --d delay */
export default function Reveal({
  as: Tag = 'div',
  variant = 'reveal',
  delay,
  parallax = null,
  className = '',
  style,
  children,
  ...rest
}) {
  const isRv = variant === 'rv';
  const [ref, seen] = useInView(
    isRv ? { threshold: 0.25, rootMargin: '0px 0px -6% 0px' } : { threshold: 0.2 }
  );
  useParallax(ref, parallax);
  const on = seen ? (isRv ? ' in-view' : ' in') : '';
  const st = isRv && delay != null ? { ...style, '--d': delay + 's' } : style;
  return (
    <Tag ref={ref} className={`${variant} ${className}${on}`.trim()} style={st} {...rest}>
      {children}
    </Tag>
  );
}
