import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!name) {
      newErrors.name = "Name is required";
    }

    if (!email) {
      newErrors.email = "Email is required";
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email && !emailRegex.test(email)) {
      newErrors.email =
        "Invalid email format";
    }

    if (!password) {
      newErrors.password =
        "Password is required";
    }

    if (password && password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess(
        "Form submitted successfully!"
      );

      setName("");
      setEmail("");
      setPassword("");

      setErrors({});
    } else {
      setSuccess("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Register Form</h1>

      {success && (
        <p className="success">
          {success}
        </p>
      )}

      <div>
        <label>Name</label>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        {errors.name && (
          <p className="error">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        {errors.email && (
          <p className="error">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {errors.password && (
          <p className="error">
            {errors.password}
          </p>
        )}
      </div>

      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default Form;