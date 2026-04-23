import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* HOME */}
      <section id="home">
        <div className="hero">
          {/* LEFT CONTENT */}
          <div className="hero-text">
            <h1>Reliable Insurance for Your Peace of Mind</h1>

            <p>
              We provide tailored insurance solutions designed to protect you,
              your family, and your future with clarity, confidence, and long-term support.
            </p>

            <p>
              Our mission is to simplify insurance by offering honest guidance,
              transparent policy explanations, and personalized recommendations
              based on your needs and budget.
            </p>

            <p>
              Whether you're planning for life coverage, health protection,
              or financial security, we ensure you make informed decisions without confusion or pressure.
            </p>

            <p>
              ✔ Trusted insurance guidance <br />
              ✔ Affordable and flexible plans <br />
              ✔ Quick claim support assistance <br />
              ✔ Dedicated customer support
            </p>

            <p>
              We believe insurance should bring peace of mind—not stress.
              That’s why we focus on clarity, trust, and long-term relationships.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="hero-img">
            <Image
              src="/insurance-new.jpg"
              alt="Insurance"
              width={420}
              height={260}
              style={{ borderRadius: "12px" }}
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <h1 style={{ textAlign: "center" }}>About</h1>

        <p style={{ textAlign: "center", maxWidth: "700px", margin: "20px auto" }}>
          We are experienced insurance marketing professionals dedicated to helping
          individuals, families, and businesses find the right protection plans
          with complete clarity and confidence.
        </p>

        <p style={{ textAlign: "center", maxWidth: "700px", margin: "20px auto" }}>
          With years of industry experience, we understand that every client has
          unique financial goals and risks. That’s why we take a personalized approach
          instead of one-size-fits-all solutions.
        </p>

        <p style={{ textAlign: "center", maxWidth: "700px", margin: "20px auto" }}>
          Our services include guidance on life insurance, health coverage,
          vehicle protection, and long-term financial planning strategies.
          We ensure that every policy is explained in simple terms so you always
          know exactly what you're choosing.
        </p>

        <p style={{ textAlign: "center", maxWidth: "700px", margin: "20px auto" }}>
          Our commitment is built on:
        </p>

        <p style={{ textAlign: "center", maxWidth: "700px", margin: "20px auto" }}>
          ✔ Transparency in every step <br />
          ✔ Honest recommendations, not pressure sales <br />
          ✔ Fast and reliable support <br />
          ✔ Long-term client relationships
        </p>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="testimonials">
        <h1>Client Testimonials</h1>

        <div className="testimonial-container">
          <div className="testimonial-card">
            <p>
              "Very helpful and professional. I understood my options clearly and
              chose the right plan."
            </p>
            <h4>- David K.</h4>
          </div>

          <div className="testimonial-card">
            <p>
              "Smooth experience from start to finish. Highly recommended for
              insurance guidance."
            </p>
            <h4>- Emily R.</h4>
          </div>

          <div className="testimonial-card">
            <p>
              "Trustworthy and responsive. Made everything simple and easy to
              understand."
            </p>
            <h4>- Jason M.</h4>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <h1 style={{ textAlign: "center" }}>Contact</h1>
        <p style={{ textAlign: "center" }}>Phone: +1 234 567 890</p>
        <p style={{ textAlign: "center" }}>Email: agent@email.com</p>
      </section>
    </>
  );
}