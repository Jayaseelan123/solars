import React from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/FadeIn';

const Gallery = () => {
  const images = [
    { src: '/solar_gallery.png', alt: 'Solar Gallery Overview' },
    { src: '/solar_hero_bg.png', alt: 'Solar Panels on Rooftop' },
    { src: 'https://images.unsplash.com/photo-1611365892502-8646b97607fc?w=1000&q=80', alt: 'Solar Field at Sunset' },
    { src: 'https://images.unsplash.com/photo-1613665813446-82a78c468e1d?w=1000&q=80', alt: 'Technician Inspecting Solar Panels' },
    { src: 'https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?w=1000&q=80', alt: 'Solar Array in Desert' },
    { src: 'https://images.unsplash.com/photo-1548611635-b6e7827d7d4a?w=1000&q=80', alt: 'Closeup of Solar Cells' },
    { src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1000&q=80', alt: 'Solar Panels and Blue Sky' },
    { src: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=1000&q=80', alt: 'Solar Farm with Mountains' },
    { src: 'https://images.unsplash.com/photo-1509391366360-525c539d1e50?w=1000&q=80', alt: 'Solar Installation on Commercial Roof' },
  ];

  return (
    <div>
      <div className="page-header" style={{background: 'linear-gradient(135deg, var(--grey-light) 0%, var(--primary-light) 100%)'}}>
        <FadeIn direction="up">
          <h1 className="page-title">Project Gallery</h1>
          <p className="section-subtitle">Visual highlights of our state-of-the-art solar installations.</p>
        </FadeIn>
      </div>

      <section className="section">
        <div className="container">
          <StaggerContainer className="grid grid-3" style={{gap: '30px'}}>
            {images.map((img, idx) => (
              <StaggerItem key={idx} style={{
                borderRadius: 'var(--border-radius)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-md)',
                height: '350px',
                position: 'relative',
                cursor: 'pointer'
              }}>
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
                  onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
