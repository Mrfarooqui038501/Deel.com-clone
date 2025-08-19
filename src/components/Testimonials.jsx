import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "The best payroll solution, period. We've used every payroll solution out there - Gusto, Rippling, you name it - and Deel is the only one that is simple, easy to use, and global.",
      author: "Jeremy C.",
      position: "CEO, Tech Startup",
      avatar: "JC"
    },
    {
      quote: "Deel makes it easy to send payments to international teams. I've been using Deel for more than 3 years now and would never switch! It's a great product.",
      author: "Katie R.",
      position: "HR Manager",
      avatar: "KR"
    },
    {
      quote: "I found Deel to be an absolute game-changer. The intuitive platform took the daunting task of understanding international payroll and distilled it into a user-friendly interface.",
      author: "Thomas L.",
      position: "Operations Director",
      avatar: "TL"
    },
    {
      quote: "In two years with Deel, I have not encountered a single issue, and the customer service has been exceptional. The proactive assistance has truly elevated my experience.",
      author: "John David Q.",
      position: "Finance Lead",
      avatar: "JQ"
    },
    {
      quote: "Deel has revolutionized the way I manage payroll. It's reliable, user-friendly, and cost-effective, making it an indispensable tool for our global operations.",
      author: "Viviana Hernandez",
      position: "Payroll Specialist",
      avatar: "VH"
    },
    {
      quote: "The platform is incredibly intuitive, making it a breeze for me to navigate and get things done efficiently. On top of that, their customer support is outstanding.",
      author: "Angelie Martinez",
      position: "HR Coordinator",
      avatar: "AM"
    }
  ];

  return (
    <section className="section alt-bg">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Why companies around the world prefer Deel</h2>
          <p className="section-subtitle">See what our clients are saying about their experience with Deel</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.avatar}</div>
                <div className="author-info">
                  <h4>{testimonial.author}</h4>
                  <p>{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;