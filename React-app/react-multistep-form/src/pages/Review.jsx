function Review({ methods, setStep }) {
  const data = methods.getValues();

  return (
    <div className="form-section">

      <h2 className="full-width">Review Your Information</h2>

      {/* Personal Information */}
      <div className="review-card full-width">
        <h3>👤 Personal Information</h3>

        <p><strong>Full Name:</strong> {data.fullName}</p>
        <p><strong>Username:</strong> {data.username}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Mobile:</strong> {data.mobile}</p>
        <p><strong>DOB:</strong> {data.dob}</p>
        <p><strong>Gender:</strong> {data.gender}</p>

        <button
          type="button"
          onClick={() => setStep(1)}
        >
          Edit
        </button>
      </div>

      {/* Address */}
      <div className="review-card full-width">
        <h3>📍 Address</h3>

        <p><strong>Address:</strong> {data.address1}</p>
        <p><strong>City:</strong> {data.city}</p>
        <p><strong>State:</strong> {data.state}</p>
        <p><strong>Country:</strong> {data.country}</p>
        <p><strong>Pincode:</strong> {data.pincode}</p>

        <button
          type="button"
          onClick={() => setStep(2)}
        >
          Edit
        </button>
      </div>

      {/* Education */}
      <div className="review-card full-width">
        <h3>🎓 Education</h3>

        <p><strong>College:</strong> {data.collegeName}</p>
        <p><strong>University:</strong> {data.universityName}</p>
        <p><strong>Branch:</strong> {data.branch}</p>
        <p><strong>Semester:</strong> {data.semester}</p>
        <p><strong>CGPA:</strong> {data.cgpa}</p>

        <button
          type="button"
          onClick={() => setStep(3)}
        >
          Edit
        </button>
      </div>

      {/* Preferences */}
      <div className="review-card full-width">
        <h3>⚙ Preferences</h3>

        <p><strong>Job Role:</strong> {data.jobRole}</p>
        <p><strong>Work Mode:</strong> {data.workMode}</p>
        <p><strong>Salary:</strong> ₹{data.salary}</p>

        <button
          type="button"
          onClick={() => setStep(4)}
        >
          Edit
        </button>
      </div>

    </div>
  );
}

export default Review;