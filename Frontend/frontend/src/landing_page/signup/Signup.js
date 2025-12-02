import React, { useState } from "react";

function Signup() {
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mobile.length !== 10) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }

    setError("");
    console.log("OTP sent to:", mobile);
  };

  return (
    <div className="container py-5">

      {/* Header Section */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Open a free demat & trading account</h1>
        <p className="text-muted">
          Start investing brokerage-free. Trusted by over 1.6+ crore users.
        </p>
      </div>

      {/* Signup Section */}
      <div className="row align-items-center justify-content-center">

        {/* Left Image */}
        <div className="col-md-6 text-center mb-4">
          <img
            src="https://zerodha.com/static/images/account_open.svg"
            alt="Demo Illustration"
            className="img-fluid"
            style={{ maxWidth: "450px" }}
          />
        </div>

        {/* Right Form */}
        <div className="col-md-5">
          <div className="card shadow-sm p-4">
            <h3 className="fw-semibold mb-3">Sign up now</h3>

            <p className="text-secondary">Or track your existing application</p>

            <form onSubmit={handleSubmit}>
              <div className="input-group mb-3">
                <span className="input-group-text">+91</span>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter mobile number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </div>

              {error && <p className="text-danger">{error}</p>}

              <button className="btn btn-primary w-100 mt-2">Get OTP</button>
            </form>

            <p className="small text-muted mt-3">
              By continuing, you agree to our{" "}
              <a href="#" className="text-primary">Terms & Conditions</a> and{" "}
              <a href="#" className="text-primary">Privacy Policy</a>.
            </p>

            <hr />

            <p className="mb-0">
              Looking to open an NRI account?
              <a href="#" className="text-primary"> Click here</a>
            </p>
          </div>
        </div>
      </div>

      {/* Investment Options */}
      <div className="text-center my-5">
        <h2 className="fw-bold">Investment options</h2>

        <div className="row mt-4">
          <div className="col-md-3 col-6 mb-4">
            <img src="/static/images/stocks-acop.svg" className="mb-3" width="60" alt="" />
            <h5>Stocks</h5>
            <p className="text-muted small">Invest in listed companies</p>
          </div>

          <div className="col-md-3 col-6 mb-4">
            <img src="/static/images/mf-acop.svg" className="mb-3" width="60" alt="" />
            <h5>Mutual Funds</h5>
            <p className="text-muted small">Commission-free direct funds</p>
          </div>

          <div className="col-md-3 col-6 mb-4">
            <img src="/static/images/ipo-acop.svg" className="mb-3" width="60" alt="" />
            <h5>IPO</h5>
            <p className="text-muted small">Apply with UPI</p>
          </div>

          <div className="col-md-3 col-6 mb-4">
            <img src="/static/images/fo-acop.svg" className="mb-3" width="60" alt="" />
            <h5>F&O</h5>
            <p className="text-muted small">Trade derivatives easily</p>
          </div>
        </div>
      </div>

      {/* Steps Section */}
      <div className="text-center my-5">
        <h2 className="fw-bold">How to open an account?</h2>

        <div className="row justify-content-center mt-4">
          <div className="col-md-3 col-6">
            <div className="p-3 border rounded">
              <h3 className="fw-bold">01</h3>
              <p>Enter your details</p>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="p-3 border rounded">
              <h3 className="fw-bold">02</h3>
              <p>Verify & E-Sign</p>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="p-3 border rounded">
              <h3 className="fw-bold">03</h3>
              <p>Start investing</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center bg-light p-4 mt-5 rounded">
        <h2 className="fw-bold">Ready to begin?</h2>
        <p>Open your Zerodha account now.</p>
        <button
          className="btn btn-primary px-4"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Start Now
        </button>
      </div>
    </div>
  );
}

export default Signup;