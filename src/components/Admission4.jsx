import React, { useState } from 'react';

const faqs = [
  {
    question: "What age must my child be to enroll?",
    answer:
      "Our early childhood program accepts children aged 0–5 years. For primary education, children must be at least 5 years old by the start of the academic year. Please check specific program requirements for age eligibility.",
  },
  {
    question: "Is there a registration fee?",
    answer: "Yes, there is a non-refundable registration fee of $200 applicable at the time of application submission. This fee helps cover administrative costs associated with processing applications.",
  },
  {
    question: "What documents are required for admission?",
    answer: "To complete your child's admission application, please submit the following documents:\n- Birth certificate\n- Previous school records (if applicable)\n- Passport-sized photographs\n- Any other documents specified in the application form",
  },
];

const Admission4 = () => {
  const [openIndex, setOpenIndex] = useState(0); // First one open by default

  const toggleFAQ = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <div className="bg-[#4b3f22] text-white py-12 px-6 flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-2 font-mono">Common Queries</h2>
      <p className="text-center text-sm mb-10 font-mono">
        Find answers to your most pressing questions about our admissions process.
      </p>

      <div className="w-full max-w-4xl space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b border-gray-300 pb-2"
          >
            <button
              className="w-full flex justify-between items-center text-left font-semibold text-lg hover:text-yellow-400 transition-all"
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
              <span className="text-xl">
                {openIndex === index ? "▾" : "▸"}
              </span>
            </button>
            {openIndex === index && faq.answer && (
              <p className="text-sm mt-2 text-gray-100 font-light">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admission4;
