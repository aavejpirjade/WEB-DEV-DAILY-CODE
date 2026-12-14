function PersonalInfo({ methods }) {
  const {
    register,
    formState: { errors },
    watch,
  } = methods;

  const password = watch("password");

  return (
    <div className="form-section">
      <h2>Personal Information</h2>

      {/* Full Name */}
      <div className="form-group">
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter Full Name"
          {...register("fullName", {
            required: "Full Name is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters",
            },
            maxLength: {
              value: 50,
              message: "Maximum 50 characters",
            },
            pattern: {
              value: /^[A-Za-z ]+$/,
              message: "Only alphabets allowed",
            },
          })}
        />
        <small>{errors.fullName?.message}</small>
      </div>

      {/* Username */}
      <div className="form-group">
        <label>Username</label>
        <input
          type="text"
          placeholder="Username"
          {...register("username", {
            required: "Username required",
            pattern: {
              value: /^[A-Za-z0-9_]{5,20}$/,
              message: "5-20 characters only",
            },
          })}
        />
        <small>{errors.username?.message}</small>
      </div>

      {/* Email */}
      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "Email required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Invalid Email",
            },
          })}
        />
        <small>{errors.email?.message}</small>
      </div>

      {/* Password */}
      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Password required",
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
              message: "Weak Password",
            },
          })}
        />
        <small>{errors.password?.message}</small>
      </div>

      {/* Confirm Password */}
      <div className="form-group">
        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm Password"
          {...register("confirmPassword", {
            required: "Confirm Password",
            validate: (value) => value === password || "Passwords do not match",
          })}
        />
        <small>{errors.confirmPassword?.message}</small>
      </div>

      {/* Date of Birth */}
      <div className="form-group">
        <label>Date of Birth</label>
        <input
          type="date"
          {...register("dob", {
            required: "DOB required",
          })}
        />
        <small>{errors.dob?.message}</small>
      </div>

      {/* Gender */}
      <div className="form-group">
        <label>Gender</label>

        <label>
          <input
            type="radio"
            value="Male"
            {...register("gender", {
              required: "Select Gender",
            })}
          />
          Male
        </label>

        <label>
          <input type="radio" value="Female" {...register("gender")} />
          Female
        </label>

        <small>{errors.gender?.message}</small>
      </div>

      {/* Blood Group */}
      <div className="form-group">
        <label>Blood Group</label>

        <select
          {...register("bloodGroup", {
            required: "Select Blood Group",
          })}
        >
          <option value="">Select</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>O+</option>
          <option>O-</option>
          <option>AB+</option>
          <option>AB-</option>
        </select>

        <small>{errors.bloodGroup?.message}</small>
      </div>

      {/* Mobile */}
      <div className="form-group">
        <label>Mobile Number</label>

        <input
          type="tel"
          placeholder="9876543210"
          {...register("mobile", {
            required: "Mobile required",
            pattern: {
              value: /^[6-9]\d{9}$/,
              message: "Invalid Mobile Number",
            },
          })}
        />

        <small>{errors.mobile?.message}</small>
      </div>

      {/* Alternate Mobile */}
      <div className="form-group">
        <label>Alternate Number</label>

        <input
          type="tel"
          {...register("alternateNumber", {
            pattern: {
              value: /^[6-9]\d{9}$/,
              message: "Invalid Number",
            },
          })}
        />

        <small>{errors.alternateNumber?.message}</small>
      </div>

      {/* 11. Aadhar Number */}
      <div className="form-group">
        <label>Aadhar Number</label>
        <input
          type="text"
          placeholder="123412341234"
          {...register("aadhar", {
            required: "Aadhar Number is required",
            pattern: {
              value: /^\d{12}$/,
              message: "Aadhar must be exactly 12 digits",
            },
          })}
        />
        <small>{errors.aadhar?.message}</small>
      </div>

      {/* 12. PAN Number */}
      <div className="form-group">
        <label>PAN Number</label>
        <input
          type="text"
          placeholder="ABCDE1234F"
          {...register("pan", {
            required: "PAN Number is required",
            pattern: {
              value: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
              message: "Invalid PAN Number",
            },
          })}
        />
        <small>{errors.pan?.message}</small>
      </div>

      {/* 13. Nationality */}
      <div className="form-group">
        <label>Nationality</label>
        <select
          {...register("nationality", {
            required: "Nationality is required",
          })}
        >
          <option value="">Select Nationality</option>
          <option value="Indian">Indian</option>
          <option value="American">American</option>
          <option value="Canadian">Canadian</option>
          <option value="Other">Other</option>
        </select>
        <small>{errors.nationality?.message}</small>
      </div>

      {/* 14. Marital Status */}
      <div className="form-group">
        <label>Marital Status</label>
        <select
          {...register("maritalStatus", {
            required: "Marital Status is required",
          })}
        >
          <option value="">Select Status</option>
          <option value="Single">Single</option>
          <option value="Married">Married</option>
          <option value="Divorced">Divorced</option>
        </select>
        <small>{errors.maritalStatus?.message}</small>
      </div>

      {/* 15. Profile Photo */}
      <div className="form-group">
        <label>Profile Photo</label>
        <input
          type="file"
          accept=".jpg,.jpeg,.png"
          {...register("profilePhoto", {
            required: "Profile Photo is required",
            validate: {
              fileType: (files) => {
                if (!files || files.length === 0) return true;
                const allowed = ["image/jpeg", "image/jpg", "image/png"];
                return (
                  allowed.includes(files[0].type) ||
                  "Only JPG or PNG files allowed"
                );
              },
              fileSize: (files) => {
                if (!files || files.length === 0) return true;
                return (
                  files[0].size <= 2 * 1024 * 1024 || "Maximum file size is 2MB"
                );
              },
            },
          })}
        />
        <small>{errors.profilePhoto?.message}</small>
      </div>

      {/* 16. Short Bio */}
      <div className="form-group">
        <label>Short Bio</label>
        <textarea
          rows="4"
          placeholder="Write something about yourself"
          {...register("bio", {
            required: "Bio is required",
            minLength: {
              value: 10,
              message: "Minimum 10 characters",
            },
            maxLength: {
              value: 200,
              message: "Maximum 200 characters",
            },
          })}
        ></textarea>
        <small>{errors.bio?.message}</small>
      </div>

      {/* 17. Favorite Color */}
      <div className="form-group">
        <label>Favorite Color</label>
        <input
          type="color"
          {...register("favoriteColor", {
            required: "Select a color",
          })}
        />
        <small>{errors.favoriteColor?.message}</small>
      </div>

      {/* 18. Website URL */}
      <div className="form-group">
        <label>Website URL</label>
        <input
          type="url"
          placeholder="https://example.com"
          {...register("website", {
            pattern: {
              value: /^https?:\/\/.+/,
              message: "Enter a valid URL",
            },
          })}
        />
        <small>{errors.website?.message}</small>
      </div>

      {/* 19. LinkedIn Profile */}
      <div className="form-group">
        <label>LinkedIn Profile</label>
        <input
          type="url"
          placeholder="https://linkedin.com/in/username"
          {...register("linkedin", {
            pattern: {
              value: /^https?:\/\/(www\.)?linkedin\.com\/.*$/,
              message: "Enter a valid LinkedIn URL",
            },
          })}
        />
        <small>{errors.linkedin?.message}</small>
      </div>

      {/* 20. Declaration */}
      <div className="form-group">
        <label>
          <input
            type="checkbox"
            {...register("declaration", {
              required: "You must accept the declaration",
            })}
          />
          I declare that the information provided above is true.
        </label>
        <small>{errors.declaration?.message}</small>
      </div>
    </div>
  );
}

export default PersonalInfo;
