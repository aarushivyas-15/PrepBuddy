import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import {
  UserRound,
  GraduationCap,
  BookOpen,
  Target,
  Code2,
  Pencil,
  Save,
  X,
} from "lucide-react";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Aarushi Vyas",
    college: "IPS Academy",
    course: "B.Tech Computer Science",
    year: "3rd Year",
    graduationYear: "2028",
    location: "Indore, India",
    interestedIn: "MERN Stack Development",
    skills: "HTML, CSS, JavaScript, React",
    careerGoal: "Software Developer",
    about:
      "I am a Computer Science student interested in web development and building useful projects. I want to improve my technical skills and prepare for software development internships and placements.",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-[#080d1a] text-white">
      {/* SIDEBAR */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-[#0f172a] border-r border-gray-800 p-3 z-50">
        <Sidebar />
      </div>

      {/* MAIN CONTENT */}
      <main className="ml-64 min-h-screen min-w-0 p-4 sm:p-6">
        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold">My Profile</h1>

          <p className="text-gray-400 text-sm mt-2">
            Manage your personal details, education and career interests.
          </p>
        </div>

        {/* PROFILE HEADER CARD */}
        <div className="bg-[#111a2d] border border-gray-800 rounded-2xl overflow-hidden mb-6">
          <div className="h-32 bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700" />

          <div className="p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-14">
              {/* PROFILE AVATAR */}
              <div className="w-24 h-24 rounded-2xl bg-[#1b2942] border-4 border-[#111a2d] flex items-center justify-center">
                <UserRound size={42} className="text-blue-400" />
              </div>

              <div className="flex-1 min-w-0 sm:pb-1">
                <h2 className="text-xl font-bold">
                  {profile.name || "Your Name"}
                </h2>

                <p className="text-sm text-gray-400 mt-1">{profile.course}</p>

                <p className="text-sm text-gray-500 mt-1">{profile.college}</p>
              </div>

              <div className="sm:pb-1">
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm transition"
                  >
                    <Pencil size={16} />
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-sm"
                    >
                      <Save size={16} />
                      Save
                    </button>

                    <button
                      onClick={() => setIsEditing(false)}
                      className="flex items-center gap-2 border border-gray-700 hover:bg-gray-800 px-3 py-2 rounded-lg text-sm"
                    >
                      <X size={16} />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ABOUT */}
            <div className="mt-6">
              <h3 className="font-semibold mb-2">About Me</h3>

              {isEditing ? (
                <textarea
                  name="about"
                  value={profile.about}
                  onChange={handleChange}
                  className="w-full min-h-24 bg-[#0b1325] border border-gray-700 rounded-lg p-3 text-sm outline-none focus:border-blue-500 resize-y"
                />
              ) : (
                <p className="text-sm text-gray-400 leading-6">
                  {profile.about}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* PERSONAL + EDUCATION DETAILS */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
          {/* PERSONAL DETAILS */}
          <div className="bg-[#111a2d] border border-gray-800 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <UserRound className="text-blue-400" size={21} />
              </div>

              <div>
                <h3 className="font-semibold">Personal Details</h3>
                <p className="text-xs text-gray-500">Your basic information</p>
              </div>
            </div>

            <div className="space-y-4">
              <ProfileField
                label="Full Name"
                name="name"
                value={profile.name}
                isEditing={isEditing}
                onChange={handleChange}
              />

              <ProfileField
                label="Location"
                name="location"
                value={profile.location}
                isEditing={isEditing}
                onChange={handleChange}
              />

              <ProfileField
                label="Career Goal"
                name="careerGoal"
                value={profile.careerGoal}
                isEditing={isEditing}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* EDUCATION DETAILS */}
          <div className="bg-[#111a2d] border border-gray-800 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <GraduationCap className="text-purple-400" size={22} />
              </div>

              <div>
                <h3 className="font-semibold">Education</h3>
                <p className="text-xs text-gray-500">
                  Your academic information
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <ProfileField
                label="College Name"
                name="college"
                value={profile.college}
                isEditing={isEditing}
                onChange={handleChange}
              />

              <ProfileField
                label="Course / Degree"
                name="course"
                value={profile.course}
                isEditing={isEditing}
                onChange={handleChange}
              />

              <ProfileField
                label="Current Year"
                name="year"
                value={profile.year}
                isEditing={isEditing}
                onChange={handleChange}
              />

              <ProfileField
                label="Expected Graduation Year"
                name="graduationYear"
                value={profile.graduationYear}
                isEditing={isEditing}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* CAREER INTERESTS */}
        <div className="bg-[#111a2d] border border-gray-800 rounded-2xl p-5 sm:p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
              <Target className="text-cyan-400" size={22} />
            </div>

            <div>
              <h3 className="font-semibold">Career Interests</h3>
              <p className="text-xs text-gray-500">
                Choose the area you want to grow in
              </p>
            </div>
          </div>

          {isEditing ? (
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Interested In
              </label>

              <select
                name="interestedIn"
                value={profile.interestedIn}
                onChange={handleChange}
                className="w-full bg-[#0b1325] border border-gray-700 rounded-lg p-3 text-sm outline-none focus:border-blue-500"
              >
                <option>MERN Stack Development</option>
                <option>Frontend Development</option>
                <option>Backend Development</option>
                <option>AI / Machine Learning</option>
                <option>Data Science</option>
                <option>Cloud Computing</option>
                <option>Cybersecurity</option>
                <option>Software Engineering</option>
              </select>
            </div>
          ) : (
            <div className="flex items-center gap-3 bg-[#0b1325] border border-gray-800 rounded-xl p-4">
              <Code2 className="text-cyan-400" size={22} />

              <div>
                <p className="text-xs text-gray-500">Preferred Career Path</p>

                <p className="font-medium mt-1">{profile.interestedIn}</p>
              </div>
            </div>
          )}
        </div>

        {/* SKILLS */}
        <div className="bg-[#111a2d] border border-gray-800 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
              <BookOpen className="text-green-400" size={22} />
            </div>

            <div>
              <h3 className="font-semibold">Technical Skills</h3>
              <p className="text-xs text-gray-500">
                Technologies you are learning or know
              </p>
            </div>
          </div>

          {isEditing ? (
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Skills (separate with commas)
              </label>

              <textarea
                name="skills"
                value={profile.skills}
                onChange={handleChange}
                placeholder="React, JavaScript, Node.js..."
                className="w-full bg-[#0b1325] border border-gray-700 rounded-lg p-3 text-sm outline-none focus:border-blue-500"
              />
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {profile.skills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean)
                .map((skill) => (
                  <span
                    key={skill}
                    className="bg-blue-500/10 border border-blue-500/20 text-blue-300 px-3 py-2 rounded-lg text-sm"
                  >
                    {skill}
                  </span>
                ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

function ProfileField({ label, name, value, isEditing, onChange }) {
  return (
    <div>
      <label className="block text-xs text-gray-500 mb-2">{label}</label>

      {isEditing ? (
        <input
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          className="w-full bg-[#0b1325] border border-gray-700 rounded-lg p-3 text-sm outline-none focus:border-blue-500"
        />
      ) : (
        <p className="text-sm text-gray-200">{value || "Not added yet"}</p>
      )}
    </div>
  );
}

export default Profile;
