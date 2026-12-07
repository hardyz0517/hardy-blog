import { type ReactNode } from 'react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import MetaFooter from '@site/src/components/Article/MetaFooter';

// The edit link lives in the top-right Actions row.
export default function DocItemFooter(): ReactNode {
  const { metadata } = useDoc();
  const { lastUpdatedAt, tags } = metadata;
  const tagItems = tags.map((t) => ({ to: t.permalink, label: t.label }));

  return <MetaFooter tags={tagItems} lastUpdatedAt={lastUpdatedAt} />;
}
