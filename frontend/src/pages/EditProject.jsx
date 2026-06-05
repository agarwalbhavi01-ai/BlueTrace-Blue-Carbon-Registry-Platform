import { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function EditProject() {

  const { id } = useParams();

  const [projectName, setProjectName] = useState("");
  const [location, setLocation] = useState("");
  const [ecosystemType, setEcosystemType] = useState("");
  const [carbonEstimate, setCarbonEstimate] = useState("");
  const [description, setDescription] = useState("");

  const updateProject = async () => {

    try {

      await axios.put(
        `http://localhost:5000/projects/${id}`,
        {
          projectName,
          location,
          ecosystemType,
          carbonEstimate,
          description
        }
      );

      alert("Project Updated");

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        Edit Project
      </h1>

      <div className="space-y-4">

        <input
          type="text"
          placeholder="Project Name"
          value={projectName}
          onChange={(e) =>
            setProjectName(e.target.value)
          }
          className="w-full p-3 rounded text-black"
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
          className="w-full p-3 rounded text-black"
        />

        <input
          type="text"
          placeholder="Ecosystem Type"
          value={ecosystemType}
          onChange={(e) =>
            setEcosystemType(e.target.value)
          }
          className="w-full p-3 rounded text-black"
        />

        <input
          type="number"
          placeholder="Carbon Estimate"
          value={carbonEstimate}
          onChange={(e) =>
            setCarbonEstimate(e.target.value)
          }
          className="w-full p-3 rounded text-black"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          className="w-full p-3 rounded text-black"
        />

        <button
          onClick={updateProject}
          className="bg-cyan-500 px-6 py-3 rounded-xl text-black font-bold"
        >
          Update Project
        </button>

      </div>

    </div>

  );
}

export default EditProject;