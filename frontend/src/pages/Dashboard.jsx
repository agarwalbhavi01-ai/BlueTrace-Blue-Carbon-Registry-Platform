import { useEffect, useState } from "react";
import axios from "axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function Dashboard() {

  const [projects, setProjects] = useState([]);

  useEffect(() => {

    fetchProjects();

  }, []);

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

  // Dashboard Calculations

  const totalProjects = projects.length;

  const totalCarbon = projects.reduce(
    (sum, project) => sum + Number(project.carbonEstimate),
    0
  );

  const totalArea = projects.reduce(
    (sum, project) => sum + Number(project.areaRestored),
    0
  );

  const ecosystemTypes = new Set(
    projects.map(project => project.ecosystemType)
  ).size;

  // Pie Chart Data

  const ecosystemData = [

    {
      name: "Mangrove",
      value: projects.filter(
        p => p.ecosystemType === "Mangrove"
      ).length
    },

    {
      name: "Seagrass",
      value: projects.filter(
        p => p.ecosystemType === "Seagrass"
      ).length
    },

    {
      name: "Salt Marsh",
      value: projects.filter(
        p => p.ecosystemType === "Salt Marsh"
      ).length
    }

  ];

  const COLORS = [
    "#22d3ee",
    "#06b6d4",
    "#0891b2"
  ];

  return (

    <div className="min-h-screen bg-black text-white px-6 md:px-10 py-12">

      {/* Heading */}

      <div className="mb-16">

        <h1 className="text-5xl font-extrabold text-cyan-400">
          Dashboard
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Real-time analytics and monitoring for blue carbon projects.
        </p>

      </div>

      {/* Stats Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">

        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">

          <h2 className="text-gray-400 text-lg">
            Total Projects
          </h2>

          <h1 className="text-5xl font-extrabold text-cyan-400 mt-4">
            {totalProjects}
          </h1>

        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">

          <h2 className="text-gray-400 text-lg">
            Carbon Credits
          </h2>

          <h1 className="text-5xl font-extrabold text-cyan-400 mt-4">
            {totalCarbon}
          </h1>

        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">

          <h2 className="text-gray-400 text-lg">
            Total Area Restored
          </h2>

          <h1 className="text-5xl font-extrabold text-cyan-400 mt-4">
            {totalArea}
          </h1>

        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">

          <h2 className="text-gray-400 text-lg">
            Ecosystem Types
          </h2>

          <h1 className="text-5xl font-extrabold text-cyan-400 mt-4">
            {ecosystemTypes}
          </h1>

        </div>

      </div>

      {/* Charts Section */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 mt-16">

        {/* Bar Chart */}

        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">

          <h2 className="text-3xl font-bold text-cyan-400 mb-8">
            Carbon Analytics
          </h2>

          <div style={{ width: "100%", height: 400 }}>

            <ResponsiveContainer>

              <BarChart data={projects}>

                <XAxis dataKey="projectName" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="carbonEstimate"
                  fill="#22d3ee"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* Pie Chart */}

        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">

          <h2 className="text-3xl font-bold text-cyan-400 mb-8">
            Ecosystem Distribution
          </h2>

          <div style={{ width: "100%", height: 400 }}>

            <ResponsiveContainer>

              <PieChart>

                <Pie
                  data={ecosystemData}
                  cx="50%"
                  cy="50%"
                  outerRadius={130}
                  dataKey="value"
                  label
                >

                  {ecosystemData.map((entry, index) => (

                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />

                  ))}

                </Pie>

                <Tooltip />

                <Legend />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

      {/* Recent Projects */}

      <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 mt-16">

        <h2 className="text-3xl font-bold text-cyan-400 mb-8">
          Recent Projects
        </h2>

        <div className="space-y-6">

          {projects.map((project) => (

            <div
              key={project._id}
              className="border border-gray-800 rounded-2xl p-6"
            >

              <div className="flex flex-col md:flex-row md:justify-between md:items-center">

                <div>

                  <h3 className="text-2xl font-bold">
                    {project.projectName}
                  </h3>

                  <p className="text-gray-400 mt-2">
                    📍 {project.location}
                  </p>

                </div>

                <div className="mt-4 md:mt-0">

                  <span className="bg-cyan-500 text-black px-4 py-2 rounded-xl font-semibold">
                    {project.ecosystemType}
                  </span>

                </div>

              </div>

              <p className="text-gray-400 mt-5 leading-relaxed">

                {project.description}

              </p>

            </div>

          ))}

        </div>

      </div>

    </div>

  );
}

export default Dashboard;