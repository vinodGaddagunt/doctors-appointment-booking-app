import React from "react";
import { useNavigate } from "react-router-dom";

const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();
  return (
    <div
      className="border p-4 rounded shadow hover:bg-gray-50 cursor-pointer"
      onClick={() => navigate(`/doctor/${doctor.id}`)}
    >
      <img src={doctor.image} alt={doctor.name} className="w-24 h-24 rounded-full mb-2" />
      <h2 className="text-lg font-semibold">{doctor.name}</h2>
      <p className="text-sm text-gray-600">{doctor.specialization}</p>
      <p className={`text-sm mt-1 ${doctor.status === "On Leave" ? "text-red-500" : "text-green-600"}`}>{doctor.status}</p>
    </div>
  );
};

export default DoctorCard;