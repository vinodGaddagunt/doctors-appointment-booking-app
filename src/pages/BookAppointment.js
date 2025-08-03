import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { doctors } from "../data/doctors";

const BookAppointment = () => {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id === id);
  const [form, setForm] = useState({ name: "", email: "", datetime: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.datetime) {
      setSubmitted(true);
    }
  };

  if (!doctor) return <p>Doctor not found</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold">Book with {doctor.name}</h1>
      {submitted ? (
        <p className="text-green-600 mt-4">Appointment confirmed for {form.datetime}</p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <input
            name="name"
            placeholder="Your Name"
            className="border px-4 py-2 w-full"
            onChange={handleChange}
            value={form.name}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Your Email"
            className="border px-4 py-2 w-full"
            onChange={handleChange}
            value={form.email}
            required
          />
          <input
            name="datetime"
            type="datetime-local"
            className="border px-4 py-2 w-full"
            onChange={handleChange}
            value={form.datetime}
            required
          />
          <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">
            Confirm Appointment
          </button>
        </form>
      )}
    </div>
  );
};

export default BookAppointment;
