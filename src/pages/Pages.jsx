import React from "react";
import { PageHero, SectionTitle, CTA } from "../components/Layout.jsx";
import {
  BookOpen,
  Palette,
  Heart,
  Users,
  Music,
  Leaf,
  ShieldCheck,
  Clock,
  Star,
  Shapes,
  Blocks,
  Globe,
  Camera,
} from "lucide-react";
const photo = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
const programs = [
  [
    "Play Group",
    "2–3 years",
    "A gentle first step into a world of friends, play and discovery.",
    "🧸",
  ],
  [
    "Nursery",
    "3–4 years",
    "Building language, confidence and curiosity through joyful routines.",
    "🌱",
  ],
  [
    "Kindergarten",
    "4–6 years",
    "A strong foundation in early literacy, numeracy and creative thinking.",
    "🎨",
  ],
  [
    "Day Care",
    "2–8 years",
    "A warm, safe and engaging space for care beyond school hours.",
    "☀️",
  ],
];
const activities = [
  [
    "Practical Life",
    "Everyday tasks build focus, coordination and independence.",
  ],
  [
    "Sensorial Exploration",
    "Hands-on materials help children notice, compare and understand.",
  ],
  [
    "Language & Literacy",
    "Stories, sounds and conversation nurture confident communicators.",
  ],
  [
    "Math & Logic",
    "Concrete experiences make numbers and patterns meaningful.",
  ],
  ["Art & Music", "Creative expression gives every child a voice."],
  [
    "Nature & Discovery",
    "Outdoor exploration inspires questions and care for our world.",
  ],
];
function Cards({ items }) {
  return (
    <div className="cards">
      {items.map((x, i) => (
        <article className="info-card" key={x[0]}>
          <div className="card-icon">{x[3] || ["✿", "✦", "◉", "♡"][i % 4]}</div>
          <h3>{x[0]}</h3>
          {x[1] && <div className="muted small">{x[1]}</div>}
          <p>{x[2]}</p>
          {/* <a href="/admissions" className="text-link">
            Discover more ↗
          </a> */}
        </article>
      ))}
    </div>
  );
}
export function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="wrap home-grid">
          <div className="home-copy">
            <div className="eyebrow">A LITTLE PLACE FOR BIG DREAMS</div>
            <h1>
              Big smiles.
              <br />
              <em>Bright futures.</em>
            </h1>
            <p>
              At Creative Minds Play School, every day is a new chance to wonder, explore and
              grow. We make learning feel like the best kind of adventure.
            </p>
            <div className="actions">
              {/* <a className="btn" href="/admissions">
                Explore admissions ↗
              </a> */}
              <a className="btn btn-outline" href="/about">
                Discover Creative Minds Play School
              </a>
            </div>
            <div className="trust-row">
              <span>✦ Caring educators</span>
              <span>✦ Playful learning</span>
              <span>✦ Every child matters</span>
            </div>
          </div>
          <div className="hero-image">
            <img
              src={photo("photo-1503454537195-1dcabb73ffb9")}
              alt="Young child smiling outdoors"
            />
            <div className="floating-note">
              <b>Curiosity lives here!</b>
              <span>Little steps, lovely discoveries.</span>
            </div>
            <span className="sunburst">✳</span>
          </div>
        </div>
      </section>
      <section className="stats wrap">
        <div>
          <b>✳</b>
          <span>Child-first approach</span>
        </div>
        <div>
          <b>♥</b>
          <span>Warm, caring community</span>
        </div>
        <div>
          <b>∞</b>
          <span>Room to explore</span>
        </div>
        <div>
          <b>✦</b>
          <span>Learning through play</span>
        </div>
      </section>
      <section className="section wrap">
        <SectionTitle
          eyebrow="A PLACE TO BELONG"
          title="A joyful start to a lifelong journey"
          desc="We bring together caring relationships, hands-on discovery and thoughtful teaching to help every child flourish."
        />
        <div className="feature-grid">
          <img
            className="feature-photo"
            src={photo("photo-1502086223501-7ea6ecd79368")}
            alt="Children exploring outdoors"
          />
          <div className="feature-copy">
            <div className="eyebrow">OUR PHILOSOPHY</div>
            <h2>
              Little hands learn by doing. Little minds grow by wondering.
            </h2>
            <p>
              Children learn best when they feel safe, seen and inspired. Our
              classrooms invite them to ask questions, make choices, work
              together and celebrate progress at their own pace.
            </p>
            <ul className="check-list">
              <li>Play-based, hands-on experiences</li>
              <li>Respect for each child's unique pace</li>
              <li>Strong partnership with families</li>
            </ul>
            <a className="text-link" href="/about">
              More about our approach ↗
            </a>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="wrap">
          <SectionTitle
            eyebrow="GROW AT YOUR OWN PACE"
            title="A program for every little milestone"
            desc="Thoughtfully planned experiences for each stage of early childhood."
          />
          <Cards items={programs.slice(0, 4)} />
          <div className="center">
            <a className="btn btn-outline" href="/programs">
              View all programs ↗
            </a>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <div className="quote-panel">
          <div className="quote-mark">“</div>
          <h2>Every child is a different kind of wonderful.</h2>
          <p>
            We make space for their questions, their ideas and their
            one-of-a-kind way of seeing the world.
          </p>
          <a className="text-link" href="/activities">
            Explore learning at Creative Minds Play School ↗
          </a>
          <div className="quote-doodle">✿</div>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function About() {
  return (
    <>
      <PageHero
        title="About Creative Minds Play School"
        desc="A caring community where childhood is celebrated and every learner is encouraged to shine."
      />
      <section className="section wrap feature-grid">
        <img
          className="feature-photo"
          src={photo("photo-1472162072942-cd5147eb3902")}
          alt="Children learning together"
        />
        <div className="feature-copy">
          <div className="eyebrow">OUR STORY</div>
          <h2>Learning with purpose. Growing with joy.</h2>
          <p>
            Creative Minds Play School is imagined as a welcoming early-learning community built
            around the belief that childhood should be full of wonder. We
            combine purposeful play, caring guidance and age-appropriate
            experiences to support the whole child.
          </p>
          <p>
            Our goal is simple: help children become curious, capable, kind and
            confident.
          </p>
        </div>
      </section>
      <section className="section soft">
        <div className="wrap">
          <SectionTitle
            eyebrow="WHAT GUIDES US"
            title="The values behind every little moment"
          />
          <div className="values-grid">
            {[
              [
                "♡",
                "Belonging",
                "Every child deserves to feel welcomed and valued.",
              ],
              [
                "✦",
                "Curiosity",
                "Questions and exploration are at the heart of learning.",
              ],
              [
                "☀",
                "Confidence",
                "We encourage children to try, practise and celebrate.",
              ],
              [
                "♧",
                "Kindness",
                "Empathy, respect and friendship shape our community.",
              ],
            ].map((v) => (
              <div className="value" key={v[1]}>
                <b>{v[0]}</b>
                <h3>{v[1]}</h3>
                <p>{v[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Programs() {
  return (
    <>
      <PageHero
        title="Our Programs"
        desc="A thoughtful pathway from first friendships to confident school readiness."
      />
      <section className="section wrap">
        <SectionTitle
          eyebrow="LEARNING JOURNEYS"
          title="The right support for every stage"
          desc="Our age bands are a guide. We work with families to understand each child's readiness and needs."
        />
        <div className="program-list">
          {programs.map((p, i) => (
            <article className="program-row" key={p[0]}>
              <div className="program-emoji">{p[3]}</div>
              <div>
                <div className="eyebrow">{p[1]}</div>
                <h2>{p[0]}</h2>
                <p>{p[2]}</p>
              </div>
              {/* <a className="round-arrow" href="/admissions">
                ↗
              </a> */}
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Activities() {
  return (
    <>
      <PageHero
        title="Learning through Discovery"
        desc="Hands-on experiences that turn everyday moments into meaningful learning."
      />
      <section className="section wrap">
        <SectionTitle
          eyebrow="EXPLORE & CREATE"
          title="Many ways to learn, many ways to shine"
        />
        <Cards items={activities} />
      </section>
      <section className="section soft">
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <div className="eyebrow">MONTESSORI-INSPIRED MATERIALS</div>
            <h2>Touch it. Try it. Understand it.</h2>
            <p>
              Children explore purposeful materials that invite sorting,
              sequencing, matching, building and problem-solving. Educators
              introduce each activity and allow time for practice and
              independent discovery.
            </p>
            <a className="text-link" href="/gallery">
              See learning moments ↗
            </a>
          </div>
          <img
            className="feature-photo"
            src={photo("photo-1509062522246-3755977927d7")}
            alt="Classroom learning materials"
          />
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Staff() {
  const people = [
    ["School Leadership", "Guiding our vision with care and purpose."],
    ["Early Years Educators", "Creating warm, engaging learning experiences."],
    [
      "Activity Facilitators",
      "Bringing movement, music and creativity to life.",
    ],
    ["Family Support Team", "Working closely with parents and caregivers."],
  ];
  return (
    <>
      <PageHero
        title="Our People"
        desc="The caring adults who make every school day feel welcoming, safe and inspiring."
      />
      <section className="section wrap">
        <SectionTitle
          eyebrow="A TEAM THAT CARES"
          title="Growing together, every day"
          desc="Our team profile below is sample content. Replace it with your actual staff names, photos and qualifications before publishing."
        />
        <div className="team-grid">
          {people.map((p, i) => (
            <article className="team-card" key={p[0]}>
              <div className="team-avatar">{["🌼", "🌻", "🌷", "🌺"][i]}</div>
              <h3>{p[0]}</h3>
              <p>{p[1]}</p>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Celebrations() {
  const events = [
    [
      "June",
      "World Environment Day",
      "Nature crafts and little green actions.",
    ],
    [
      "August",
      "Independence Day",
      "Stories, songs and colours of our country.",
    ],
    [
      "September",
      "Grandparents Day",
      "A special morning of stories and smiles.",
    ],
    [
      "October",
      "Festival of Lights",
      "Creative activities celebrating light and togetherness.",
    ],
    [
      "November",
      "Children’s Day",
      "A day full of games, music and joyful surprises.",
    ],
    [
      "March",
      "Spring Celebration",
      "Welcoming the season with art and outdoor play.",
    ],
  ];
  return (
    <>
      <PageHero
        title="Celebrations & Events"
        desc="Little memories, big smiles and moments that bring our school community together."
      />
      <section className="section wrap">
        <SectionTitle
          eyebrow="OUR SCHOOL CALENDAR"
          title="A year full of reasons to celebrate"
          desc="Sample events only. Dates and celebrations will be updated in the annual school calendar."
        />
        <div className="event-list">
          {events.map((e, i) => (
            <div className="event-row" key={e[1]}>
              <span className="event-month">{e[0]}</span>
              <div>
                <h3>{e[1]}</h3>
                <p>{e[2]}</p>
              </div>
              <span className="event-symbol">
                {["🌿", "🇮🇳", "💛", "🪔", "🎈", "🌸"][i]}
              </span>
            </div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Fees() {
  const rows = [
    ["Play Group", "2–3 years", "Contact school"],
    ["Nursery", "3–4 years", "Contact school"],
    ["Kindergarten", "4–6 years", "Contact school"],
    ["Day Care", "As required", "Contact school"],
  ];
  return (
    <>
      <PageHero
        title="Fee Structure"
        desc="Clear information helps families plan with confidence."
      />
      <section className="section wrap">
        <SectionTitle
          eyebrow="SCHOOL FEES"
          title="Find the right program for your family"
          desc="The figures below are intentionally not published as actual fees. Contact the school for the current approved fee schedule."
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Program</th>
                <th>Age guide</th>
                <th>Fee details</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c) => (
                    <td key={c}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="note">
          Fees may vary by program, schedule and optional services. Please
          request the official fee sheet from the admissions team.
        </div>
        
      </section>
      <CTA />
    </>
  );
}
export function Gallery() {
  const imgs = [
    "photo-1503454537195-1dcabb73ffb9",
    "photo-1502086223501-7ea6ecd79368",
    "photo-1472162072942-cd5147eb3902",
    "photo-1509062522246-3755977927d7",
    "photo-1503676260728-1c00da094a0b",
    "photo-1503919005314-30d93d07d823",
  ];
  return (
    <>
      <PageHero
        title="Our Gallery"
        desc="A glimpse into the joyful moments, discoveries and friendships of school life."
      />
      <section className="section wrap">
        <SectionTitle
          eyebrow="LITTLE MOMENTS, BIG MEMORIES"
          title="Life at Creative Minds Play School"
          desc="Replace these sample photos with your own school photographs after obtaining parent or guardian consent."
        />
        <div className="gallery-grid">
          {imgs.map((id, i) => (
            <img
              key={id}
              src={photo(id)}
              alt={`Creative Minds Play School sample gallery ${i + 1}`}
            />
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Admissions() {
  return (
    <>
      <PageHero
        title="Admissions"
        desc="We would love to meet your family and help you find the right start for your child."
      />
      <section className="section wrap two-col">
        <div>
          <div className="eyebrow">YOUR JOURNEY STARTS HERE</div>
          <h2>Come curious. Leave inspired.</h2>
          <p>
            Our admissions team will help you understand our programs, daily
            routine and the best next steps for your child.
          </p>
          <ol className="steps">
            <li>
              <b>Say hello</b>
              <span>Send an enquiry or call our team.</span>
            </li>
            <li>
              <b>Visit Creative Minds Play School</b>
              <span>Explore the classrooms and meet our educators.</span>
            </li>
            <li>
              <b>Choose a program</b>
              <span>Discuss age group, schedule and availability.</span>
            </li>
            <li>
              <b>Complete enrolment</b>
              <span>Submit the required forms and documents.</span>
            </li>
          </ol>
        </div>
        <EnquiryForm />
      </section>
      <CTA />
    </>
  );
}
export function EnquiryForm() {
  return (
    <form
      className="form-card"
      onSubmit={(e) => {
        e.preventDefault();
        alert(
          "Thank you! This demo form is not connected yet. Please configure a form service before publishing."
        );
      }}
    >
      <h3>Enquire about admissions</h3>
      <label>
        Parent / Guardian name
        <input required placeholder="Your full name" />
      </label>
      <label>
        Phone number
        <input required type="tel" placeholder="+91" />
      </label>
      <label>
        Email address
        <input type="email" placeholder="you@example.com" />
      </label>
      <label>
        Program interested in
        <select defaultValue="">
          <option value="" disabled>
            Select a program
          </option>
          {programs.map((p) => (
            <option key={p[0]}>{p[0]}</option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea rows="3" placeholder="Tell us how we can help" />
      </label>
      <button className="btn" type="submit">
        Send enquiry ↗
      </button>
      <small>
        Demo only: connect this form to Formspree, Basin or a Cloudflare Pages
        Function before launch.
      </small>
    </form>
  );
}
export function Contact() {
  return (
    <>
      <PageHero
        title="Contact Us"
        desc="Questions, visits or admissions — we are happy to hear from you."
      />
      <section className="section wrap two-col">
        <div>
          <div className="eyebrow">LET'S CONNECT</div>
          <h2>We’re just a hello away.</h2>
          <p>
            Reach out to arrange a school visit or learn more about our
            programs.
          </p>
          <div className="contact-lines">
            <p>
              📍{" "}
              <span>
                <b>Visit us</b>
                <br />
                12-4-88, Sunshine Road, Madhapur, Hyderabad, Telangana 500081,
                India
              </span>
            </p>
            <p>
              📞{" "}
              <span>
                <b>Call us</b>
                <br />
                +91 98765 43210
              </span>
            </p>
            <p>
              ✉️{" "}
              <span>
                <b>Email us</b>
                <br />
                hello@Creative Minds Play School.example
              </span>
            </p>
            <p>
              🕘{" "}
              <span>
                <b>Office hours</b>
                <br />
                Monday – Saturday, 9:00 AM – 5:00 PM
              </span>
            </p>
          </div>
          <div className="map-placeholder">
            📍 Creative Minds Play School School{" "}
            <small>Replace with your verified Google Maps embed</small>
          </div>
        </div>
        <EnquiryForm />
      </section>
    </>
  );
}
export function NotFound() {
  return (
    <PageHero
      title="Page not found"
      desc="The page you are looking for may have moved."
    />
  );
}
