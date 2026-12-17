import { DesignGallery } from '../components/gallery/DesignGallery';

export function DesignSection() {
  return (
    <section id="design" className="studio-section design-section" aria-labelledby="design-heading">
      <div className="section-container">
        <header className="design-header">
          <span className="studio-mono studio-index">02 / VISUAL WORK</span>
          <h2 id="design-heading" className="studio-display">Beyond<br />Code<span>.</span></h2>
          <p>Posters, identities and event work collected from student communities and personal projects.</p>
        </header>
        <DesignGallery />
      </div>
    </section>
  );
}
