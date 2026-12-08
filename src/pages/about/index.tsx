import type { ComponentType } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Card from '@lailai0916/ui/Card';
import { PageContent, PageHeader, PageTitle } from '@lailai0916/ui/Page';
import { localizeText, siteProfile } from '@site/src/data/profile';
import AboutContentZhHans from './_content.mdx';
import AboutContentEn from './_content.en.mdx';

const TITLE = translate({ id: 'pages.about.title', message: 'About' });
const DESCRIPTION = translate({
  id: 'pages.about.description',
  message: 'A short introduction to this site and its content.',
});

type AboutContentProps = {
  bio: string;
  repositoryUrl: string;
  components: { a: typeof Link };
};

export default function About() {
  const { i18n } = useDocusaurusContext();
  const locale = i18n.currentLocale;
  const AboutContent = (
    locale === 'en' ? AboutContentEn : AboutContentZhHans
  ) as ComponentType<AboutContentProps>;
  const bio = localizeText(siteProfile.bio, locale).replaceAll(
    '{name}',
    () => siteProfile.displayName
  );

  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <PageHeader>
        <PageTitle title={TITLE} description={DESCRIPTION} />
      </PageHeader>
      <PageContent className="site-page-content">
        <Card padding="1.25rem">
          <AboutContent
            bio={bio}
            repositoryUrl={siteProfile.repositoryUrl}
            components={{ a: Link }}
          />
        </Card>
      </PageContent>
    </Layout>
  );
}
