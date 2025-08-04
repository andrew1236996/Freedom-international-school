import React from "react";

const courses = {
  "Early Education": [
    "Literacy",
    "Numeracy",
    "Phonics",
    "Rhymes & Songs",
    "Creative Arts",
    "Storytelling",
    "Play and Motor Skills",
    "Basic Science"
  ],
  "Primary School": [
    "English Language",
    "Mathematics",
    "Basic Science & Tech",
    "Social Studies",
    "Civic Education",
    "Nigerian Languages",
    "Religious Studies",
    "Agricultural Science",
    "Creative Arts",
    "Physical & Health Ed"
  ],
  "Junior Secondary": [
    "English",
    "Mathematics",
    "Integrated Science",
    "Business Studies",
    "Computer Studies",
    "Social Studies",
    "Intro to Technology",
    "Home Economics",
    "Civic Education"
  ],
  "Senior Secondary": [
    "English Language",
    "Literature",
    "General Mathematics",
    "Further Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "Economics",
    "Government",
    "Geography",
    "History",
    "Agricultural Science",
    "Commerce",
    "Computer Science",
    "Technical Drawing"
  ],
  "Activities": [
    "Debate & Drama Club",
    "Science Club",
    "Coding/ICT Club",
    "Cultural Dance",
    "Football & Athletics",
    "Music & Choir",
    "Quiz Competitions",
    "Young Farmers Club"
  ]
};

const Admission2 = () => {

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Courses and Activities in Freedom Internation Schools
      </h1>
      <div className="grid lg:grid-cols-3 gap-6 sm:flex sm:flex-col">
        {Object.entries(courses).map(([level, subjects]) => (
          <div
            key={level}
            className="bg-white shadow-md rounded-xl p-4 border border-gray-200"
          >
            <h2 className="text-xl font-semibold text-blue-700 mb-3">
              {level}
            </h2>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {subjects.map((subject, idx) => (
                <li key={idx}>{subject}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admission2;
