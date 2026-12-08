import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import "./CreateAccount.css";

const CreateAccount = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    college: "",
    course: "",
    branch: "",
    year: "",
    graduationYear: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleRegister = (e) => {
    e.preventDefault();

    console.log(formData);

    navigate("/login");
  };

  return (
    <div className="create-page">
      <div className="create-box">
        <h1 className="create-title">Create your account</h1>

        <p className="create-subtitle">
          Start preparing for your dream tech job today.
        </p>

        <div className="steps">
          <div className={step === 1 ? "step active" : "step"}>1</div>

          <div className="step-line"></div>

          <div className={step === 2 ? "step active" : "step"}>2</div>
        </div>

        {step === 1 && (
          <form onSubmit={nextStep}>
            <div className="form-row">
              <div className="form-group">
                <label>First name</label>

                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Last name</label>

                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>

              <input
                type="password"
                name="password"
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <p className="password-note">
                Must be at least 8 characters with a number.
              </p>
            </div>

            <button type="submit" className="create-button">
              Continue
              <ArrowRight size={17} />
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label>College / University</label>

              <input
                type="text"
                name="college"
                placeholder="Enter your college"
                value={formData.college}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Course</label>

                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select course</option>
                  <option value="B.Tech">B.Tech</option>
                  <option value="B.E.">B.E.</option>
                  <option value="BCA">BCA</option>
                  <option value="MCA">MCA</option>
                  <option value="M.Tech">M.Tech</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Branch</label>

                <input
                  type="text"
                  name="branch"
                  placeholder="Computer Science"
                  value={formData.branch}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Current year</label>

                <select
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>

              <div className="form-group">
                <label>Graduation year</label>

                <select
                  name="graduationYear"
                  value={formData.graduationYear}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select year</option>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                  <option value="2028">2028</option>
                  <option value="2029">2029</option>
                  <option value="2030">2030</option>
                </select>
              </div>
            </div>

            <div className="button-row">
              <button
                type="button"
                className="back-button"
                onClick={() => setStep(1)}
              >
                <ArrowLeft size={17} />
                Back
              </button>

              <button type="submit" className="create-button">
                Create Account
              </button>
            </div>
          </form>
        )}

        <p className="login-text">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default CreateAccount;
