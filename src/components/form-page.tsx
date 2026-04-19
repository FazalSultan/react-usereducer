import React, { useState } from "react";

const FormPage = () => {
  const [formdata, setFormData] = useState({
    firstName: "",
    secondName: "",
    gender: "",
    skills: [],
    salary: 70,
    location: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        skills: checked
          ? [...prev.skills, value]
          : prev.skills.filter((s) => s !== value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Basic validation check
    if (!formdata.firstName || !formdata.location) {
      alert("Please fill in required fields.");
      return;
    }
    console.log("Production-ready data: ", formdata);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h1>Application</h1>
      <form onSubmit={handleSubmit}>
        <section>
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            name="firstName"
            value={formdata.firstName}
            onChange={handleChange}
            required
          />
        </section>

        <section>
          <h3>Skills</h3>
          {["javascript", "react", "node"].map((skill) => (
            <label key={skill}>
              <input
                type="checkbox"
                name="skills"
                value={skill}
                onChange={handleChange}
              />
              {skill.charAt(0).toUpperCase() + skill.slice(1)}
            </label>
          ))}
        </section>

        <button type="submit" style={{ marginTop: "20px" }}>
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default FormPage;
