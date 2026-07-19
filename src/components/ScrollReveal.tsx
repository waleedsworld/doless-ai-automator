import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay in milliseconds applied once the element enters the viewport. */
  delay?: number;
  /** Render as a different element (defaults to div). */
  as?: keyof JSX.IntrinsicElements;
}

/**
 * Fades + lifts its children into view the first time they scroll into the
 * viewport. Honors prefers-reduced-motion via the `.reveal` utility, and
 * degrades gracefully (content stays visible) if IntersectionObserver is
 * unavailable.
 */
export const ScrollReveal = ({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: ScrollRevealProps) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Component = Tag as unknown as React.ElementType;

  return (
    <Component
      ref={ref as never}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn("reveal", visible && "is-visible", className)}
    >
      {children}
    </Component>
  );
};

export default ScrollReveal;
