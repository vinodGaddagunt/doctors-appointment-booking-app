import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doctors } from "../data/doctors";

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctors.find((doc) => doc.id === id);

  if (!doctor) return <p>Doctor not found</p>;

  return (
    <div>
      <img src={doctor.image} alt={doctor.name} className="w-32 h-32 rounded-full" />
      <h1 className="text-2xl font-bold mt-2">{doctor.name}</h1>
      <p>{doctor.specialization}</p>
      <p className="text-green-600 mt-1">{doctor.status}</p>

      <h2 className="mt-4 font-semibold">Availability</h2>
      <ul>
        {Object.keys(doctor.availability).length === 0 && <li>No upcoming slots</li>}
        {Object.entries(doctor.availability).map(([date, times]) => (
          <li key={date}>
            <strong>{date}:</strong> {times.join(", ")}
          </li>
        ))}
      </ul>

      <button
        onClick={() => navigate(`/book/${doctor.id}`)}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
      >
        Book Appointment
      </button>
    </div>
  );
};

export default DoctorProfile;