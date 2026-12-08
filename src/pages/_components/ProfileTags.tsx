import { useEffect, useRef, useState } from 'react';
import Badge from '@lailai0916/ui/Badge';
import styles from '../styles.module.css';

type ProfileTag = { label: string; icon: string };

function packTags(widths: number[], capacity: number, gap: number) {
  // Keep the exhaustive layout search bounded for custom tag lists.
  if (widths.length > 7) return widths.map((_, index) => index);

  let bestOrder: number[] = [];
  let bestRows = Infinity;
  let bestInversions = Infinity;
  const order: number[] = [];
  const used = widths.map(() => false);

  // For a fixed order, filling each row to the first break minimizes row count.
  function search(rows: number, rowWidth: number, inversions: number) {
    if (rows > bestRows || (rows === bestRows && inversions >= bestInversions)) return;

    if (order.length === widths.length) {
      bestOrder = [...order];
      bestRows = rows;
      bestInversions = inversions;
      return;
    }

    for (let i = 0; i < widths.length; i++) {
      if (used[i]) continue;
      const nextWidth = rowWidth + gap + widths[i];
      const wraps = rows === 0 || nextWidth > capacity;
      const nextInversions = order.reduce((count, j) => count + Number(j > i), inversions);

      used[i] = true;
      order.push(i);
      search(rows + Number(wraps), wraps ? widths[i] : nextWidth, nextInversions);
      order.pop();
      used[i] = false;
    }
  }

  search(0, 0, 0);
  return bestOrder;
}

export default function ProfileTags({ tags }: { tags: ProfileTag[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const gapRef = useRef<HTMLSpanElement>(null);
  const [order, setOrder] = useState<number[]>([]);

  useEffect(() => {
    const container = ref.current;
    const gapProbe = gapRef.current;
    if (!container || !gapProbe) return;

    const badges = Array.from(container.querySelectorAll('[data-tag-index]')).sort(
      (a, b) => Number(a.getAttribute('data-tag-index')) - Number(b.getAttribute('data-tag-index'))
    );
    const update = () => {
      const capacity = container.getBoundingClientRect().width;
      if (!capacity) return;

      const widths = badges.map((badge) => badge.getBoundingClientRect().width);
      // Use the rendered gap so fractional CSS lengths match the flex layout.
      const gap = gapProbe.getBoundingClientRect().width;
      const next = packTags(widths, capacity, gap);
      setOrder((prev) => (next.every((value, i) => value === prev[i]) ? prev : next));
    };

    const observer = new ResizeObserver(update);
    observer.observe(container);
    observer.observe(gapProbe);
    badges.forEach((badge) => observer.observe(badge, { box: 'border-box' }));
    update();
    return () => observer.disconnect();
  }, [tags.length]);

  const indices = order.length === tags.length ? order : tags.map((_, index) => index);
  return (
    <div ref={ref} className={styles.profileTags}>
      <span ref={gapRef} className={styles.profileTagGap} aria-hidden="true" />
      {indices.map((index) => (
        <Badge key={index} data-tag-index={index} icon={tags[index].icon}>
          {tags[index].label}
        </Badge>
      ))}
    </div>
  );
}
