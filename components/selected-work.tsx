'use client';

import { Fragment, useState } from 'react';
import Image from 'next/image';
import { site } from '@/content';
import { SectionHeading } from './section-heading';

export function SelectedWork() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="section container" id="work">
      <div className="section-rule" />
      <SectionHeading {...site.work} />
      <div className="project-list">
        {site.work.items.map(item => {
          const caseStudy = 'caseStudy' in item ? item.caseStudy : undefined;
          const bullets = 'bullets' in item && Array.isArray(item.bullets) ? item.bullets as string[] : undefined;
          return (
            <article className="project" key={item.id} data-open={open === item.id}>
            <button className="project-trigger grid" aria-expanded={open === item.id} aria-controls={`preview-${item.id}`} onClick={() => setOpen(open === item.id ? null : item.id)}>
              <span className="label project-number">{item.number}</span>
              <span className="project-copy">
                <span className="project-title">{item.title}</span>
                <span className="project-description">{item.description}</span>
                <span className="label muted">{item.stack}</span>
                {item.remaining && <span className="project-description muted">{item.remaining}</span>}
              </span>
              <span className="project-side">
                <span className="label status">{site.ui.statusLabel}<br />{item.status}</span>
                <span className="hover-preview" aria-hidden="true">
                  <svg viewBox="0 0 180 64" fill="none"><path d="M8 32 H172" stroke="currentColor" strokeWidth="1.5" />{[8, 60, 112, 164].map(x => <rect key={x} x={x} y="26" width="8" height="8" fill="var(--paper-raised)" stroke="currentColor" />)}</svg>
                  <span className="label">{item.preview}</span>
                </span>
                <span className="project-action label">{open === item.id ? site.ui.close : site.ui.open}<span aria-hidden="true">{open === item.id ? ' −' : ' +'}</span></span>
              </span>
            </button>
            <div id={`preview-${item.id}`} hidden={open !== item.id} className="project-detail">
              {caseStudy ? (
                <div className="case-study">
                  <figure className="case-study-media">
                    <div className="case-study-image">
                      <Image src={caseStudy.media.src} alt={caseStudy.media.alt} fill sizes="(max-width: 599px) 100vw, 72vw" unoptimized />
                    </div>
                    <figcaption className="label">{caseStudy.media.caption} <a href={caseStudy.media.href}>Open source asset</a></figcaption>
                  </figure>
                  <div className="case-study-grid">
                    <div className="case-study-section">
                      <h3 className="label">Problem</h3>
                      <p>{caseStudy.problem}</p>
                    </div>
                    <div className="case-study-section">
                      <h3 className="label">What I built</h3>
                      <p>{caseStudy.built}</p>
                    </div>
                    <div className="case-study-section case-study-results">
                      <h3 className="label">Headline results</h3>
                      <ul className="project-bullets">{caseStudy.results.map(result => <li key={result}>{result}</li>)}</ul>
                    </div>
                    <div className="case-study-section">
                      <h3 className="label">What I learned / found</h3>
                      <p>{caseStudy.learning}</p>
                    </div>
                    <div className="case-study-section case-study-limitations">
                      <h3 className="label">Limitations</h3>
                      <p>{caseStudy.limitations}</p>
                    </div>
                  </div>
                  <p className="label case-study-links">{item.links.map((link, index) => <Fragment key={link.href}>{index > 0 && <span aria-hidden="true"> / </span>}<a href={link.href}>{link.label}</a></Fragment>)}</p>
                </div>
              ) : (
                <div className="empty-preview">
                  <h3>{item.preview}</h3>
                  {item.details.map(detail => <p key={detail}>{detail}</p>)}
                  {bullets && <ul className="project-bullets">{bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>}
                  <p className="label">{item.links.map((link, index) => <Fragment key={link.href}>{index > 0 && <span aria-hidden="true"> / </span>}<a href={link.href}>{link.label}</a></Fragment>)}</p>
                </div>
              )}
            </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
