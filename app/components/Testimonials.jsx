"use client";

import { useState } from "react";
import "./Testimonials.css";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Barbre",
    role: "Brianna  |  Industry: Fashion & Apparel",
    image: "/image/Client_6.jpeg",
    title: "Professional work and smooth communication",
    text: "Working with DigitalXAbhi has been an excellent experience. Abhishek and his team helped us maintain consistent sales through both Meta Ads and Google Ads. Their expertise has made a real difference!",
    project: "Performance Marketing",
    initials: "B",
  },
 
  {
    id: 2,
    name: "Steam Tech",
    role: "Kurt Hajroja  |  Industry: Industrial Cleaning Equipment",
    title: "Exactly what our business needed",
    image: "/image/Client_2.jpeg",
    text: "Abhishek and his team completely transformed our website and social media marketing. Their creativity and marketing expertise helped us generate numerous leads for our e-commerce business. We're extremely impressed with their work!",
    project: "Performance Marketing",
    initials: "ST",
  },
  {
    id: 3,
    name: "Le Rose Real Estate",
    role: "Ibrahim Alsadoon  |  Industry: Real Estate",
    title: "Highly recommended for web solutions",
    image: "/image/Client_7.jpeg",
    text: "Replace this with an actual testimonial from your client, including their experience and feedback.",
    project: "UI/UX, Web Development, Digital marketing",
    initials: "LR",
  },
   {
    id: 4,
    name: "Parsana Wellness",
    role: "Parsana Family  |  Industry: Health & Wellness",
    image: "/image/Client_1.jpeg",
    title: "A great experience working together",
    text: "Working with Abhishek and his team has been an amazing experience. We struggled to generate direct website sales, but their full-funnel marketing strategy helped us achieve an impressive 8X ROAS. Highly recommended!",
    project: "Meta Ads",
    initials: "PW",
  },
  {
    id: 5,
    name: "Hindustan Expedition",
    role: "Client: Shrikant Rajan  |  Industry: Travel & Tourism",
    title: "A reliable technology partner",
    image: "/image/Client_3.jpeg",
    text: "Abhishek and his team are highly professional and understand the travel industry very well. They helped us improve our online presence, generate quality leads, and increase business conversions. A great team to work with!",
    project: "Meta Ads, Custom Web Development",
    initials: "HE",
  },
  {
    id: 6,
    name: "Tripapeg",
    role: "Client: Nidhi  |  Industry: Travel & Tourism",
    title: "A reliable technology partner",
    image: "/image/Client_5.jpeg",
    text: "I was struggling to generate quality leads despite trying several marketing approaches. DigitalXAbhi understood my challenges and implemented the right strategy. Now, we're generating better leads and growing our agency revenue!”",
    project: "Google Ads",
    initials: "T",
  },
  {
    id: 7,
    name: "Trip For Adventure",
    role: "Prashant Pathak  |  Industry: Travel & Tourism",
    title: "A reliable technology partner",
    image: "/image/Client_4.jpeg",
    text: "Abhishek did more than build an online presence for my travel startup. He created a marketing funnel that helped us attract potential customers and generate valuable leads. I'm really happy with the results!",
    project: "Full Digital Marketing",
    initials: "TA",
  },
  {
    id: 8,
    name: "BARIQ",
    role: "Client: Maleeha Khan  |  Industry: Jewellery",
    title: "A reliable technology partner",
    image: "/image/Client_08.jpeg",
    text: "I was spending heavily on ads but struggling to generate sales for my jewellery business. DigitalXAbhi helped me build the right marketing setup and improve my advertising strategy. Now, we're generating better sales and revenue!",
    project: "Tik Tok Ads, Meta Ads",
    initials: "B",
  },
];

export default function Testimonials() {
  const [selected, setSelected] = useState(null);

  // Duplicate cards for seamless infinite scrolling
  const sliderItems = [...testimonials, ...testimonials];

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-header">
        <span className="testimonials-tag">CLIENT STORIES</span>

        <h2>
          Don't Just Take Our Word.
          <br />
          <span>Hear It From Our Clients.</span>
        </h2>

        <p>Real experiences and feedback from people we've worked with.</p>
      </div>

      <div className="testimonial-slider">
        <div className="testimonial-track">
          {sliderItems.map((item, index) => (
            <button
              type="button"
              className="testimonial-card"
              key={`${item.id}-${index}`}
              onClick={() => setSelected(item)}
              aria-label={`Read full testimonial from ${item.name}`}
            >
              <div className="testimonial-card-top">
                <span className="testimonial-project">{item.project}</span>
                <span className="testimonial-arrow">↗</span>
              </div>

              <div className="testimonial-card-content">
                <div className="testimonial-quote">“</div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>

                <span className="read-more">Read full story ↗</span>
              </div>

              <div className="testimonial-user">
                <div className="testimonial-avatar">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={45}
                    height={45}
                    className="testimonial-avatar"
                  />
                </div>

                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="testimonial-bottom">
        <span>Hover to explore</span>
        <span className="testimonial-line"></span>
        <span>Click to read the full story</span>
      </div>

      {selected && (
        <div
          className="testimonial-modal-overlay"
          onClick={() => setSelected(null)}
        >
          <div
            className="testimonial-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="testimonial-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="testimonial-close"
              onClick={() => setSelected(null)}
              aria-label="Close testimonial"
            >
              ×
            </button>

            <span className="testimonials-tag">CLIENT TESTIMONIAL</span>

            <div className="modal-quote">“</div>

            <h2 id="testimonial-modal-title">{selected.title}</h2>

            <p className="modal-full-text">{selected.text}</p>

            <div className="modal-client">
              <div className="testimonial-avatar">
                <Image
                  src={selected.image}
                  alt={selected.name}
                  width={45}
                  height={45}
                  className="testimonial-avatar"
                />
              </div>

              <div>
                <h4>{selected.name}</h4>
                <span>{selected.role}</span>
              </div>
            </div>

            <div className="modal-project">Project: {selected.project}</div>
          </div>
        </div>
      )}
    </section>
  );
}
