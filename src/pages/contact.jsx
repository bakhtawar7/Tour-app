import { useState } from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import PageBanner from "../components/pagebanner";
import "./contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // no backend hooked up here, just showing what a confirmed state looks like
    setSent(true);
  };

  return (
    <>
      <PageBanner eyebrow="Say hello" title="Get in touch" crumb="Contact" />

      <section className="section contactpage">
        <div className="wrap contactgrid">
          <div className="contactinfo">
            <p className="eyebrow">Reach us directly</p>
            <h2 className="sectiontitle">Questions before you book? Ask away</h2>
            <div className="routeline"></div>

            <div className="infoitem">
              <FiMail />
              <div>
                <h4>Email</h4>
                <p>hello@trippy.co</p>
              </div>
            </div>
            <div className="infoitem">
              <FiPhone />
              <div>
                <h4>Phone</h4>
                <p>+1 (415) 555 0148</p>
              </div>
            </div>
            <div className="infoitem">
              <FiMapPin />
              <div>
                <h4>Office</h4>
                <p>219 Harbor Street, Lisbon, Portugal</p>
              </div>
            </div>
          </div>

          <div className="contactformcard">
            {sent ? (
              <div className="sentmessage">
                <h3>Message sent</h3>
                <p>Thanks for reaching out, someone from the team will reply within a day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <label>Full name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                />

                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@email.com"
                />

                <label>Message</label>
                <textarea
                  name="message"
                  rows="5"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us what you're planning"
                ></textarea>

                <button type="submit" className="btn btnprimary">Send message</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
