import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useLocation } from '@docusaurus/router';
import { usePluralForm } from '@docusaurus/theme-common';
import Dialog from '@lailai0916/ui/Dialog';
import Icon from '@lailai0916/ui/Icon';
import SearchField from '@lailai0916/ui/SearchField';
import { PageContent, PageHeader, PageTitle } from '@lailai0916/ui/Page';
import Layout from '@theme/Layout';
import styles from './styles.module.css';

type PagefindResultData = {
  url: string;
  excerpt: string;
  meta: { title?: string };
};

type PagefindModule = {
  search(query: string): Promise<{
    results: { data(): Promise<PagefindResultData> }[];
  }>;
};

type SearchResult = PagefindResultData;
type SearchStatus = 'idle' | 'loading' | 'ready' | 'error';

let pagefindModule: Promise<PagefindModule> | undefined;

function loadPagefind(scriptUrl: string): Promise<PagefindModule> {
  pagefindModule ??= import(/* webpackIgnore: true */ scriptUrl).catch((error: unknown) => {
    pagefindModule = undefined;
    throw error;
  });
  return pagefindModule;
}

const SEARCH_TITLE = translate({ id: 'pages.search.title', message: 'Search' });
const SEARCH_DESCRIPTION = translate({
  id: 'pages.search.description',
  message: 'Search blog posts and documentation.',
});
const SEARCH_LABEL = translate({ id: 'pages.search.input.label', message: 'Search this site' });
const SEARCH_PLACEHOLDER = translate({
  id: 'pages.search.input.placeholder',
  message: 'Search Blog and Docs',
});
const CLEAR_LABEL = translate({ id: 'pages.search.input.clear', message: 'Clear search' });
const LOADING_LABEL = translate({ id: 'pages.search.loading', message: 'Searching…' });
const EMPTY_LABEL = translate({ id: 'pages.search.empty', message: 'Enter a search term.' });
const NO_RESULTS_LABEL = translate({ id: 'pages.search.noResults', message: 'No results found.' });
const INDEX_ERROR_LABEL = translate({
  id: 'pages.search.indexError',
  message: 'The local search index is unavailable. Run `npm run build` to generate it.',
});
const OPEN_LABEL = translate({ id: 'pages.search.open', message: 'Open search' });
const CLOSE_LABEL = translate({ id: 'pages.search.close', message: 'Close search' });
const FULL_PAGE_LABEL = translate({
  id: 'pages.search.fullPage',
  message: 'View all results',
});
const RESULTS_LABEL = translate({ id: 'pages.search.resultCount', message: 'result|results' });

