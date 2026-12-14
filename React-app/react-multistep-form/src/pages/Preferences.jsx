function Preferences({ methods }) {
  const {
    register,
    formState: { errors },
  } = methods;

  return (
    <div className="form-section">

      {/* 1 Preferred Job Role */}
      <div className="form-group">
        <label>Preferred Job Role</label>
        <select {...register("jobRole", { required: "Select Job Role" })}>
          <option value="">Select</option>
          <option>Frontend Developer</option>
          <option>Backend Developer</option>
          <option>Full Stack Developer</option>
          <option>UI/UX Designer</option>
          <option>Software Tester</option>
        </select>
        <small>{errors.jobRole?.message}</small>
      </div>

      {/* 2 Preferred Work Mode */}
      <div className="form-group">
        <label>Preferred Work Mode</label>

        <label>
          <input
            type="radio"
            value="Work From Home"
            {...register("workMode", {
              required: "Select Work Mode",
            })}
          />
          Work From Home
        </label>

        <label>
          <input
            type="radio"
            value="Office"
            {...register("workMode")}
          />
          Office
        </label>

        <label>
          <input
            type="radio"
            value="Hybrid"
            {...register("workMode")}
          />
          Hybrid
        </label>

        <small>{errors.workMode?.message}</small>
      </div>

      {/* 3 Expected Salary */}
      <div className="form-group">
        <label>Expected Salary (₹)</label>
        <input
          type="range"
          min="10000"
          max="100000"
          step="5000"
          {...register("salary", {
            required: "Salary is required",
          })}
        />
      </div>

      {/* 4 Available From */}
      <div className="form-group">
        <label>Available From</label>
        <input
          type="date"
          {...register("availableFrom", {
            required: "Select Date",
          })}
        />
        <small>{errors.availableFrom?.message}</small>
      </div>

      {/* 5 Willing To Relocate */}
      <div className="form-group">
        <label>
          <input
            type="checkbox"
            {...register("relocate")}
          />
          Willing To Relocate
        </label>
      </div>

      {/* 6 Known Languages */}
      <div className="form-group">
        <label>Known Languages</label>

        <label><input type="checkbox" value="English" {...register("languages")} /> English</label>
        <label><input type="checkbox" value="Hindi" {...register("languages")} /> Hindi</label>
        <label><input type="checkbox" value="Marathi" {...register("languages")} /> Marathi</label>
      </div>

      {/* 7 Hobbies */}
      <div className="form-group">
        <label>Hobbies</label>

        <select multiple {...register("hobbies")}>
          <option>Coding</option>
          <option>Reading</option>
          <option>Swimming</option>
          <option>Gaming</option>
          <option>Traveling</option>
        </select>
      </div>

      {/* 8 Interests */}
      <div className="form-group">
        <label>Interests</label>

        <label><input type="checkbox" value="AI" {...register("interests")} /> AI</label>
        <label><input type="checkbox" value="Web Development" {...register("interests")} /> Web Development</label>
        <label><input type="checkbox" value="Cyber Security" {...register("interests")} /> Cyber Security</label>
      </div>

      {/* 9 Portfolio Cover Image */}
      <div className="form-group">
        <label>Portfolio Cover Image</label>

        <input
          type="file"
          accept="image/*"
          {...register("coverImage")}
        />
      </div>

      {/* 10 Supporting Documents */}
      <div className="form-group">
        <label>Supporting Documents</label>

        <input
          type="file"
          multiple
          accept=".pdf"
          {...register("documents")}
        />
      </div>

    </div>
  );
}

export default Preferences;