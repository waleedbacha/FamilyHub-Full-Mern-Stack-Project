import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createScholarship } from "../Slices/scholarshipSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ScholarshipForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    description: "",
    purpose: "",
    amount: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(createScholarship(formData)).then((res) => {
      if (!res.error) {
        toast.success("Scholarship request submitted successfully!");
        navigate("/");
        setFormData({ description: "", purpose: "", amount: "" });
      } else {
        alert("Error: " + res.payload);
      }
    });
  };

  return (
    <div
      style={{
        // 🔁 Replaced solid yellow with soft blurred yellow-beige backdrop
        backgroundColor: "rgba(224, 190, 26, 0.3)",
        minHeight: "100vh",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)", // For Safari
        border: "1px solid rgba(255, 255, 255, 0.3)",
        backgroundImage: `
          linear-gradient(45deg, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
          radial-gradient(circle at top right, rgba(255, 255, 255, 0.2), transparent 30%)
        `,
      }}
    >
      <div className="container d-flex justify-content-center align-items-start py-5">
        <div
          className="card shadow p-4 w-100"
          style={{
            maxWidth: "600px",
            // Slightly transparent card for glass effect
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            border: "1px solid rgba(224, 190, 26, 0.4)",
            borderRadius: "1rem",
            marginTop: "4rem",
          }}
        >
          <h3 className="text-center mb-4">Scholarship Application</h3>
          <form onSubmit={handleSubmit}>
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label">Amount Requested</label>
                <input
                  name="amount"
                  type="number"
                  className="form-control"
                  placeholder="Amount in numbers"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Purpose</label>
              <textarea
                name="description"
                className="form-control"
                placeholder="e.g: Education, Business"
                value={formData.description}
                onChange={handleChange}
                rows={2}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                name="purpose"
                className="form-control"
                placeholder="What do you need?"
                value={formData.purpose}
                onChange={handleChange}
                rows={2}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-success w-100"
              style={{
                backgroundColor: "#5c4033",
                borderColor: "#5c4033",
              }}
            >
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipForm;
