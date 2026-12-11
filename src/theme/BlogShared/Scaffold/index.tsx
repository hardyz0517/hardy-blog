import { type ReactNode } from 'react';
import Layout from '@theme/Layout';
import styles from './styles.module.css';

type Props = {
  title?: string;
  description?: string;
  children: ReactNode;
};

export default function BlogScaffold({ title, description, children }: Props) {
  return (
    <Layout title={title} description={description}>
      <div className={styles.container}>
        <main className={styles.main} data-pagefind-meta={title ? `title:${title}` : undefined}>
          {children}
        </main>
      </div>
    </Layout>
  );
}
