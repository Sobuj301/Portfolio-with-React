import { useState } from "react";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(form); // later email send korba

    alert("Message sent!");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-base-200 p-6 rounded-xl space-y-4"
    >

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        className="input input-bordered w-full"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={form.email}
        onChange={handleChange}
        className="input input-bordered w-full"
        required
      />

      <textarea
        name="message"
        placeholder="Your Message"
        value={form.message}
        onChange={handleChange}
        className="textarea textarea-bordered w-full"
        rows="4"
        required
      />

      <button type="submit" className="btn btn-primary w-full">
        Send Message
      </button>

    </form>
  );
};

export default ContactForm;