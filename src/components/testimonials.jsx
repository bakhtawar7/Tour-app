import "./testimonials.css";

// testimonials no longer imports the data file itself, it receives the
// list as a prop from home, which received it from app - that hand-off
// chain is the props drilling this project is meant to demonstrate
function Testimonials({ testimonials }) {
  return (
    <section className="section testimonials">
      <div className="wrap">
        <p className="eyebrow">Field notes</p>
        <h2 className="sectiontitle">What travelers say when they get back</h2>
        <div className="routeline"></div>

        <div className="testimonialgrid">
          {testimonials.map((t) => (
            <div className="testimonialcard" key={t.name}>
              <p className="testimonialquote">"{t.quote}"</p>
              <div className="testimonialperson">
                <img src={t.avatar} alt={t.name} />
                <div>
                  <p className="testimonialname">{t.name}</p>
                  <p className="testimonialtrip">{t.trip}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
