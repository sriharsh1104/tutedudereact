//components/Bio.js

function Bio() {
  const bioText =
    "Passinate Frontend developer with 4.8 year's of experiance,creating beautiful ui and responsive web applications";
  const Skills = ["React", "Javascript", "CSS", "Node.js", "GIT"];

  return (
    <div className="bio-section">
      <h3>About Me</h3>
      <p className="bio-text">{bioText}</p>
      <h3>Skills</h3>
      <div className="skills-container">
        {Skills?.map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
export default Bio;
