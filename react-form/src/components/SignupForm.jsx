import { useRef, useState } from "react";
import PreviewCard from "./PreviewCard.jsx";

/**
 * Controlled = value đến từ state, onChange cập nhật state ⇒ “single source of truth”
 * Uncontrolled = không buộc value bằng state; đọc giá trị qua ref khi cần
 */
export default function SignupForm() {
  // --- Controlled: quản lý NHIỀU input trong 1 state object
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    about: "",
    role: "student", // default option
  });

  // --- Uncontrolled: ví dụ ô “Referral code” chỉ đọc khi submit
  const referralRef = useRef(null);

  // Cập nhật nhiều input: dựa vào name của input
  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  // Validate đơn giản
  const [errors, setErrors] = useState({});
  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Tên không được trống";
    if (!/\S+@\S+\.\S+/.test(form.email)) err.email = "Email không hợp lệ";
    if (form.password.length < 6) err.password = "Mật khẩu ≥ 6 ký tự";
    return err;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;

    // Lấy giá trị từ uncontrolled input
    const referral = referralRef.current?.value ?? "";

    alert(
      `Đăng ký thành công!\n` +
      `Name: ${form.name}\nEmail: ${form.email}\nRole: ${form.role}\nReferral: ${referral}`
    );

    // Reset form controlled
    setForm({ name: "", email: "", password: "", about: "", role: "student" });
    // Reset uncontrolled
    if (referralRef.current) referralRef.current.value = "";
  };

  return (
    <div className="card">
      <form className="form" onSubmit={onSubmit}>
        {/* Input text (controlled) */}
        <div className="field">
          <label>Tên</label>
          <input
            className={`input ${errors.name ? "invalid" : ""}`}
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="VD: Nguyen Van A"
          />
          {errors.name && <div className="err">{errors.name}</div>}
        </div>

        {/* Input email (controlled) */}
        <div className="field">
          <label>Email</label>
          <input
            className={`input ${errors.email ? "invalid" : ""}`}
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="you@example.com"
          />
          {errors.email && <div className="err">{errors.email}</div>}
        </div>

        {/* Password (controlled) */}
        <div className="field">
          <label>Password</label>
          <input
            className={`input ${errors.password ? "invalid" : ""}`}
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            placeholder="≥ 6 ký tự"
          />
          {errors.password && <div className="err">{errors.password}</div>}
        </div>

        {/* Select (controlled) */}
        <div className="field">
          <label>Role</label>
          <select name="role" value={form.role} onChange={onChange} className="input">
            <option value="student">Sinh viên</option>
            <option value="developer">Developer</option>
            <option value="security">Security Analyst</option>
            <option value="other">Khác</option>
          </select>
        </div>

        {/* Textarea (controlled) */}
        <div className="field">
          <label>Giới thiệu ngắn</label>
          <textarea
            className="input"
            name="about"
            rows={4}
            value={form.about}
            onChange={onChange}
            placeholder="Sở thích, mục tiêu học tập…"
          />
        </div>

        {/* Uncontrolled input (ref) */}
        <div className="field">
          <label>Referral Code (uncontrolled)</label>
          <input
            className="input"
            placeholder="optional"
            ref={referralRef} // không có name/value ⇒ uncontrolled
          />
          <small className="note">Ví dụ về uncontrolled: chỉ đọc qua ref khi submit.</small>
        </div>

        <div className="row end">
          <button type="submit" className="btn">Đăng ký</button>
        </div>
      </form>

      {/* Live preview (dùng state controlled) */}
      <PreviewCard data={form} />
    </div>
  );
}
