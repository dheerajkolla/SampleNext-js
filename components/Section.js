export default function Section({ id, className, title, children }) {
  return (
    <section id={id} className={className}>
      <h1>{title}</h1>
      <p style={{ maxWidth: "600px", margin: "20px auto" }}>
        {children}
      </p>
    </section>
  );
}