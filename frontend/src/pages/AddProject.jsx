import { useState } from "react";
import axios from "axios";

function AddProject() {

  const [formData, setFormData] = useState({
    projectName: "",
    location: "",
    ecosystemType: "",
    areaRestored: "",
    carbonEstimate: "",
    description: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/add-project",
        formData
      );

      alert(response.data.message);

      console.log(response.data);

    } catch (error) {

      console.log(error);

      alert("Error submitting project");

    }

  };

  return (

    <div className="min-h-screen bg-black text-white px-6 py-16">

      <div className="max-w-3xl mx-auto bg-gray-900 border border-gray-800 rounded-3xl p-10">

        <h1 className="text-4xl font-bold text-cyan-400 mb-10 text-center">
          Register Blue Carbon Project
        </h1>

        <form className="space-y-6" onSubmit={handleSubmit}>

          <input
            type="text"
            name="projectName"
            placeholder="Project Name"
            onChange={handleChange}
            className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3"
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            onChange={handleChange}
            className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3"
          />

          <select
            name="ecosystemType"
            onChange={handleChange}
            className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3"
          >
            <option value="">Select Ecosystem</option>
            <option>Mangrove</option>
            <option>Seagrass</option>
            <option>Salt Marsh</option>
            <option>Coastal Wetland</option>
          </select>

          <input
  type="text"
  inputMode="numeric"
  name="areaRestored"
  placeholder="Area Restored"
  onChange={handleChange}
  className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3"
/>

         <input
  type="text"
  inputMode="numeric"
  pattern="[0-9]*"
  name="carbonEstimate"
  placeholder="Estimated Carbon Capture"
  onChange={handleChange}
  className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3"
/>

          <textarea
            rows="5"
            name="description"
            placeholder="Project Description"
            onChange={handleChange}
            className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 py-4 rounded-xl text-black font-bold"
          >
            Submit Project
          </button>

        </form>

      </div>

    </div>

  );
}

export default AddProject;