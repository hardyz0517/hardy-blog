import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import Card from '@lailai0916/ui/Card';
import { PageContent, PageHeader, PageTitle } from '@lailai0916/ui/Page';
import { siteProfile } from '@site/src/data/profile';

const TITLE = translate({ id: 'pages.about.title', message: 'About' });
const DESCRIPTION = translate({
  id: 'pages.about.description',
  message: 'A short introduction to this site and its content.',
});

export default function About() {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <PageHeader>
        <PageTitle title={TITLE} description={DESCRIPTION} />
      </PageHeader>
      <PageContent className="site-page-content">
        <Card padding="1.25rem">
          <p>
            {translate(
              {
                id: 'pages.about.introduction',
                message:
                  '{name} uses this site to publish OI solutions, algorithm articles, notes, project documentation, and personal writing.',
              },
              { name: siteProfile.displayName }
            )}
          </p>
          <p>
            {translate({
              id: 'pages.about.source',
              message: 'The site is built with Docusaurus and published through GitHub Pages.',
            })}{' '}
            <a href={siteProfile.repositoryUrl}>
              {translate({
                id: 'pages.about.repository',
                message: 'View the source repository',
              })}
            </a>
          </p>
          <ul>
            <li>
              <Link to="/docs/contest">
                {translate({ id: 'pages.about.contest', message: 'Contest' })}
              </Link>
            </li>
            <li>
              <Link to="/docs/note">
                {translate({ id: 'pages.about.notes', message: 'Notes' })}
              </Link>
            </li>
            <li>
              <Link to="/docs/project">
                {translate({ id: 'pages.about.projects', message: 'Projects' })}
              </Link>
            </li>
            <li>
              <Link to="/blog">{translate({ id: 'pages.about.blog', message: 'Blog' })}</Link>
            </li>
            <li>
              <Link to="/blog/moments">
                {translate({ id: 'pages.about.moments', message: 'Moments' })}
              </Link>
            </li>
          </ul>
        </Card>
      </PageContent>
    </Layout>
  );
}
