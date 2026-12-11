import clsx from 'clsx';
import HomeIcon from 'lucide-static/icons/house.svg';
import ChevronRightIcon from 'lucide-static/icons/chevron-right.svg';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import { useHomePageRoute } from '@docusaurus/theme-common/internal';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

type Breadcrumb = { label: string; href?: string };

export default function Breadcrumbs({
  items,
  className,
}: {
  items: readonly Breadcrumb[];
  className?: string;
}) {
  const homePageRoute = useHomePageRoute();
  const homeHref = useBaseUrl('/');

  return (
    <nav
      className={clsx(styles.breadcrumbsContainer, className)}
      aria-label={translate({
        id: 'components.article.breadcrumbs.ariaLabel',
        message: 'Breadcrumbs',
      })}
    >
      <ol className={styles.breadcrumbs}>
        {homePageRoute && (
          <li className={styles.homeItem}>
            <Link
              href={homeHref}
              className={styles.homeLink}
              data-lk-icon-button="sm"
              aria-label={translate({
                id: 'components.article.breadcrumbs.home',
                message: 'Home page',
              })}
            >
              <HomeIcon width="1.0625rem" height="1.0625rem" aria-hidden="true" />
            </Link>
          </li>
        )}
        {items.map(({ label, href }, index) => {
          const current = index === items.length - 1;
          return (
            <li
              key={index}
              className={clsx(styles.item, current && styles.closest)}
              aria-current={current ? 'page' : undefined}
            >
              {(homePageRoute || index > 0) && (
                <ChevronRightIcon
                  width="0.875rem"
                  height="0.875rem"
                  className={styles.separator}
                  aria-hidden="true"
                />
              )}
              {!current && href ? (
                <Link href={href} className={styles.link}>
                  {label}
                </Link>
              ) : (
                <span className={styles.unlinked}>{label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
