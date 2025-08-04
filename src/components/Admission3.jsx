import React from 'react';

const schoolPlans = [
  {
    title: "Early Childhood Education",
    icon: "🖍️📏",
    features: [
      "Access to all educational materials",
      "Weekly enrichment activities",
      "Regular progress reports",
      "Parent-teacher meetings",
    ],
  },
  {
    title: "Primary Education",
    icon: "📋📐",
    features: [
      "Comprehensive curriculum materials",
      "Extracurricular activities",
      "Annual school events",
      "Access to library and resources",
    ],
  },
  {
    title: "Secondary Education",
    icon: "🏛️",
    features: [
      "Advanced curriculum resources",
      "Career counseling services",
      "Sports and arts programs",
      "Access to technology labs",
    ],
  },
];

const Admission3 = () => {
  return (
    <div className="bg-white min-h-screen py-10 px-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
        School  Packages
      </h1>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 w-full max-w-7xl">
        {schoolPlans.map((plan, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-md shadow-md p-6 flex flex-col items-center"
          >
            <div className="text-5xl mb-4">{plan.icon}</div>
            <h2 className="text-xl font-semibold text-center text-gray-800 mb-2">
              {plan.title}
            </h2>
            <p className="text-xl text-yellow-600 font-bold mb-4">
              {plan.price}
            </p>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-6 py-2 rounded-full mb-4 font-semibold">
              SELECT
            </button>
            <div className="text-gray-700 text-sm text-left w-full">
              <p className="font-semibold mb-1">Includes:</p>
              <ul className="list-disc list-inside space-y-1">
                {plan.features.map((item, idx) => (
                  <li key={idx} className="text-gray-600">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admission3;
