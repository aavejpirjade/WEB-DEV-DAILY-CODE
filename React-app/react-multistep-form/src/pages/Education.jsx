function Education({ methods }) {
  const {
    register,
    formState: { errors },
  } = methods;

  return (
    <div className="form-section">

      {/* 1 Highest Qualification */}
      <div className="form-group">
        <label>Highest Qualification</label>
        <select
          {...register("qualification", {
            required: "Select Qualification",
          })}
        >
          <option value="">Select</option>
          <option>SSC</option>
          <option>HSC</option>
          <option>Diploma</option>
          <option>B.Tech</option>
          <option>BCA</option>
          <option>MCA</option>
        </select>
        <small>{errors.qualification?.message}</small>
      </div>

      {/* 2 College Name */}
      <div className="form-group">
        <label>College Name</label>
        <input
          type="text"
          {...register("collegeName", {
            required: "College Name is required",
          })}
        />
        <small>{errors.collegeName?.message}</small>
      </div>

      {/* 3 University Name */}
      <div className="form-group">
        <label>University Name</label>
        <input
          type="text"
          {...register("universityName", {
            required: "University Name is required",
          })}
        />
        <small>{errors.universityName?.message}</small>
      </div>

      {/* 4 Branch */}
      <div className="form-group">
        <label>Branch</label>
        <input
          type="text"
          {...register("branch", {
            required: "Branch is required",
          })}
        />
        <small>{errors.branch?.message}</small>
      </div>

      {/* 5 Current Semester */}
      <div className="form-group">
        <label>Current Semester</label>
        <input
          type="number"
          min="1"
          max="8"
          {...register("semester", {
            required: "Semester is required",
            min: {
              value: 1,
              message: "Minimum Semester 1",
            },
            max: {
              value: 8,
              message: "Maximum Semester 8",
            },
          })}
        />
        <small>{errors.semester?.message}</small>
      </div>

      {/* 6 Roll Number */}
      <div className="form-group">
        <label>Roll Number</label>
        <input
          type="text"
          {...register("rollNumber", {
            required: "Roll Number is required",
          })}
        />
        <small>{errors.rollNumber?.message}</small>
      </div>

      {/* 7 Enrollment Number */}
      <div className="form-group">
        <label>Enrollment Number</label>
        <input
          type="text"
          {...register("enrollmentNumber", {
            required: "Enrollment Number is required",
          })}
        />
        <small>{errors.enrollmentNumber?.message}</small>
      </div>

      {/* 8 CGPA */}
      <div className="form-group">
        <label>CGPA</label>
        <input
          type="number"
          step="0.01"
          {...register("cgpa", {
            required: "CGPA is required",
            min: {
              value: 0,
              message: "Minimum 0",
            },
            max: {
              value: 10,
              message: "Maximum 10",
            },
          })}
        />
        <small>{errors.cgpa?.message}</small>
      </div>

      {/* 9 Percentage */}
      <div className="form-group">
        <label>Percentage</label>
        <input
          type="number"
          {...register("percentage", {
            required: "Percentage is required",
            min: {
              value: 0,
              message: "Minimum 0%",
            },
            max: {
              value: 100,
              message: "Maximum 100%",
            },
          })}
        />
        <small>{errors.percentage?.message}</small>
      </div>

      {/* 10 Passing Year */}
      <div className="form-group">
        <label>Passing Year</label>
        <input
          type="number"
          placeholder="2026"
          {...register("passingYear", {
            required: "Passing Year is required",
            min: {
              value: 2000,
              message: "Invalid Year",
            },
            max: {
              value: 2035,
              message: "Invalid Year",
            },
          })}
        />
        <small>{errors.passingYear?.message}</small>
      </div>

    </div>
  );
}

export default Education;