import PageBanner from "../components/pagebanner";
import "./about.css";

const team = [
  {
    name: "Elena Vasquez",
    role: "Founder & route planner",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=500&auto=format&fit=crop",
  },
  {
    name: "Daniel Okafor",
    role: "Head of local partnerships",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&auto=format&fit=crop",
  },
  {
    name: "Sofia Moreau",
    role: "Guide training lead",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=500&auto=format&fit=crop",
  },
];

function About() {
  return (
    <>
      <PageBanner eyebrow="Our story" title="About Trippy" crumb="About" />

      <section className="section aboutintro">
        <div className="wrap aboutintrogrid">
          <div>
            <p className="eyebrow">How this started</p>
            <h2 className="sectiontitle">A trip that got planned badly is the reason we exist</h2>
            <div className="routeline"></div>
            <p>
              Trippy started after a group trip to Peru that went sideways —
              rushed days, a guide who'd never actually done the trek, and a
              schedule built for a brochure instead of real people. The
              founders decided the fix was simple: only run trips they'd
              want to take themselves, with guides who know the ground.
            </p>
            <p>
              Ten years later that's still the whole model. We keep groups
              small, we work with the same local partners year after year,
              and we build in slack for weather, mood, and the occasional
              closed trail. It's a slower way to run a travel company, but
              it's the only way we've found that keeps trips honest.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop"
            alt="travel planning table with maps"
          />
        </div>
      </section>

      <section className="section counters">
        <div className="wrap countersgrid">
          <div>
            <p className="statnum">2016</p>
            <p className="statlabel">Year we started</p>
          </div>
          <div>
            <p className="statnum">32</p>
            <p className="statlabel">Countries covered</p>
          </div>
          <div>
            <p className="statnum">128</p>
            <p className="statlabel">Trips completed</p>
          </div>
          <div>
            <p className="statnum">4.8/5</p>
            <p className="statlabel">Average trip rating</p>
          </div>
        </div>
      </section>

      <section className="section team">
        <div className="wrap">
          <p className="eyebrow">The people behind the routes</p>
          <h2 className="sectiontitle">A small team that actually goes on the trips</h2>
          <div className="routeline"></div>

          <div className="teamgrid">
            {team.map((person) => (
              <div className="teamcard" key={person.name}>
                <img src={person.photo} alt={person.name} />
                <h4>{person.name}</h4>
                <p>{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
