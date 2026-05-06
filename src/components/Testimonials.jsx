import React from 'react';
import './Testimonials.css';
// Agar aapke paas profile pic hai to yahan import karein:
import profilePic from '../assets/pic2.png';

const Testimonials = () => {
  const reviews = [
    {
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime minima dicta amet, molestiae aliquam incidunt suscipit recusandae labore ratione doloremque, architecto et illo minus quo tenetur ducimus, numquam ea! Ipsum corrupti blanditiis!",
      name: "Gladis Lennon",
      role: "Head of SEO"
    },
    {
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio beatae incidunt perferendis soluta facilis voluptas dicta repudiandae quasi asperiores libero, exercitationem molestiae autem sapiente dolore nulla non consequatur. Eaque, dolores.",
      name: "Gladis Lennon",
      role: "Head of SEO"
    },
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi a voluptatum quidem nulla quisquam natus velit provident earum esse, odio numquam labore recusandae similique sunt.",
      name: "Gladis Lennon",
      role: "Head of SEO"
    },
    {
      text: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolore vel quo deserunt quos expedita minima incidunt sed tempora, a architecto consectetur reprehenderit, in repellat voluptatum.",
      name: "Gladis Lennon",
      role: "Head of SEO"
    },
    {
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus doloribus eius aut unde, dolores accusantium!",
      name: "Gladis Lennon",
      role: "Head of SEO"
    },
    {
      text: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eius ut necessitatibus, repudiandae qui dolor minima.",
      name: "Gladis Lennon",
      role: "Head of SEO"
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-grid">
        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>
            <div className="quote-box">
              <p>{review.text}</p>
            </div>
            <div className="user-info">
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop" alt="user" />
              <div>
                <h4>{review.name}</h4>
                <span>{review.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;