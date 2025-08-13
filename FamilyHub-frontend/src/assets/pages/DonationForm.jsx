import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createDonation } from "../Slices/donationSlice";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const DonationForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    amount: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createDonation(formData)).then(() => {
      toast.success("you're amazing--thanks for donating");
      navigate("/", { state: { showThankYou: true } });
      setFormData({ amount: "", message: "" });
    });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage: `
          radial-gradient(ellipse at top, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 50%),
          radial-gradient(ellipse at bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.1))
        `,
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)", // For Safari
        border: "1px solid rgba(255, 255, 255, 0.2)",
      }}
    >
      <div
        className="card p-4 shadow-lg mt-5"
        style={{
          width: "28rem",
          borderRadius: "1rem",
          backgroundColor: "rgba(255, 255, 255, 0.85)", // Slightly transparent card
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
        }}
      >
        <h3 className="text-center mb-4">Make a Donation</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="amount" className="form-label">
              Amount
            </label>
            <input
              type="number"
              className="form-control"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
              placeholder="Enter amount to donate"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="message" className="form-label">
              Message
            </label>
            <textarea
              className="form-control"
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Enter your message"
              rows="3"
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Card Number (Dummy)</label>
            <input
              type="text"
              className="form-control"
              value="**** **** **** 4242"
              disabled
            />
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{ backgroundColor: "#5c4033", color: "#fff" }}
          >
            Submit Donation
          </button>
        </form>
      </div>
    </div>
  );
};

export default DonationForm;
