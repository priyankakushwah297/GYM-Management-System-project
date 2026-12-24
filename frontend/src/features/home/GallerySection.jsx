import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from './clubMedia';

const CATEGORIES = ['All', 'Strength', 'Cardio', 'Conditioning'];
const SCROLL_SPEED_PX_PER_SEC = 44;

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeVirtualIdx, setActiveVirtualIdx] = useState(0);

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const offsetPxRef = useRef(0);
  const targetOffsetRef = useRef(null);
  const touchStartX = useRef(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const itemCount = filteredItems.length;
  const repeatCount = itemCount <= 1 ? 1 : itemCount <= 3 ? 4 : 3;

  const loopedItems = useMemo(() => {
    if (itemCount <= 1) return filteredItems;
    const list = [];
    for (let r = 0; r < repeatCount; r += 1) {
      list.push(...filteredItems);
    }
    return list;
  }, [filteredItems, itemCount, repeatCount]);

  const getMetrics = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || !track.children.length) return null;
    const firstCard = track.children[0];
    const cardWidth = firstCard.getBoundingClientRect().width;
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '20') || 20;
    const step = cardWidth + gap;
    const viewportWidth = viewport.clientWidth;
    return {
      cardWidth,
      gap,
      step,
      viewportWidth,
      singleSetWidth: step * itemCount,
    };
  }, [itemCount]);

  const syncActiveFromOffset = useCallback(
    (offsetPx, metrics) => {
      if (!metrics || itemCount <= 1) {
        setActiveVirtualIdx(0);
        return;
      }
      const centerX = offsetPx + metrics.viewportWidth / 2;
      const idx = Math.round((centerX - metrics.cardWidth / 2) / metrics.step);
      setActiveVirtualIdx((prev) => (prev === idx ? prev : idx));
    },
    [itemCount]
  );

  const resetPosition = useCallback(() => {
    targetOffsetRef.current = null;
    const metrics = getMetrics();
    if (!metrics || itemCount <= 1) {
      offsetPxRef.current = 0;
      if (trackRef.current) {
        trackRef.current.style.transform = 'translate3d(0px, 0, 0)';
      }
      setActiveVirtualIdx(0);
      return;
    }
    const baseIdx = itemCount;
    const centeredOffset =
      baseIdx * metrics.step - (metrics.viewportWidth - metrics.cardWidth) / 2;
    offsetPxRef.current = Math.max(0, centeredOffset);
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(-${offsetPxRef.current}px, 0, 0)`;
    }
    syncActiveFromOffset(offsetPxRef.current, metrics);
  }, [getMetrics, itemCount, syncActiveFromOffset]);

  useEffect(() => {
    const id = window.requestAnimationFrame(resetPosition);
    window.addEventListener('resize', resetPosition);
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener('resize', resetPosition);
    };
  }, [resetPosition]);

  useEffect(() => {
    if (itemCount <= 1) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const metrics = getMetrics();
      if (metrics && trackRef.current) {
        const minOffset =
          itemCount * metrics.step - (metrics.viewportWidth - metrics.cardWidth) / 2;
        const maxOffset = minOffset + metrics.singleSetWidth;

        if (targetOffsetRef.current !== null) {
          const diff = targetOffsetRef.current - offsetPxRef.current;
          if (Math.abs(diff) < 0.75) {
            offsetPxRef.current = targetOffsetRef.current;
            targetOffsetRef.current = null;
          } else {
            offsetPxRef.current += diff * Math.min(1, dt * 10);
          }
        } else if (!isPaused && !selectedItem && !prefersReducedMotion) {
          offsetPxRef.current += SCROLL_SPEED_PX_PER_SEC * dt;
        }

        if (targetOffsetRef.current === null) {
          if (offsetPxRef.current >= maxOffset) {
            offsetPxRef.current -= metrics.singleSetWidth;
          } else if (offsetPxRef.current < minOffset - metrics.singleSetWidth * 0.5) {
            offsetPxRef.current += metrics.singleSetWidth;
          }
        }

        trackRef.current.style.transform = `translate3d(-${offsetPxRef.current}px, 0, 0)`;
        syncActiveFromOffset(offsetPxRef.current, metrics);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [getMetrics, isPaused, itemCount, selectedItem, syncActiveFromOffset]);

  const jumpToVirtualIdx = (virtualIdx) => {
    const metrics = getMetrics();
    if (!metrics || itemCount <= 1) return;
    targetOffsetRef.current =
      virtualIdx * metrics.step - (metrics.viewportWidth - metrics.cardWidth) / 2;
  };

  const handleStep = (delta) => {
    jumpToVirtualIdx(activeVirtualIdx + delta);
  };

  const handleDotClick = (targetIdx) => {
    const currentBase = Math.floor(activeVirtualIdx / itemCount) * itemCount;
    jumpToVirtualIdx(currentBase + targetIdx);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 36) {
        handleStep(diff > 0 ? 1 : -1);
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const activeRealIdx =
    itemCount > 0 ? ((activeVirtualIdx % itemCount) + itemCount) % itemCount : 0;

  useEffect(() => {
    if (!selectedItem) return undefined;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [selectedItem]);

  return (
    <section id="gallery" className="kfc-section kfc-section--charcoal">
      <div className="kfc-container">
        <div className="kfc-gallery__header-row">
          <div className="kfc-section-header">
            <span className="kfc-eyebrow">Gym Gallery</span>
            <h2 className="kfc-title">
              INSIDE THE <span className="kfc-title__accent">KESARI ARENA</span>
            </h2>
          </div>

          <div className="kfc-gallery__filters" role="tablist" aria-label="Gallery Filter">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`kfc-filter-btn ${
                  activeCategory === category ? 'kfc-filter-btn--active' : ''
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div
          className="kfc-gallery-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div ref={viewportRef} className="kfc-gallery-viewport">
            <div
              ref={trackRef}
              className={`kfc-gallery-track ${
                itemCount <= 1 ? 'kfc-gallery-track--single' : ''
              }`}
            >
              {loopedItems.map((item, idx) => {
                const isActive = itemCount <= 1 || idx === activeVirtualIdx;
                return (
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    className={`kfc-gallery-item ${
                      isActive ? 'kfc-gallery-item--active' : 'kfc-gallery-item--dim'
                    }`}
                    onClick={() => setSelectedItem(item)}
                    aria-label={`View ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      style={
                        item.objectPosition ? { objectPosition: item.objectPosition } : undefined
                      }
                    />
                    <div className="kfc-gallery-item__overlay">
                      <span className="kfc-gallery-item__cat">{item.category}</span>
                      <span className="kfc-gallery-item__title">{item.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {itemCount > 1 && (
            <div className="kfc-services-controls">
              <button
                type="button"
                className="kfc-carousel-arrow"
                aria-label="Previous gallery photo"
                onClick={() => handleStep(-1)}
              >
                <ChevronLeft size={20} />
              </button>

              <div className="kfc-carousel-dots" role="tablist" aria-label="Gallery slide">
                {filteredItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeRealIdx === idx}
                    aria-label={`Highlight ${item.title}`}
                    onClick={() => handleDotClick(idx)}
                    className={`kfc-carousel-dot ${
                      activeRealIdx === idx ? 'kfc-carousel-dot--active' : ''
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                className="kfc-carousel-arrow"
                aria-label="Next gallery photo"
                onClick={() => handleStep(1)}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>

      {selectedItem && (
        <div
          className="kfc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
        >
          <div className="kfc-lightbox" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="kfc-modal__close"
              aria-label="Close image preview"
              onClick={() => setSelectedItem(null)}
            >
              <X size={18} />
            </button>
            <img src={selectedItem.image} alt={selectedItem.title} />
            <div className="kfc-lightbox__caption">
              <div>
                <span className="kfc-gallery-item__cat">{selectedItem.category}</span>
                <div className="kfc-gallery-item__title">{selectedItem.title}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
