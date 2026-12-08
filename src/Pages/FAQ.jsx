import React, { useState } from "react";

const faqs = [
  {
    id: "f1",
    q: "What is PrepBuddy?",
    a: "PrepBuddy helps students prepare for tech jobs with resume building, ATS checking, and learning paths.",
  },
  {
    id: "f2",
    q: "Is PrepBuddy free to use?",
    a: "Yes, you can use PrepBuddy to explore its features and prepare for your career.",
  },
  {
    id: "f3",
    q: "What is an ATS Checker?",
    a: "An ATS Checker compares your resume with a job description and shows your score, missing keywords, and suggestions.",
  },
  {
    id: "f4",
    q: "Can I create my resume on PrepBuddy?",
    a: "Yes, you can enter your details, create a professional resume, and download it.",
  },
  {
    id: "f5",
    q: "Who can use PrepBuddy?",
    a: "College students, freshers, and anyone preparing for a tech job can use PrepBuddy.",
  },
];

function FAQ() {
  const [open, setOpen] = useState("f1");

  return (
    <section id="faq" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-blue-400 font-semibold mb-3">FAQ</p>

          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Questions, answered.
          </h2>

          <p className="text-gray-400 mt-3">
            Everything you need to know about PrepBuddy.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === faq.id ? null : faq.id)}
                className="w-full flex justify-between items-center gap-4 p-5 text-left"
              >
                <span className="text-white font-medium">{faq.q}</span>

                <span className="text-blue-400 text-xl">
                  {open === faq.id ? "−" : "+"}
                </span>
              </button>

              {open === faq.id && (
                <p className="px-5 pb-5 text-sm text-gray-400 leading-6">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
