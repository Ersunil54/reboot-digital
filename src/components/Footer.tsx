
export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      {/* FINAL CALL TO ACTION */}
      <div className="footer-cta">
        <div className="section-label">
          <span className="status-dot"></span>
          HAVE A PROJECT IN MIND?
        </div>

        <h2>
          Let's create
          <br />
          <span>something impactful.</span>
        </h2>

        <p>
          Have an idea or a challenge? Let's talk about how
          we can bring your next digital project to life.
        </p>

        <a
          className="footer-cta-button"
          href="mailto:YOUR_EMAIL@example.com"
        >
          Start a Conversation <span>↗</span>
        </a>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <a className="footer-brand" href="/">
          REBOOT<span>DIGITAL.</span>
        </a>

        <p>Digital experiences. Meaningful growth.</p>

        <span className="footer-copyright">
          © 2026 Reboot Digital. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
