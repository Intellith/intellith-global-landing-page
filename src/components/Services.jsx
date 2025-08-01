import React from "react";

const Services = () => {
  const services = [
    { title: "Resume Creation", desc: "Custom, ATS‑friendly resumes", icon: "📝" },
    { title: "LinkedIn Optimization", desc: "Boost recruiter visibility", icon: "🌐" },
    { title: "Job Search Assistance", desc: "Strategy & support", icon: "🔍" },
    { title: "Tech Teaching", desc: "Python, MySQL, HTML, CSS, ReactJS", icon: "👨‍💻" },
    { title: "English Training", desc: "Speaking & writing fluency", icon: "📚" },
  ];
  return (
    <section id="services" className="py-5">
      <div className="container">
        <h2 className="text-center">Our Services</h2>
        <div className="row">
          {services.map((s, i) => (
            <div className="col-md-4 mb-4" key={i}>
              <div className="card h-100 glow-hover">
                <div className="card-body text-center">
                  <div style={{ fontSize: "2rem" }}>{s.icon}</div>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
