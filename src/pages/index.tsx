import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import clsx from 'clsx';
import Icon from '@lailai0916/ui/Icon';
import Card from '@lailai0916/ui/Card';
import { siteProfile } from '@site/src/data/profile';
import SpringAvatar from './_components/SpringAvatar';
import ProfileTags from './_components/ProfileTags';
import styles from './styles.module.css';

const topics = [
  translate({ id: 'pages.home.topic.oi', message: 'OI Solutions' }),
  translate({ id: 'pages.home.topic.algorithms', message: 'Algorithms' }),
  translate({ id: 'pages.home.topic.projects', message: 'Projects' }),
  translate({ id: 'pages.home.topic.everyday', message: 'Travel and everyday life' }),
];

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const currentWord = words[index % words.length];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (text !== currentWord) setText(currentWord);
      return;
    }

    let timer: ReturnType<typeof setTimeout>;
    if (!deleting && text.length < currentWord.length) {
      timer = setTimeout(() => setText(currentWord.slice(0, text.length + 1)), 140);
    } else if (!deleting) {
      timer = setTimeout(() => setDeleting(true), 1200);
    } else if (text.length > 0) {
      timer = setTimeout(() => setText(currentWord.slice(0, text.length - 1)), 80);
    } else {
      timer = setTimeout(() => {
        setDeleting(false);
        setIndex((previous) => (previous + 1) % words.length);
      }, 300);
    }

    return () => clearTimeout(timer);
  }, [deleting, text, words, currentWord]);

  return { text };
}

