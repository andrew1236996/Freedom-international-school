import React from 'react';
import Extracurrv1 from './Extracurrv1';

const clubsData = [
  {
    name: "Science Club",
    activities: ["Robotics Workshop", "Astronomy Night", "Science Fair Projects"]
  },
  {
    name: "Drama Club",
    activities: ["Theater Production", "Improv Night", "Script Writing Sessions"]
  },
  {
    name: "Debate Club",
    activities: ["Weekly Debates", "Public Speaking Practice", "Model UN"]
  },
  {
    name: "Art Club",
    activities: ["Painting Workshop", "Gallery Exhibits", "Mural Design"]
  },
  {
    name: "Coding Club",
    activities: ["Hackathons", "Web Dev Bootcamp", "Open Source Projects"]
  },
  {
    name: "Music Club",
    activities: ["Jam Sessions", "Choir Practice", "Instrument Lessons"]
  },
  {
    name: "Literary Club",
    activities: ["Poetry Slams", "Short Story Contests", "Book Discussions"]
  },
  {
    name: "Environmental Club",
    activities: ["Campus Cleanups", "Tree Planting", "Recycling Drives"]
  }
];

const Extracurrv2 = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 overflow-hidden">
      <h1 className="text-3xl font-bold mb-6 text-center">School Clubs & Activities</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {clubsData.map((club, index) => (
          <div key={index} className="bg-white shadow-lg rounded-2xl p-4 border">
            <h2 className="text-xl font-semibold text-indigo-600 mb-2">{club.name}</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {club.activities.map((activity, i) => (
                <li key={i}>{activity}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Extracurrv2;
