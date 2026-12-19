import { useSiteContent } from '../../context/siteDataContext.js'

const defaultAnnouncements = [
  'FREE EXPRESS SHIPPING ON ORDERS OVER $150',
  'NEW DROP: WATERLESS COLD-AIR DIFFUSERS',
  'BUY ANY 2 FRAGRANCE OILS & SAVE 15%',
  'AUSTRALIA-WIDE DISPATCH FROM MELBOURNE',
]

function AnnouncementBar() {
  const content = useSiteContent()
  const announcements = content?.announcementBar?.length
    ? content.announcementBar
    : defaultAnnouncements
  if (!announcements.length) return null
  const items = [...announcements, ...announcements]

  return (
    <div className="overflow-hidden bg-black py-2 text-white">
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em]">
        {items.map((text, index) => (
          <span className="flex items-center gap-10" key={index}>
            <span>{text}</span>
            <span aria-hidden="true" className="text-neutral-500">•</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default AnnouncementBar
