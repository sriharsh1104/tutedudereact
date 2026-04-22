function Section({ title, children }) {
    return (
      <Section className="section">
        <h2 className="section-title">{title}</h2>
        <div className="section-content">{children}</div>
      </Section>
    );
  }
  export default Section;