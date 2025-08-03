import React, { useState } from "react";
import { doctors } from "../data/doctors";
import DoctorCard from "../components/DoctorCard";

const Home = () => {
  const [query, setQuery] = useState("");
  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(query.toLowerCase()) ||
    doc.specialization.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Doctors</h1>
      <input
        type="text"
        placeholder="Search by name or specialization"
        className="border px-4 py-2 mb-6 w-full rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
};

export default Home;