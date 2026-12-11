import type { ReactNode } from 'react';
import { ThemeClassNames } from '@docusaurus/theme-common';
import { useSidebarBreadcrumbs } from '@docusaurus/plugin-content-docs/client';
import Breadcrumbs from '@site/src/components/Article/Breadcrumbs';
import DocBreadcrumbsStructuredData from '@theme/DocBreadcrumbs/StructuredData';

export default function DocBreadcrumbs(): ReactNode {
  const breadcrumbs = useSidebarBreadcrumbs();
  if (!breadcrumbs) return null;

  return (
    <>
      <DocBreadcrumbsStructuredData breadcrumbs={breadcrumbs} />
      <Breadcrumbs
        className={ThemeClassNames.docs.docBreadcrumbs}
        items={breadcrumbs.map((item) => ({
          label: item.label,
          href: item.type === 'category' && item.linkUnlisted ? undefined : item.href,
        }))}
      />
    </>
  );
}
