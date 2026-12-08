import { useState } from 'react'
import { GALLERY_ITEMS } from '../data/gallery'
import { useI18n } from '../i18n'
import Lightbox from './Lightbox'

const FILTER_KEYS = ['all', 'hardware', 'field', 'progress']

export default function Gallery() {
  const { t } = useI18n()
  const [filter, setFilter] = useState('all')
  const [selectedItem, setSelectedItem] = useState(null)

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter)

  return (
    <section
      id="gallery"
      className="bg-obsidian border-b border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
            {t.gallery.heading}
          </h2>

          <div
            role="group"
            aria-label={t.gallery.heading}
            className="flex flex-wrap gap-2"
          >
            {FILTER_KEYS.map((key) => {
              const active = filter === key
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(key)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-sm border cursor-pointer transition-colors ${
                    active
                      ? 'bg-emerald-accent border-emerald-accent text-obsidian font-semibold'
                      : 'bg-surface border-white/10 text-ink-muted hover:text-ink'
                  }`}
                >
                  {t.gallery.filters[key]}
                </button>
              )
            })}
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <p className="text-sm text-ink-muted py-4">{t.gallery.emptyFilter}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleItems.map((item) => {
              const title = t.gallery.items[item.titleKey]
              const caption = t.gallery.items[item.captionKey]
              const alt = t.gallery.items[item.altKey]

              return (
                <figure
                  key={item.id}
                  className="bg-surface border border-white/10 rounded-sm overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="block w-full text-left cursor-pointer group flex-1 flex flex-col"
                  >
                    <div className="aspect-[4/3] bg-[#CFCFCF] overflow-hidden">
                      <img
                        src={item.src}
                        width={item.width}
                        height={item.height}
                        alt={alt}
                        loading="lazy"
                        className="w-full h-full object-cover block"
                        style={
                          item.crop
                            ? {
                                objectPosition: item.crop.objectPosition,
                                transform: `scale(${item.crop.scale})`,
                                transformOrigin: item.crop.origin,
                              }
                            : undefined
                        }
                      />
                    </div>
                    <figcaption className="p-4 border-t border-white/10 space-y-1 flex-1">
                      <div className="font-display text-base font-semibold text-ink group-hover:text-emerald-bright transition-colors">
                        {title}
                      </div>
                      <p className="text-xs text-ink-muted leading-relaxed">
                        {caption}
                      </p>
                    </figcaption>
                  </button>
                </figure>
              )
            })}
          </div>
        )}
      </div>

      <Lightbox
        item={selectedItem}
        title={selectedItem ? t.gallery.items[selectedItem.titleKey] : ''}
        caption={selectedItem ? t.gallery.items[selectedItem.captionKey] : ''}
        alt={selectedItem ? t.gallery.items[selectedItem.altKey] : ''}
        closeLabel={t.gallery.closeLightbox}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  )
}
