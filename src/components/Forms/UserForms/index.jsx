import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import { useState } from "react";
import styles from "./index.module.css";
import useLocalStorage from "../../../hooks/useLocalStorage";

function UserForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    userId: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submittedData, setSubmittedData] = useLocalStorage("users", []);
  const [touched, setTouched] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched({ ...touched, [name]: true });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!formData.email.includes("@")) newErrors.email = "Invalid email";

    if (!formData.userId.trim()) newErrors.userId = "User ID is required";

    const isEmailExists = submittedData.some(
      (item) => item.email === formData.email
    );

    const isUserIdExists = submittedData.some(
      (item) => item.userId === formData.userId
    );

    if (isEmailExists) {
      newErrors.email = "Email already exists";
    }

    if (isUserIdExists) {
      newErrors.userId = "User ID already exists";
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password = "Weak Password";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmittedData((prev) => [...prev, formData]);
    setFormData({
      name: "",
      email: "",
      userId: "",
      password: "",
    });
  };

  return (
    <>
      <div className={styles.container}>
        <h2>User Form</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.name && errors.name && (
              <span className={styles.error}>{errors.name}</span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.email && errors.email && (
              <span className={styles.error}>{errors.email}</span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="userId">User ID</label>
            <input
              id="userId"
              type="text"
              name="userId"
              value={formData.userId}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.userId && errors.userId && (
              <span className={styles.error}>{errors.userId}</span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Password</label>
            <div className={styles.passwordRow}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
              </button>
            </div>
            {touched.password && errors.password && (
              <span className={styles.error}>{errors.password}</span>
            )}
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
      {submittedData.length > 0 && (
        <div className={styles.result}>
          <h3>Users </h3>
          <div className={styles.cardsRow}>
            {submittedData.map((item, index) => (
              <div className={styles.card} key={index}>
                <p>
                  <strong>Name:</strong> {item.name}
                </p>
                <p>
                  <strong>Email:</strong> {item.email}
                </p>
                <p>
                  <strong>User ID:</strong> {item.userId}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default UserForm;
