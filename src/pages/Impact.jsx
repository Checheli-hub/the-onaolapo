import React, { useRef } from "react";
import { Link } from "react-router-dom";
import "./Impact.css";

const testimonials = [
  {
    quote:
      "I used to be shy about speaking in front of people, but I have learned that my opinion matters too. I feel more confident sharing my thoughts now.",
    name: "Amina",
    role: "Young Participant",
  },
  {
    quote:
      "I have learned so many things about keeping myself safe and knowing when to speak up. I think every child should have the chance to learn these things.",
    name: "Racheal",
    role: "Young Participant",
  },
  {
    quote:
      "What I like most is learning that girls can have big dreams and work towards them. I want to keep learning and become someone who can help other children.",
    name: "Kemi",
    role: "Young Participant",
  },
  {
    quote:
      "I want children to feel safe wherever they are. Every child should be listened to, treated with respect and given the chance to do something great.",
    name: "Seun",
    role: "Young Participant",
  },
];

function Impact() {
  const testimonialRef = useRef(null);

  const scrollTestimonials = (direction) => {
    if (testimonialRef.current) {
      testimonialRef.current.scrollBy({
        left: direction * testimonialRef.current.clientWidth * 0.8,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="impact-page">
      <section className="impact-hero">
        <div className="impact-hero-content">
          <p className="impact-eyebrow">OUR IMPACT · OUR PURPOSE</p>
          <h1>Every Child Deserves a Future Full of Possibilities.</h1>
          <p>
            Every child deserves to feel safe, find their voice and discover
            what they are capable of becoming. At The Onaolapo, we are committed
            to protecting childhood, empowering young people and building
            communities where children can thrive.
          </p>
          <a href="#impact-numbers" className="impact-primary-btn">
            Discover Our Impact
          </a>
        </div>

        <div className="impact-hero-highlight">
          <span>OUR BELIEF</span>
          <h2>Every child matters. Every future counts.</h2>
          <p>
            A better world for children begins when we listen, protect and
            create opportunities for them to grow.
          </p>
        </div>
      </section>

      <section className="impact-numbers" id="impact-numbers">
        <div className="impact-section-heading">
          <p className="impact-eyebrow">THE DIFFERENCE WE ARE MAKING</p>
          <h2>Our Impact in Numbers</h2>
          <p>
            These figures represent the reach of our work and our ongoing
            commitment to children and young people.
          </p>
        </div>

        <div className="impact-stats-grid">
          <article className="impact-stat-card">
            <span className="impact-stat-number">10,000+</span>
            <h3>Children Reached</h3>
            <p>
              Extending awareness, support and advocacy to children and
              communities.
            </p>
          </article>

          <article className="impact-stat-card">
            <span className="impact-stat-number">15+</span>
            <h3>Volunteers Worldwide</h3>
            <p>
              People giving their time, skills and commitment to support
              children's wellbeing.
            </p>
          </article>

          <article className="impact-stat-card">
            <span className="impact-stat-number">100+</span>
            <h3>Girl-Child Rescue Cases</h3>
            <p>
              Cases reflecting our commitment to protecting vulnerable girls and
              supporting their safety.
            </p>
          </article>
        </div>
      </section>

      <section className="impact-focus">
        <div className="impact-section-heading">
          <p className="impact-eyebrow">WHAT DRIVES OUR WORK</p>
          <h2>Where Our Impact Matters Most</h2>
          <p>
            We focus on the issues that shape children's safety, development and
            opportunities.
          </p>
        </div>

        <div className="impact-focus-grid">
          <article className="impact-focus-card">
            <span>01</span>
            <h3>Child Protection</h3>
            <p>
              Promoting children's safety, rights and wellbeing while raising
              awareness about abuse, exploitation and trafficking.
            </p>
          </article>

          <article className="impact-focus-card">
            <span>02</span>
            <h3>Girl-Child Empowerment</h3>
            <p>
              Helping girls recognise their worth, discover their potential and
              have the opportunity to shape their futures.
            </p>
          </article>

          <article className="impact-focus-card">
            <span>03</span>
            <h3>Education and Opportunity</h3>
            <p>
              Encouraging learning, mentorship, leadership and opportunities
              that help young people build confidence and grow.
            </p>
          </article>

          <article className="impact-focus-card">
            <span>04</span>
            <h3>Stronger Communities</h3>
            <p>
              Encouraging families, individuals and organisations to work
              together to create safer environments for children.
            </p>
          </article>
        </div>
      </section>

      <section className="impact-approach">
        <div className="impact-approach-heading">
          <p className="impact-eyebrow">FROM PURPOSE TO ACTION</p>
          <h2>How We Make Change Happen</h2>
          <p>
            Meaningful change takes awareness, support and people who are
            willing to take action.
          </p>
        </div>

        <div className="impact-approach-list">
          <article>
            <span>01</span>
            <div>
              <h3>Raise Awareness</h3>
              <p>
                Start important conversations, share knowledge and help
                communities understand the challenges children face.
              </p>
            </div>
          </article>

          <article>
            <span>02</span>
            <div>
              <h3>Build Support</h3>
              <p>
                Bring individuals, volunteers and organisations together around
                a shared commitment to children's welfare.
              </p>
            </div>
          </article>

          <article>
            <span>03</span>
            <div>
              <h3>Inspire Action</h3>
              <p>
                Turn concern into meaningful involvement through advocacy,
                volunteering, education and community participation.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="impact-testimonials">
        <div className="impact-testimonials-heading">
          <div>
            <p className="impact-eyebrow">YOUNG VOICES</p>
            <h2>Every Child Has a Story to Tell.</h2>
            <p>
              Children's voices deserve to be heard. Their hopes, ideas and
              experiences remind us why this work matters.
            </p>
          </div>

          <div className="testimonial-controls">
            <button
              type="button"
              aria-label="Scroll testimonials left"
              onClick={() => scrollTestimonials(-1)}
            >
              &#8592;
            </button>
            <button
              type="button"
              aria-label="Scroll testimonials right"
              onClick={() => scrollTestimonials(1)}
            >
              &#8594;
            </button>
          </div>
        </div>

        <div className="testimonial-carousel" ref={testimonialRef}>
          {testimonials.map((testimonial, index) => (
            <article className="testimonial-card" key={testimonial.name}>
              <span className="testimonial-quote-mark">“</span>
              <p className="testimonial-quote">{testimonial.quote}</p>

              <div className="testimonial-author">
                <div className="testimonial-avatar">{testimonial.name[0]}</div>
                <div>
                  <h3>{testimonial.name}</h3>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="impact-cta">
        <p className="impact-eyebrow">BE PART OF THE DIFFERENCE</p>
        <h2>Help Us Build a Safer, Brighter Future.</h2>
        <p>
          Every person has something to contribute. Give your time, share your
          voice or support our mission. Together, we can help create a world
          where every child has the opportunity to thrive.
        </p>
        <Link to="/getInvolved" className="impact-cta-btn">
          Be Part of the Change
        </Link>
      </section>
    </main>
  );
}

export default Impact;
