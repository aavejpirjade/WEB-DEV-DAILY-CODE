function Address({ methods }) {
  const {
    register,
    formState: { errors },
  } = methods;

  return (
    <div className="form-section">
      {/* Address Line 1 */}
      <div className="form-group">
        <label>Address Line 1</label>
        <input
          type="text"
          {...register("address1", {
            required: "Address Line 1 is required",
          })}
        />
        <small>{errors.address1?.message}</small>
      </div>

      {/* Address Line 2 */}
      <div className="form-group">
        <label>Address Line 2</label>
        <input type="text" {...register("address2")} />
      </div>

      {/* City */}
      <div className="form-group">
        <label>City</label>
        <input
          type="text"
          {...register("city", {
            required: "City is required",
            pattern: {
              value: /^[A-Za-z ]+$/,
              message: "Only alphabets allowed",
            },
          })}
        />
        <small>{errors.city?.message}</small>
      </div>

      {/* State */}
      <div className="form-group">
        <label>State</label>
        <select
          {...register("state", {
            required: "Select State",
          })}
        >
          <option value="">Select</option>
          <option>Maharashtra</option>
          <option>Karnataka</option>
          <option>Goa</option>
          <option>Gujarat</option>
        </select>
        <small>{errors.state?.message}</small>
      </div>

      {/* Country */}
      <div className="form-group">
        <label>Country</label>
        <select
          {...register("country", {
            required: "Select Country",
          })}
        >
          <option value="">Select</option>
          <option>India</option>
          <option>USA</option>
          <option>Canada</option>
        </select>
        <small>{errors.country?.message}</small>
      </div>

      {/* Pincode */}
      <div className="form-group">
        <label>Pincode</label>
        <input
          type="text"
          {...register("pincode", {
            required: "Pincode required",
            pattern: {
              value: /^\d{6}$/,
              message: "Enter 6 digit pincode",
            },
          })}
        />
        <small>{errors.pincode?.message}</small>
      </div>

      {/* Emergency Contact */}
      <div className="form-group">
        <label>Emergency Contact Name</label>
        <input
          type="text"
          {...register("emergencyName", {
            required: "Required",
          })}
        />
        <small>{errors.emergencyName?.message}</small>
      </div>

      {/* Relationship */}
      <div className="form-group">
        <label>Relationship</label>
        <select
          {...register("relationship", {
            required: "Required",
          })}
        >
          <option value="">Select</option>
          <option>Father</option>
          <option>Mother</option>
          <option>Brother</option>
          <option>Sister</option>
          <option>Friend</option>
        </select>
        <small>{errors.relationship?.message}</small>
      </div>

      {/* Emergency Number */}
      <div className="form-group">
        <label>Emergency Contact Number</label>
        <input
          type="tel"
          {...register("emergencyNumber", {
            required: "Required",
            pattern: {
              value: /^[6-9]\d{9}$/,
              message: "Invalid Number",
            },
          })}
        />
        <small>{errors.emergencyNumber?.message}</small>
      </div>

      {/* Landmark */}
      <div className="form-group">
        <label>Landmark</label>
        <input
          type="text"
          placeholder="Near Bus Stand"
          {...register("landmark")}
        />
      </div>

      {/* Office Email */}
      <div className="form-group">
        <label>Office Email</label>
        <input
          type="email"
          placeholder="office@gmail.com"
          {...register("officeEmail", {
            required: "Office Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Invalid Email",
            },
          })}
        />
        <small>{errors.officeEmail?.message}</small>
      </div>

      {/* Office Phone */}
      <div className="form-group">
        <label>Office Phone</label>
        <input
          type="tel"
          placeholder="9876543210"
          {...register("officePhone", {
            required: "Office Phone is required",
            pattern: {
              value: /^[6-9]\d{9}$/,
              message: "Invalid Phone Number",
            },
          })}
        />
        <small>{errors.officePhone?.message}</small>
      </div>

      {/* Current Location */}
      <div className="form-group">
        <label>Current Location</label>
        <input
          type="text"
          placeholder="Solapur"
          {...register("currentLocation", {
            required: "Current Location is required",
          })}
        />
        <small>{errors.currentLocation?.message}</small>
      </div>

      {/* Preferred Contact Method */}
      <div className="form-group">
        <label>Preferred Contact Method</label>

        <label>
          <input
            type="radio"
            value="Phone"
            {...register("contactMethod", {
              required: "Select one",
            })}
          />
          Phone
        </label>

        <label>
          <input type="radio" value="Email" {...register("contactMethod")} />
          Email
        </label>

        <small>{errors.contactMethod?.message}</small>
      </div>

      {/* Preferred Contact Time */}
      <div className="form-group">
        <label>Preferred Contact Time</label>
        <input
          type="time"
          {...register("contactTime", {
            required: "Select Time",
          })}
        />
        <small>{errors.contactTime?.message}</small>
      </div>

      {/* WhatsApp Number */}
      <div className="form-group">
        <label>WhatsApp Number</label>
        <input
          type="tel"
          placeholder="9876543210"
          {...register("whatsapp", {
            required: "WhatsApp Number is required",
            pattern: {
              value: /^[6-9]\d{9}$/,
              message: "Invalid Number",
            },
          })}
        />
        <small>{errors.whatsapp?.message}</small>
      </div>

      {/* Telegram Username */}
      <div className="form-group">
        <label>Telegram Username</label>
        <input type="text" placeholder="@username" {...register("telegram")} />
      </div>

      {/* Twitter/X Profile */}
      <div className="form-group">
        <label>Twitter / X Profile</label>
        <input
          type="url"
          placeholder="https://x.com/username"
          {...register("twitter")}
        />
      </div>

      {/* Instagram Profile */}
      <div className="form-group">
        <label>Instagram Profile</label>
        <input
          type="url"
          placeholder="https://instagram.com/username"
          {...register("instagram")}
        />
      </div>

      {/* Receive Notifications */}
      <div className="form-group full-width">
        <label>
          <input type="checkbox" {...register("notifications")} />
          Receive Notifications
        </label>
      </div>
    </div>
  );
}

export default Address;
