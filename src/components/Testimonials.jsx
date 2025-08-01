import React from "react";

const Testimonials = () => {
  const reviews = [
    {
      name: "Aarav Sharma",
      feedback:
        "Intellith Global helped me land my dream job! Their resume service is game-changing.",
    },
    {
      name: "Sneha Patel",
      feedback:
        "As a fresher, I was confused where to start. Intellith made everything easy and professional.",
    },
    {
      name: "Rohit Menon",
      feedback:
        "Brilliant designs, personalized touch, and timely delivery. Highly recommend!",
    },
  ];

  return (
    <section id="testimonials" className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">What People Say</h2>
        <div className="row">
          {reviews.map((review, index) => (
            <div className="col-md-4 mb-3" key={index}>
              <div className="card h-100 glow-hover border-primary">
                <div className="card-body">
                  <h5 className="card-title text-primary">{review.name}</h5>
                  <p className="card-text text-secondary">“{review.feedback}”</p>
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
