import { type ReactNode, useEffect, useRef, useState } from 'react';
import styles from '../styles.module.css';

export default function HeroMetricGrid({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inline, setInline] = useState(false);

  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;

    // These DataCards have a header, number and trend, with no description.
    const cards = Array.from(grid.children, (card) => ({
      card,
      number: card.children[1],
      trend: card.children[2],
    }));

    const update = () => {
      const singleColumn = !getComputedStyle(grid).gridTemplateColumns.includes(' ');
      setInline(
        singleColumn &&
          cards.every(({ card, number, trend }) => {
            const { paddingLeft, paddingRight, borderLeftWidth, borderRightWidth, columnGap } =
              getComputedStyle(card);
            const available =
              card.getBoundingClientRect().width -
              parseFloat(paddingLeft) -
              parseFloat(paddingRight) -
              parseFloat(borderLeftWidth) -
              parseFloat(borderRightWidth);
            return (
              number.getBoundingClientRect().width +
                trend.getBoundingClientRect().width +
                parseFloat(columnGap) <=
              available
            );
          })
      );
    };

    const observer = new ResizeObserver(update);
    observer.observe(grid);
    for (const { card, number, trend } of cards) {
      observer.observe(card);
      observer.observe(number);
      observer.observe(trend);
    }
    update();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.heroGrid} data-trend-layout={inline ? 'inline' : 'stacked'}>
      {children}
    </div>
  );
}
