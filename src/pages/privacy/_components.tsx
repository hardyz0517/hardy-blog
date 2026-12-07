import type { ReactNode } from 'react';
import Layout from '@theme/Layout';
import { translate } from '@docusaurus/Translate';
import { PageContent, PageHeader, PageTitle } from '@lailai0916/ui/Page';

const TITLE = translate({ id: 'pages.privacy.title', message: 'Privacy' });
const DESCRIPTION = translate({
  id: 'pages.privacy.description',
  message: 'How this site handles browser preferences and search.',
});

export function PrivacyPage({ children }: { children: ReactNode }) {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <PageHeader>
        <PageTitle title={TITLE} description={DESCRIPTION} />
      </PageHeader>
      <PageContent className="site-page-content">
        <article className="markdown">{children}</article>
      </PageContent>
    </Layout>
  );
}
