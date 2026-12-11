import { type ReactElement } from 'react';
import clsx from 'clsx';
import { useExperimentalFlag } from '@site/src/hooks/useExperimentalFlag';
import BlogPostPageClassic from '@theme-original/BlogPostPage';
import Layout from '@theme/Layout';
import Actions from '@site/src/components/Article/Actions';
import Breadcrumbs from '@site/src/components/Article/Breadcrumbs';
import Summary from '@site/src/components/Article/Summary';
import TableOfContents from '@site/src/components/Article/TableOfContents';
import articleStyles from '@site/src/components/Article/styles.module.css';
import { PostHeader, PostFooter, PostPaginator } from '../BlogShared/PostChrome';
import { HtmlClassNameProvider, ThemeClassNames, useWindowSize } from '@docusaurus/theme-common';
import { BlogPostProvider, useBlogMetadata } from '@docusaurus/plugin-content-blog/client';
import BlogPostPageMetadata from '@theme/BlogPostPage/Metadata';
import BlogPostPageStructuredData from '@theme/BlogPostPage/StructuredData';
import MDXContent from '@theme/MDXContent';
import GiscusComments from '@site/src/components/GiscusComments';
import styles from './styles.module.css';

import type { Props } from '@theme/BlogPostPage';

export default function BlogPostPage(props: Props): ReactElement {
  const isClassicDesign = useExperimentalFlag('classicDesign');
  const { blogTitle, blogBasePath } = useBlogMetadata();
  const windowSize = useWindowSize();
  if (isClassicDesign) return <BlogPostPageClassic {...props} />;

  const BlogPostContent = props.content;
  const { metadata, frontMatter, toc } = props.content;
  const summary = (frontMatter as { summary?: string }).summary;
  const hasToc = toc.length > 0;

  return (
    <BlogPostProvider content={props.content} isBlogPostPage>
      <HtmlClassNameProvider
        className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogPostPage)}
      >
        <BlogPostPageMetadata />
        <BlogPostPageStructuredData />
        <Layout title={metadata.title} description={metadata.description}>
          <main
            className={clsx('container padding-top--md padding-bottom--lg', styles.container)}
            data-pagefind-meta={`title:${metadata.title}`}
          >
            <div className={clsx('row', styles.row)}>
              <div className={clsx('col col--9', styles.content)}>
                <article>
                  <div className={articleStyles.topRow} data-pagefind-ignore>
                    <Breadcrumbs
                      items={[{ label: blogTitle, href: blogBasePath }, { label: metadata.title }]}
                    />
                    <Actions source={metadata.source} editUrl={metadata.editUrl} />
                  </div>
                  {hasToc && windowSize !== 'desktop' && (
                    <div className={articleStyles.tocMobile} data-pagefind-ignore>
                      <TableOfContents toc={toc} withCard={false} collapsible />
                    </div>
                  )}
                  <PostHeader metadata={metadata} frontMatter={frontMatter} />
                  <div className="markdown">
                    {summary && <Summary content={summary} />}
                    <MDXContent>
                      <BlogPostContent />
                    </MDXContent>
                  </div>
                  <PostFooter metadata={metadata} />
                  <GiscusComments />
                </article>
                <PostPaginator prevItem={metadata.prevItem} nextItem={metadata.nextItem} />
              </div>
              {hasToc && windowSize !== 'mobile' && (
                <aside
                  className={clsx('col col--3', articleStyles.tocDesktop)}
                  data-pagefind-ignore
                >
                  <TableOfContents toc={toc} withCard={false} />
                </aside>
              )}
            </div>
          </main>
        </Layout>
      </HtmlClassNameProvider>
    </BlogPostProvider>
  );
}
