import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Icon from '@lailai0916/ui/Icon';
import Badge from '@lailai0916/ui/Badge';
import { useVisitorTimeZone } from '@site/src/hooks/useVisitorTimeZone';
import { formatLocalDate } from '@site/src/utils/dateTime';
import styles from './styles.module.css';
import shared from '../styles.module.css';

interface MetaFooterProps {
  tags: { to: string; label: string }[];
  lastUpdatedAt?: number | string | null;
}

export default function MetaFooter({ tags, lastUpdatedAt }: MetaFooterProps) {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const timeZone = useVisitorTimeZone();

  const hasTags = tags.length > 0;
  const hasUpdated = lastUpdatedAt != null;
  if (!hasTags && !hasUpdated) return null;

  return (
    <footer className={styles.footer}>
      <div className={styles.meta}>
        {hasTags && (
          <div className={styles.tagList}>
            {tags.map((tag) => (
              <Link key={tag.to} to={tag.to} className={styles.tagChipLink}>
                <Badge hoverable className={styles.tagChip}>
                  {tag.label}
                </Badge>
              </Link>
            ))}
          </div>
        )}
        {hasUpdated && (
          <div className={styles.metaEnd}>
            {hasUpdated && (
              <span className={shared.metaItem}>
                <Icon icon="lucide:history" width={14} height={14} />
                <time dateTime={new Date(lastUpdatedAt!).toISOString()}>
                  {translate(
                    {
                      id: 'components.article.lastUpdated',
                      message: 'Last updated on {date}',
                    },
                    {
                      date: formatLocalDate(lastUpdatedAt!, currentLocale, timeZone),
                    }
                  )}
                </time>
              </span>
            )}
          </div>
        )}
      </div>
    </footer>
  );
}
