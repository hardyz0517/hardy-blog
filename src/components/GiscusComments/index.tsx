import Giscus from '@giscus/react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useColorMode } from '@docusaurus/theme-common';
import { giscusConfig } from '@site/src/data/giscus';

export default function GiscusComments() {
  const { colorMode } = useColorMode();
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();

  if (
    !giscusConfig.enabled ||
    !giscusConfig.repo ||
    !giscusConfig.repoId ||
    !giscusConfig.category ||
    !giscusConfig.categoryId
  ) {
    return null;
  }

  return (
    <Giscus
      repo={giscusConfig.repo as `${string}/${string}`}
      repoId={giscusConfig.repoId}
      category={giscusConfig.category}
      categoryId={giscusConfig.categoryId}
      mapping="pathname"
      strict="0"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="bottom"
      theme={colorMode === 'dark' ? 'dark_dimmed' : 'light'}
      lang={currentLocale === 'zh-Hans' ? 'zh-CN' : 'en'}
      loading="lazy"
    />
  );
}
