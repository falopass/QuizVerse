import Link from 'next/link';
import { localizeHref } from '@/lib/i18n/navigation';
import { getCategoryLabelBySlug } from '@/lib/i18n/catalog';
import { CookiePreferencesButton } from '@/components/shared/cookie-preferences-button';
import type { Dictionary, Locale } from '@/lib/i18n/dictionaries';

// Insignias de directorios de startups (backlinks), pedidas por el dueño el 11 dic 2026.
const featuredOn: { name: string; href: string; img: string; width?: number; height: number }[] = [
  {
    name: 'Twelve Tools',
    href: 'https://twelve.tools/',
    img: 'https://twelve.tools/badge0-light.svg',
    width: 148,
    height: 40,
  },
  {
    name: 'Nick Launches',
    href: 'https://nicklaunches.com/',
    img: 'https://nicklaunches.com/badges/featured.png',
    width: 174,
    height: 40,
  },
  {
    name: 'DailyPings',
    href: 'https://dailypings.com/p/quizverse',
    img: 'https://dailypings.com/badge.svg',
    width: 150,
    height: 40,
  },
  {
    name: 'another.directory',
    href: 'https://another.directory/',
    img: 'https://another.directory/badges/listed-light.svg',
    width: 178,
    height: 40,
  },
  {
    name: 'StartupTrusted',
    href: 'https://startuptrusted.com/?ref=quizverse.org',
    img: 'https://startuptrusted.com/api/badge?type=featured&style=light',
    width: 178,
    height: 40,
  },
  {
    name: 'Huzzler',
    href: 'https://huzzler.so/products/1TtXEo6Biw/quizverse-org?utm_source=huzzler_product_website&utm_medium=badge&utm_campaign=free_listing',
    img: 'https://huzzler.so/assets/images/embeddable-badges/featured.png',
    width: 116,
    height: 40,
  },
];

export function Footer({
  dictionary,
  locale,
  categorySlugs,
}: {
  dictionary: Dictionary;
  locale: Locale;
  /** Solo las categorías con quizzes publicados en este locale; una vacía 404ea. */
  categorySlugs: string[];
}) {
  return (
    <footer className="arcade-footer">
      <div className="arcade-wrap arcade-footer-inner">
        <div className="arcade-footer-brand">
          <Link href={localizeHref(locale, '/')} className="arcade-logo">
            QUIZ<span>VERSE</span>
          </Link>
          <p>{dictionary.footer.tagline}</p>
        </div>
        <div className="arcade-footer-groups">
          <nav aria-label={dictionary.footer.play}>
            <p className="arcade-footer-heading">{dictionary.footer.play}</p>
            <Link href={localizeHref(locale, '/quiz')}>{dictionary.common.explore}</Link>
            <Link href={localizeHref(locale, '/indice')}>{dictionary.footer.catalogIndex}</Link>
            <Link href={localizeHref(locale, '/trivia-questions')}>
              {locale === 'es' ? 'Preguntas de cultura general' : 'Trivia questions and answers'}
            </Link>
            <Link href={localizeHref(locale, '/novedades')}>{dictionary.footer.whatsNew}</Link>
            <Link href={localizeHref(locale, '/leaderboard')}>{dictionary.common.leaderboard}</Link>
            <Link href={localizeHref(locale, '/create')}>{dictionary.footer.createQuiz}</Link>
          </nav>
          <nav aria-label={dictionary.footer.brand}>
            <p className="arcade-footer-heading">{dictionary.footer.brand}</p>
            <Link href={localizeHref(locale, '/about')}>{dictionary.arcade.about}</Link>
            <Link href={localizeHref(locale, '/faq')}>{dictionary.footer.faq}</Link>
            <Link href={localizeHref(locale, '/widget')}>{dictionary.footer.embedQuiz}</Link>
            <Link href={localizeHref(locale, '/contact')}>{dictionary.arcade.contact}</Link>
          </nav>
        </div>
        {categorySlugs.length > 0 && (
          <nav className="arcade-footer-categories" aria-label={dictionary.footer.categories}>
            <p className="arcade-footer-heading">{dictionary.footer.categories}</p>
            <ul className="m-0 list-none p-0">
              {categorySlugs.map((slug) => (
                <li key={slug}>
                  <Link href={localizeHref(locale, `/category/${slug}`)}>
                    {getCategoryLabelBySlug(slug, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="arcade-footer-legal">
          <Link href={localizeHref(locale, '/privacy')}>{dictionary.arcade.privacy}</Link>
          <Link href={localizeHref(locale, '/terms')}>{dictionary.arcade.terms}</Link>
          <CookiePreferencesButton label={dictionary.footer.cookiePreferences} />
          <span>© {new Date().getFullYear()} QuizVerse</span>
        </div>
        <div className="arcade-featured-on" aria-label="Featured on">
          {featuredOn.map((badge) => (
            <a key={badge.name} href={badge.href} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element -- insignia externa del directorio */}
              <img
                src={badge.img}
                alt={`Featured on ${badge.name}`}
                width={badge.width}
                height={badge.height}
                loading="lazy"
                decoding="async"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
