export default function Contact() {
  return (
    <section className="contact">
      <div className="contact-box">
        <h2>Contact Me</h2>

        <div className="contact-list">
          <a
            className="contact-item"
            href="mailto:yoletaaisha@gmail.com"
          >
            <span>Email</span>
            <p>yoletaaisha@gmail.com</p>
          </a>

          <a
            className="contact-item"
            href="https://instagram.com/thetadays"
            target="_blank"
          >
            <span>Instagram</span>
            <p>@thetadays</p>
          </a>

          <a
            className="contact-item"
            href="https://wa.me/6289602265522"
          >
            <span>WhatsApp</span>
            <p>089602265522</p>
          </a>
        </div>
      </div>
    </section>
  );
}

