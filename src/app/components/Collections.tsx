import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { collectionsData } from '../../data/collectionsData';

export function Collections() {
  const [imageIndex, setImageIndex] = useState(() => collectionsData.map(() => 0));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setImageIndex((current) =>
        current.map((index, collectionIndex) => {
          const images = collectionsData[collectionIndex].image;
          return images.length ? (index + 1) % images.length : 0;
        }),
      );
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="section collections-section" id="collections">
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Made for living</p>
            <h2>Find your foundation.</h2>
          </div>
          <Link className="text-link" to="/collections">
            Explore all collections <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="collection-grid">
          {collectionsData.map((collection, index) => {
            const activeImage = collection.image[imageIndex[index]] ?? collection.image[0];

            return (
              <article className="collection-tile" key={collection.title}>
                <Link to="/collections" className="collection-tile__link" aria-label={`Explore ${collection.title}`}>
                  <img
                    className="collection-tile__image"
                    src={activeImage}
                    alt={`${collection.title} material`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="collection-tile__index">0{index + 1}</span>
                  <span className="collection-tile__content">
                    <span className="collection-tile__subtitle">{collection.subtitle}</span>
                    <span className="collection-tile__title">{collection.title}</span>
                    <span className="collection-tile__more">Discover <ArrowRight size={15} /></span>
                  </span>
                </Link>
                <div className="collection-tile__dots" aria-label={`${collection.title} image selection`}>
                  {collection.image.map((image, imagePosition) => (
                    <button
                      key={image}
                      className={`collection-tile__dot${imageIndex[index] === imagePosition ? ' is-active' : ''}`}
                      type="button"
                      onClick={() =>
                        setImageIndex((current) =>
                          current.map((value, collectionPosition) =>
                            collectionPosition === index ? imagePosition : value,
                          ),
                        )
                      }
                      aria-label={`Show image ${imagePosition + 1} of ${collection.title}`}
                      aria-pressed={imageIndex[index] === imagePosition}
                    />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
