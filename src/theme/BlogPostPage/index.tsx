import { type ReactElement } from 'react';
import clsx from 'clsx';
import { useExperimentalFlag } from '@site/src/hooks/useExperimentalFlag';
import BlogPostPageClassic from '@theme-original/BlogPostPage';
import Layout from '@theme/Layout';
import Summary from '@site/src/components/Article/Summary';
import TableOfContents from '@site/src/components/Article/TableOfContents';
import articleStyles from '@site/src/components/Article/styles.module.css';
import { PostHeader, PostFooter, PostPaginator } from '../BlogShared/PostChrome';
import { HtmlClassNameProvider, ThemeClassNames, useWindowSize } from '@docusaurus/theme-common';
import { BlogPostProvider } from '@docusaurus/plugin-content-blog/client';
import BlogPostPageMetadata from '@theme/BlogPostPage/Metadata';
import BlogPostPageStructuredData from '@theme/BlogPostPage/StructuredData';
import MDXContent from '@theme/MDXContent';
import GiscusComments from '@site/src/components/GiscusComments';
import styles from './styles.module.css';

import type { Props } from '@theme/BlogPostPage';

export default function BlogPostPage(props: Props): ReactElement {
  const isClassicDesign = useExperimentalFlag('classicDesign');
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
            <div className={styles.content}>
              <article>
                <PostHeader metadata={metadata} frontMatter={frontMatter} />
                {hasToc && windowSize !== 'desktop' && (
                  <div
                    className={clsx(articleStyles.tocMobile, styles.tocInline)}
                    data-pagefind-ignore
                  >
                    <TableOfContents toc={toc} withCard={false} collapsible />
                  </div>
                )}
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
              <aside className={clsx(styles.toc, articleStyles.tocDesktop)} data-pagefind-ignore>
                <TableOfContents toc={toc} withCard={false} />
              </aside>
            )}
          </main>
        </Layout>
      </HtmlClassNameProvider>
    </BlogPostProvider>
  );
}
