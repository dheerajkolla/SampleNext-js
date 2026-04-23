"use client";

export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav>
      <a onClick={() => scrollTo("home")}>Home</a>
      <a onClick={() => scrollTo("about")}>About</a>
      <a onClick={() => scrollTo("testimonials")}>Testimonials</a>
      <a onClick={() => scrollTo("contact")}>Contact</a>
    </nav>
  );
}