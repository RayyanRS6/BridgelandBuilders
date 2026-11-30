import { Link } from 'react-router-dom';
import { ArrowRightIcon, CalendarIcon, ClockIcon } from './icons.jsx';
import Picture from './Picture.jsx';
import { cardImage } from '../lib/cardImage.js';

/** "August 4, 2026" from YYYY-MM-DD (a time and offset after the date are ignored). */
export function formatPostDate(iso) {
  const date = new Date(`${String(iso).slice(0, 10)}T00:00:00`);
  return date.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
}

/**
 * Cards prefetch their post on hover, focus or touch so opening it is instant.
 * The post-module map (src/lib/postModules.js) loads on that first prefetch,
 * so pages that only show cards don't preload a list of every post.
 */
export function prefetchPost(slug) {
  import('../lib/postModules.js').then(({ loadPost }) => loadPost(slug)).catch(() => {});
}

/**
 * Rendered image widths (pages.css): one column up to 680px, two up to 1024px,
 * then three in the 1300px container (~400px); the featured card's image is
 * full width up to 1024px, then 52% of the container.
 */
const CARD_SIZES = '(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 400px';
const FEATURED_SIZES = '(max-width: 1024px) 100vw, 652px';

export default function BlogCard({ post, featured = false }) {
  const prefetch = () => prefetchPost(post.slug);
  // A post without a hero photo shows its title card (scripts/build-images.mjs).
  // Until that exists there is no image at all: the media box keeps its 16:9
  // space and background (pages.css), so the grid stays even. Self-hosted
  // images arrive as a compact record (`image`, with `titleCard` set when it
  // is the title card, `thumbnail` when it is the client's thumbnail instead);
  // cardImage rebuilds src and srcsets.
  const image = cardImage(post);
  const imageSrc = image.src;
  const isTitleCard = post.image ? Boolean(post.titleCard) : Boolean(!post.hero && post.heroSrc);
  // The image link is aria-hidden (the title link below is the one screen
  // readers and keyboards use), so this alt is for search engines, for SEO
  // checkers that count an empty alt as missing, and for a failed image load.
  // Title cards use the same words as the post page (cardAlt in
  // scripts/build-blog-data.mjs).
  const imageAlt = isTitleCard ? `Title card: ${post.title}` : post.title;

  return (
    <article
      className={`blog-card${featured ? ' is-featured' : ''}`}
      onMouseEnter={prefetch}
      onFocus={prefetch}
      onTouchStart={prefetch}
    >
      <Link
        className={`blog-card-media${isTitleCard ? ' is-title-card' : ''}${post.thumbnail ? ' is-thumbnail' : ''}`}
        to={`/blog/${post.slug}`}
        tabIndex={-1}
        aria-hidden="true"
      >
        {imageSrc && (
          <Picture
            avifSrcSet={image.avifSrcSet}
            srcSet={image.srcSet}
            sizes={featured ? FEATURED_SIZES : CARD_SIZES}
            src={imageSrc}
            alt={imageAlt}
            width="800"
            height="450"
            loading="lazy"
            decoding="async"
          />
        )}
      </Link>
      <div className="blog-card-body">
        <span className="section-tag">{post.category}</span>
        <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
        <p>{post.excerpt}</p>
        <div className="blog-card-foot">
          <span className="blog-meta-item"><CalendarIcon size={14} /> {formatPostDate(post.date)}</span>
          <span className="blog-meta-item"><ClockIcon size={14} /> {post.readMinutes} min read</span>
        </div>
        <Link className="blog-card-link" to={`/blog/${post.slug}`}>
          READ ARTICLE <ArrowRightIcon size={13} />
        </Link>
      </div>
    </article>
  );
}
