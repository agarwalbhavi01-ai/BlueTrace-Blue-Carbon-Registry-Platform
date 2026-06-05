import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Registry() {

  const [projects, setProjects] = useState([]);

  const deleteProject = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/projects/${id}`
      );

      fetchProjects();

    } catch (error) {

      console.log(error);

    }

  };

  const fetchProjects = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/projects"
      );

      setProjects(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchProjects();

  }, []);

  return (

    <div className="min-h-screen bg-black text-white px-10 py-16">

      <h1 className="text-5xl font-bold text-cyan-400 mb-12 text-center">
        Carbon Registry
      </h1>

      <div className="grid gap-8">

        {projects.map((project) => (

          <div
            key={project._id}
            className="bg-gray-900 border border-gray-800 rounded-3xl p-8"
          >

            <h2 className="text-3xl font-bold text-cyan-400">
              {project.projectName}
            </h2>

            <p className="text-gray-400 mt-3">
              📍 {project.location}
            </p>

            <p className="text-gray-400 mt-2">
              🌱 {project.ecosystemType}
            </p>

            <p className="text-gray-400 mt-2">
              🌍 Carbon Estimate:{" "}
              {project.carbonEstimate} tons
            </p>

            <p className="text-gray-400 mt-4 leading-relaxed">
              {project.description}
            </p>


            <Link to={`/edit-project/${project._id}`} className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-xl mt-4 mr-3 inline-block">
              Edit
            </Link>
            <button
              onClick={() => deleteProject(project._id)}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl mt-4"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Registry;