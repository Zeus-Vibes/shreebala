import { useState } from 'react'
import './Gallery.css'

const galleryItems = [
    { id: 1, src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000', caption: 'Science Experiment Lab', className: 'tall' },
    { id: 2, src: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1000', caption: 'Digital Library & Reading Hall', className: 'wide' },
    { id: 3, src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000', caption: 'Yoga & Meditation Session', className: '' },
    { id: 4, src: 'https://images.unsplash.com/photo-1564910443496-5fd2d76b47fa?q=80&w=1000', caption: 'Art & Creativity Workshop', className: '' },
    { id: 5, src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000', caption: 'Primary School Classroom', className: 'wide' },
    { id: 6, src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000', caption: 'Outdoor Sports Activity', className: 'tall' },
]

function Gallery() {
    const [lightbox, setLightbox] = useState(null)

    return (
        <section className="gallery section" id="gallery">
            <div className="container">
                <div className="gallery-header">
                    <span className="section-label">Campus Life</span>
                    <h2 className="section-title">School Gallery</h2>
                    <p className="section-subtitle">
                        Take a glimpse of our beautiful campus, modern facilities, and vibrant student life.
                    </p>
                </div>

                <div className="gallery-grid">
                    {galleryItems.map((item, idx) => (
                        <div
                            key={idx}
                            className={`gallery-item ${item.className}`}
                            onClick={() => setLightbox(item)}
                        >
                            <img src={item.src} alt={item.caption} />
                            <div className="gallery-item-overlay">
                                <span className="gallery-item-caption">{item.caption}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {lightbox && (
                <div className="gallery-lightbox" onClick={() => setLightbox(null)}>
                    <div className="gallery-lightbox-close" onClick={() => setLightbox(null)}>✕</div>
                    <img src={lightbox.src} alt={lightbox.caption} onClick={(e) => e.stopPropagation()} />
                    <div className="gallery-lightbox-caption">{lightbox.caption}</div>
                </div>
            )}
        </section>
    )
}

export default Gallery
