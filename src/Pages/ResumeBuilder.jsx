import React, { useState } from "react";
import { Download, Eye, FileText } from "lucide-react";
import Sidebar from "../Components/Sidebar";

const ResumeBuilder = () => {
  const [showResume, setShowResume] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    summary: "",
    education: "",
    skills: "",
    experience: "",
    projects: "",
    achievements: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateResume = (e) => {
    e.preventDefault();
    setShowResume(true);
  };

  const downloadResume = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#080d1a] text-white">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-[#0f172a] border-r border-gray-800 p-3 z-50">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="ml-64 min-h-screen min-w-0 p-4 sm:p-6">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold">Resume Builder</h1>
          <p className="text-gray-400 mt-2 text-sm">
            Create and preview your professional resume.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Resume Form */}
          <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-5">
              <FileText size={20} className="text-blue-400" />
              <h2 className="text-lg font-semibold">Enter Your Details</h2>
            </div>

            <form onSubmit={generateResume} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Full Name
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    required
                    className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Phone
                  </label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone number"
                    className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Location
                  </label>
                  <input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, State"
                    className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    LinkedIn
                  </label>
                  <input
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    placeholder="LinkedIn profile URL"
                    className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    GitHub
                  </label>
                  <input
                    name="github"
                    value={formData.github}
                    onChange={handleChange}
                    placeholder="GitHub profile URL"
                    className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Professional Summary
                </label>
                <textarea
                  name="summary"
                  value={formData.summary}
                  onChange={handleChange}
                  placeholder="Write a short introduction about yourself"
                  rows="3"
                  className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Education
                </label>
                <textarea
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  placeholder="Degree, college, graduation year, CGPA"
                  rows="3"
                  className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Technical Skills
                </label>
                <textarea
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="React, JavaScript, Node.js, MongoDB..."
                  rows="2"
                  className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Experience
                </label>
                <textarea
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="Internships, work experience or relevant activities"
                  rows="3"
                  className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Projects
                </label>
                <textarea
                  name="projects"
                  value={formData.projects}
                  onChange={handleChange}
                  placeholder="Project name, technologies and what you built"
                  rows="3"
                  className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Achievements and Certifications
                </label>
                <textarea
                  name="achievements"
                  value={formData.achievements}
                  onChange={handleChange}
                  placeholder="Achievements, certificates and awards"
                  rows="2"
                  className="w-full bg-[#080d1a] border border-gray-700 rounded-lg p-3 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 rounded-lg py-3 flex items-center justify-center gap-2 font-medium transition"
              >
                <Eye size={18} />
                Generate Resume
              </button>
            </form>
          </div>

          {/* Resume Preview */}
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="text-lg font-semibold">Resume Preview</h2>

              {showResume && (
                <button
                  onClick={downloadResume}
                  className="bg-blue-600 hover:bg-blue-700 rounded-lg px-4 py-2 flex items-center gap-2 text-sm"
                >
                  <Download size={16} />
                  Download PDF
                </button>
              )}
            </div>

            {!showResume ? (
              <div className="min-h-80 bg-[#111a2d] border border-gray-800 rounded-xl flex flex-col items-center justify-center text-center p-6">
                <FileText size={42} className="text-gray-600 mb-4" />
                <h3 className="text-lg font-medium">
                  Your resume will appear here
                </h3>
                <p className="text-sm text-gray-400 mt-2">
                  Fill in your details and click Generate Resume.
                </p>
              </div>
            ) : (
              <div
                id="resume-preview"
                className="bg-white text-gray-900 rounded-lg p-6 sm:p-8 shadow-lg"
              >
                <h1 className="text-2xl font-bold">{formData.name}</h1>

                <p className="text-sm mt-2 break-words">
                  {[formData.email, formData.phone, formData.location]
                    .filter(Boolean)
                    .join(" | ")}
                </p>

                <p className="text-sm mt-1 break-words">
                  {[formData.linkedin, formData.github]
                    .filter(Boolean)
                    .join(" | ")}
                </p>

                {formData.summary && (
                  <section className="mt-6">
                    <h2 className="font-bold border-b border-gray-400 pb-1">
                      PROFESSIONAL SUMMARY
                    </h2>
                    <p className="text-sm mt-2 whitespace-pre-line">
                      {formData.summary}
                    </p>
                  </section>
                )}

                {formData.education && (
                  <section className="mt-5">
                    <h2 className="font-bold border-b border-gray-400 pb-1">
                      EDUCATION
                    </h2>
                    <p className="text-sm mt-2 whitespace-pre-line">
                      {formData.education}
                    </p>
                  </section>
                )}

                {formData.skills && (
                  <section className="mt-5">
                    <h2 className="font-bold border-b border-gray-400 pb-1">
                      TECHNICAL SKILLS
                    </h2>
                    <p className="text-sm mt-2 whitespace-pre-line">
                      {formData.skills}
                    </p>
                  </section>
                )}

                {formData.experience && (
                  <section className="mt-5">
                    <h2 className="font-bold border-b border-gray-400 pb-1">
                      EXPERIENCE
                    </h2>
                    <p className="text-sm mt-2 whitespace-pre-line">
                      {formData.experience}
                    </p>
                  </section>
                )}

                {formData.projects && (
                  <section className="mt-5">
                    <h2 className="font-bold border-b border-gray-400 pb-1">
                      PROJECTS
                    </h2>
                    <p className="text-sm mt-2 whitespace-pre-line">
                      {formData.projects}
                    </p>
                  </section>
                )}

                {formData.achievements && (
                  <section className="mt-5">
                    <h2 className="font-bold border-b border-gray-400 pb-1">
                      ACHIEVEMENTS & CERTIFICATIONS
                    </h2>
                    <p className="text-sm mt-2 whitespace-pre-line">
                      {formData.achievements}
                    </p>
                  </section>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ResumeBuilder;