function SearchResults({
  query,
  enabled,
  scriptUrl,
  limit,
}: {
  query: string;
  enabled: boolean;
  scriptUrl: string;
  limit: number;
}): ReactNode {
  const { selectMessage } = usePluralForm();
  const [status, setStatus] = useState<SearchStatus>('idle');
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    const normalizedQuery = query.trim();
    let active = true;
    if (!enabled || !normalizedQuery) {
      setResults([]);
      setStatus('idle');
      return;
    }

    setStatus('loading');
    const timeout = window.setTimeout(async () => {
      try {
        const pagefind = await loadPagefind(scriptUrl);
        const response = await pagefind.search(normalizedQuery);
        const items = await Promise.all(
          response.results.slice(0, limit).map((result) => result.data())
        );
        if (active) {
          setResults(items);
          setStatus('ready');
        }
      } catch {
        if (active) setStatus('error');
      }
    }, 120);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [enabled, limit, query, scriptUrl]);

  if (!enabled) return null;
  if (!query.trim())
    return (
      <p className={styles.message} role="status">
        {EMPTY_LABEL}
      </p>
    );
  if (status === 'loading')
    return (
      <p className={styles.message} role="status">
        {LOADING_LABEL}
      </p>
    );
  if (status === 'error')
    return (
      <p className={styles.message} role="status">
        {INDEX_ERROR_LABEL}
      </p>
    );
  if (status === 'ready' && results.length === 0) {
    return (
      <p className={styles.message} role="status">
        {NO_RESULTS_LABEL}
      </p>
    );
  }
  if (status !== 'ready') return null;

  return (
    <>
      <p className={styles.srOnly} role="status">
        {results.length} {selectMessage(results.length, RESULTS_LABEL)}
      </p>
      <ul className={styles.results}>
        {results.map((result) => (
          <li key={result.url} className={styles.result}>
            <a
              href={result.url.replace(/(?:\/index)?\.html(?=$|[?#])/, '')}
              className={styles.resultLink}
            >
              <span className={styles.resultTitle}>{result.meta.title || result.url}</span>
              <span
                className={styles.excerpt}
                dangerouslySetInnerHTML={{ __html: result.excerpt }}
              />
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function SearchInput({
  query,
  onQueryChange,
  onCompositionStart,
  onCompositionEnd,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  onCompositionStart: () => void;
  onCompositionEnd: () => void;
}): ReactNode {
  return (
    <SearchField
      className={styles.input}
      value={query}
      onValueChange={onQueryChange}
      onCompositionStart={onCompositionStart}
      onCompositionEnd={onCompositionEnd}
      placeholder={SEARCH_PLACEHOLDER}
      aria-label={SEARCH_LABEL}
      clearLabel={CLEAR_LABEL}
    />
  );
}

function SearchDialog({
  open,
  composing,
  onClose,
  query,
  onQueryChange,
  onCompositionStart,
  onCompositionEnd,
  scriptUrl,
}: {
  open: boolean;
  composing: boolean;
  onClose: () => void;
  query: string;
  onQueryChange: (value: string) => void;
  onCompositionStart: () => void;
  onCompositionEnd: () => void;
  scriptUrl: string;
}): ReactNode {
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const searchUrl = `/search${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`;

  useEffect(() => {
    if (!open) return;
    const timeout = window.setTimeout(() => {
      searchPanelRef.current?.querySelector<HTMLInputElement>('input')?.focus();
    }, 0);
    return () => window.clearTimeout(timeout);
  }, [open]);

  return (
    <Dialog open={open} onClose={onClose} label={SEARCH_TITLE} className={styles.dialog}>
      <div ref={searchPanelRef} className={styles.dialogContent} data-pagefind-ignore>
        <header className={styles.dialogHeader}>
          <h2>{SEARCH_TITLE}</h2>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label={CLOSE_LABEL}
          >
            <Icon icon="lucide:x" width={20} height={20} aria-hidden="true" />
          </button>
        </header>
        <SearchInput
          query={query}
          onQueryChange={onQueryChange}
          onCompositionStart={onCompositionStart}
          onCompositionEnd={onCompositionEnd}
        />
        <SearchResults query={query} enabled={open && !composing} scriptUrl={scriptUrl} limit={8} />
        <footer className={styles.dialogFooter}>
          <Link to={searchUrl} onClick={onClose}>
            {FULL_PAGE_LABEL}
          </Link>
          <span>Esc</span>
        </footer>
      </div>
    </Dialog>
  );
}

export function SearchBar(): ReactNode {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [composing, setComposing] = useState(false);
  const indexUrl = useBaseUrl('/pagefind/pagefind.js');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing || event.defaultPrevented) return;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        data-site-search-trigger
        aria-label={OPEN_LABEL}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="Control+K Meta+K"
        onClick={() => setOpen(true)}
      >
        <Icon icon="lucide:search" width={17} height={17} aria-hidden="true" />
        <span className={styles.triggerLabel}>{SEARCH_TITLE}</span>
        <kbd>⌘/Ctrl K</kbd>
      </button>
      <SearchDialog
        open={open}
        composing={composing}
        onClose={() => setOpen(false)}
        query={query}
        onQueryChange={setQuery}
        onCompositionStart={() => setComposing(true)}
        onCompositionEnd={() => setComposing(false)}
        scriptUrl={indexUrl}
      />
    </>
  );
}

export default function PagefindSearchPage(): ReactNode {
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [composing, setComposing] = useState(false);
  const indexUrl = useBaseUrl('/pagefind/pagefind.js');

  // Query parameters are unavailable when Docusaurus renders the static HTML.
  useEffect(() => {
    setQuery(new URLSearchParams(location.search).get('q') ?? '');
  }, [location.search]);

  return (
    <Layout title={SEARCH_TITLE} description={SEARCH_DESCRIPTION}>
      <PageHeader>
        <PageTitle title={SEARCH_TITLE} description={SEARCH_DESCRIPTION} />
      </PageHeader>
      <PageContent className="site-page-content">
        <div className={styles.pageSearch} data-pagefind-ignore>
          <SearchInput
            query={query}
            onQueryChange={setQuery}
            onCompositionStart={() => setComposing(true)}
            onCompositionEnd={() => setComposing(false)}
          />
          <SearchResults query={query} enabled={!composing} scriptUrl={indexUrl} limit={12} />
        </div>
      </PageContent>
    </Layout>
  );
}
