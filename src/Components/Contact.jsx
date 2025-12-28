import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    car: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted!");

    setFormData({
      name: "",
      car: "",
      message: "",
    });
  };

  return (
    <div style={{ maxWidth: "450px", margin: "40px auto" }}>
      <h1 className="mt-5 mb-3 pt-5 text-white text-center">
        Car <i className="text-warning">Inquiry..!!</i>
      </h1>

      <p className="text-center mb-5 mt-2 text-white-50">
        Fill in your car details to contact us.
      </p>

      <form onSubmit={handleSubmit}>
        <label className="text-white">Your Name :</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          style={box}
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label className="text-white">Car Name / Model :</label>
        <input
          type="text"
          name="car"
          placeholder="e.g., Nexon, Creta, Swift"
          style={box}
          value={formData.car}
          onChange={handleChange}
          required
        />

        <label className="text-white">Your Message :</label>
        <textarea
          name="message"
          placeholder="Write your message..."
          style={{ ...box, height: "100px" }}
          value={formData.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit" style={btn}>
          Submit
        </button>
      </form>
    </div>
  );
};

const box = {
  width: "100%",
  padding: "10px",
  margin: "6px 0 14px 0",
  borderRadius: "4px",
  border: "1px solid #ccc",
  fontSize: "15px",
};

const btn = {
  background: "#0b6efd",
  color: "white",
  padding: "10px 16px",
  borderRadius: "4px",
  border: "none",
  cursor: "pointer",
  width: "100%",
  fontSize: "16px",
};

export default Contact;
