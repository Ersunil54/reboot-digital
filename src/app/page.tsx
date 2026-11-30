
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import MotionEffects from "@/components/MotionEffects";
import CinematicScene from "@/components/CinematicScene";

import {
  getProjects,
  type WordPressProject,
} from "@/lib/wordpress";

export default async function Home() {
  let projects: WordPressProject[] = [];

  try {
    projects = await getProjects();
  } catch (error) {
    console.error("Unable to fetch WordPress projects:", error);
  }

  return (
    <main className="cinematic-page">
      {/* Shared 3D Scene */}
      <CinematicScene />
      
      {/* Scroll Animations */}
      <MotionEffects />

      {/* Header and Hero */}
      <Header />
      <Hero />

      {/* About Section */}
      <section id="intro" className="intro-section">
        <div className="section-label">
          <span className="status-dot"></span>
          ABOUT REBOOT DIGITAL
        </div>

        <h2>
          Ideas into impact.
          <br />
          <span>Digital into growth.</span>
        </h2>

        <p>
          We combine strategy, design, technology and marketing to
          help businesses create meaningful digital experiences.
        </p>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio-section">
        <div className="section-label">
          <span className="status-dot"></span>
          OUR SELECTED WORK
        </div>

        <div className="portfolio-heading">
          <h2>
            Projects that
            <br />
            <span>make an impact.</span>
          </h2>

          <p>
            Explore our latest digital experiences, web applications
            and creative solutions.
          </p>
        </div>

        {projects.length > 0 ? (
          <div className="portfolio-grid">
            {projects.map((project) => {
              const featuredMedia =
                project._embedded?.["wp:featuredmedia"]?.[0];

              const image =
                featuredMedia?.media_details?.sizes?.large?.source_url ||
                featuredMedia?.source_url;

              const description =
                project.acf?.short_description ||
                project.excerpt.rendered
                  .replace(/<[^>]*>/g, "")
                  .trim();

              return (
                <article
                  className="portfolio-card"
                  key={project.id}
                >
                  <a
                    className="portfolio-card-link"
                    href={`/portfolio/${project.slug}`}
                  >
                    <div className="portfolio-image">
                      {image ? (
                        <img
                          src={image}
                          alt={
                            featuredMedia?.alt_text ||
                            project.title.rendered
                          }
                          loading="lazy"
                        />
                      ) : (
                        <div className="portfolio-image-placeholder">
                          REBOOT DIGITAL
                        </div>
                      )}
                    </div>

                    <div className="portfolio-content">
                      <div className="portfolio-meta">
                        <span>
                          {project.acf?.project_category ||
                            "Digital Project"}
                        </span>

                        <span>
                          {project.acf?.project_year || ""}
                        </span>
                      </div>

                      <h3>{project.title.rendered}</h3>

                      <p>{description}</p>

                      <span className="portfolio-link">
                        View Project
                        <span aria-hidden="true">↗</span>
                      </span>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="portfolio-empty">
            Our projects are coming soon. Stay tuned!
          </p>
        )}
      </section>


      {/* OUR SERVICES */}
      <section id="services" className="services-section">
        <div className="section-label">
          <span className="status-dot"></span>
          WHAT WE DO
        </div>

        <div className="services-heading">
          <h2>
            Our services.
            <br />
            <span>Built for growth.</span>
          </h2>

          <p>
            From strategy to execution, we create digital solutions
            that help ambitious businesses move forward.
          </p>
        </div>

        <div className="services-grid">
          <article className="service-card">
            <span className="service-number">01</span>
            <div className="service-icon">✳</div>
            <h3>Web Development</h3>
            <p>
              High-performing, responsive websites built around your
              business goals and customer experience.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card">
            <span className="service-number">02</span>
            <div className="service-icon">⌘</div>
            <h3>WordPress Solutions</h3>
            <p>
              Custom WordPress websites, themes, plugins and
              scalable CMS experiences.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card">
            <span className="service-number">03</span>
            <div className="service-icon">◈</div>
            <h3>Shopify & Ecommerce</h3>
            <p>
              Conversion-focused online stores, custom Shopify
              experiences and ecommerce solutions.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card">
            <span className="service-number">04</span>
            <div className="service-icon">◉</div>
            <h3>UI/UX Design</h3>
            <p>
              Intuitive interfaces and meaningful digital experiences
              designed around your users.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card">
            <span className="service-number">05</span>
            <div className="service-icon">↗</div>
            <h3>SEO & Google Ads</h3>
            <p>
              Search visibility and performance campaigns that help
              attract the right audience.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card">
            <span className="service-number">06</span>
            <div className="service-icon">◎</div>
            <h3>Digital Marketing</h3>
            <p>
              Social media strategy, campaign management and
              digital growth solutions.
            </p>
            <span className="service-arrow">↗</span>
          </article>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="faq-section">
        <div className="faq-layout">
          <div className="faq-intro">
            <div className="section-label">
              <span className="status-dot"></span>
              GOT QUESTIONS?
            </div>

            <h2>
              Frequently
              <br />
              <span>asked questions.</span>
            </h2>

            <p>
              A few things you might want to know before starting
              your next digital project with us.
            </p>
          </div>

          <div className="faq-list">
            <details className="faq-item">
              <summary>
                What services does Reboot Digital offer?
                <span className="faq-toggle"></span>
              </summary>
              <p>
                We offer web development, WordPress development,
                Shopify and ecommerce solutions, UI/UX design,
                SEO, Google Ads and digital marketing.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                Can you build a custom WordPress website?
                <span className="faq-toggle"></span>
              </summary>
              <p>
                Yes. We build custom WordPress websites, themes,
                plugins and CMS solutions tailored to your business
                requirements.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                Do you develop Shopify stores?
                <span className="faq-toggle"></span>
              </summary>
              <p>
                Yes. We work on Shopify store development, theme
                customization, ecommerce experiences and
                integrations.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                How do we get started with a project?
                <span className="faq-toggle"></span>
              </summary>
              <p>
                Share your project requirements with our team.
                We can discuss your goals, scope, timeline and
                the right approach for your project.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                Do you provide ongoing support?
                <span className="faq-toggle"></span>
              </summary>
              <p>
                We can discuss ongoing website maintenance,
                technical support and digital growth services
                based on your requirements.
              </p>
            </details>
          </div>
        </div>
      </section>

{/* FOOTER */}
<Footer />

    </main>
  );
}