function useMascotMotion(visible: boolean) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const retargetRef = useRef<((target: number) => void) | null>(null);

  useEffect(() => {
    const button = buttonRef.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const frequency = 18;
    let position = 1;
    let velocity = 0;
    let target = 1;
    let frame = 0;
    let previous = 0;

    const paint = () => {
      button.style.transform = `translateY(${position * 104}%) rotate(${-position * 5}deg) scale(${1 - position * 0.04})`;
    };
    const settle = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      position = target;
      velocity = 0;
      paint();
    };
    const advance = (now: number) => {
      const dt = (now - previous) / 1000;
      previous = now;
      const offset = position - target;
      const momentum = velocity + frequency * offset;
      const decay = Math.exp(-frequency * dt);
      position = target + (offset + momentum * dt) * decay;
      velocity = (velocity - frequency * momentum * dt) * decay;
    };
    const tick = () => {
      frame = 0;
      advance(performance.now());
      if (Math.abs(position - target) < 0.0005 && Math.abs(velocity) < 0.005) {
        settle();
      } else {
        paint();
        frame = requestAnimationFrame(tick);
      }
    };
    const update = () => {
      if (motion.matches || document.hidden) {
        settle();
      } else if (!frame && (position !== target || velocity !== 0)) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    retargetRef.current = (next) => {
      if (frame) advance(performance.now());
      target = next;
      update();
    };
    paint();
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      retargetRef.current = null;
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    retargetRef.current?.(visible ? 0 : 1);
  }, [visible]);

  return buttonRef;
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const avatarUrl = useBaseUrl(siteProfile.avatar);
  const [mascotVisible, setMascotVisible] = useState(false);
  const mascotButtonRef = useMascotMotion(mascotVisible);
  const mascotTriggerRef = useRef<HTMLElement | null>(null);
  const mascotGreetingId = useId();
  const { text: topic } = useTypewriter(topics);

  function toggleMascot() {
    mascotTriggerRef.current = document.activeElement as HTMLElement | null;
    setMascotVisible((visible) => !visible);
  }

  useEffect(() => {
    const reset = (event: PageTransitionEvent) => {
      if (event.persisted) setMascotVisible(false);
    };
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  const navItems = [
    {
      title: translate({ id: 'pages.home.nav.blog', message: 'Blog' }),
      href: '/blog',
      icon: 'lucide:pen-line',
    },
    {
      title: translate({ id: 'pages.home.nav.note', message: 'Notes' }),
      href: '/docs/note',
      icon: 'lucide:book-open',
    },
    {
      title: translate({ id: 'pages.home.nav.moments', message: 'Moments' }),
      href: '/blog/moments',
      icon: 'lucide:messages-square',
    },
    {
      title: translate({ id: 'pages.home.nav.about', message: 'About' }),
      href: '/about',
      icon: 'lucide:user-round',
    },
  ];

  const profileTags = [
    { label: translate({ id: 'pages.home.tag.oi', message: 'OI' }), icon: 'lucide:trophy' },
    {
      label: translate({ id: 'pages.home.tag.algorithms', message: 'Algorithms' }),
      icon: 'lucide:binary',
    },
    {
      label: translate({ id: 'pages.home.tag.notes', message: 'Notes' }),
      icon: 'lucide:notebook-pen',
    },
    { label: translate({ id: 'pages.home.tag.travel', message: 'Travel' }), icon: 'lucide:map' },
    { label: translate({ id: 'pages.home.tag.life', message: 'Life' }), icon: 'lucide:coffee' },
  ];

  const infoItems = [
    {
      key: 'formats',
      value: 'Markdown · MDX',
      icon: 'lucide:file-text',
    },
    {
      key: 'hosting',
      value: 'GitHub Pages',
      icon: 'simple-icons:githubpages',
      href: 'https://pages.github.com',
    },
  ];

  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}
      wrapperClassName={styles.home}
      noFooter
    >
      <section className={styles.hero}>
        <div className={styles.bento}>
          <Card className={styles.cardMain}>
            <div className={styles.cardMainInner}>
              <SpringAvatar onToggleMascot={toggleMascot} />
              <div className={styles.intro}>
                <h1 className={styles.name}>{siteProfile.displayName}</h1>
                <p className={styles.role}>
                  {translate({ id: 'pages.home.topicPrefix', message: 'Writing about ' })}
                  <span className={styles.roleTyping}>{topic}</span>
                  <span className={styles.roleCursor} aria-hidden="true" />
                </p>
              </div>
            </div>
            <ProfileTags tags={profileTags} />
          </Card>

          {navItems.map((item, index) => (
            <Card
              key={item.href}
              to={item.href}
              className={clsx(styles.cardNav, styles[`cardNav${index + 1}`])}
              padding="1.25rem"
            >
              <Icon icon={item.icon} className={styles.cardNavIcon} />
              <span className={styles.cardNavTitle}>{item.title}</span>
              <Icon icon="lucide:arrow-up-right" className={styles.cardNavArrow} />
            </Card>
          ))}

          <div className={styles.details}>
            <Card>
              <ul className={styles.infoList}>
                {infoItems.map((item) => (
                  <li key={item.key} className={styles.infoRow}>
                    <Icon icon={item.icon} className={styles.infoRowIcon} />
                    {item.href ? (
                      <Link href={item.href} className={styles.infoRowValue}>
                        {item.value}
                      </Link>
                    ) : (
                      <span className={styles.infoRowValue}>{item.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className={styles.cardSocial}>
              <span className={styles.cardSocialLabel}>
                {translate({ id: 'pages.home.connect', message: 'Connect' })}
              </span>
              <div className={styles.socialLinks}>
                <Link
                  href={siteProfile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialLink}
                  aria-label="GitHub"
                >
                  <Icon icon="simple-icons:github" width={20} height={20} />
                </Link>
              </div>
            </Card>
          </div>
        </div>

        <div
          className={styles.mascot}
          data-visible={mascotVisible || undefined}
          aria-hidden={!mascotVisible}
        >
          <div className={styles.mascotViewport}>
            <button
              ref={mascotButtonRef}
              type="button"
              className={styles.mascotButton}
              disabled={!mascotVisible}
              aria-label={translate({ id: 'pages.home.mascot.hide', message: 'Hide avatar' })}
              aria-describedby={mascotVisible ? mascotGreetingId : undefined}
              onClick={(event) => {
                setMascotVisible(false);
                if (event.detail === 0 && mascotTriggerRef.current?.isConnected) {
                  mascotTriggerRef.current.focus({ preventScroll: true });
                }
              }}
            >
              <img src={avatarUrl} width={128} height={128} alt="" draggable={false} />
            </button>
          </div>
          <div id={mascotGreetingId} className={styles.mascotGreeting}>
            {translate({ id: 'pages.home.mascot.greeting', message: 'Hello.' })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
