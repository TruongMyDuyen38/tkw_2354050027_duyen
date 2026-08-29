export function initValidation() {
  const form = document.querySelector("form[novalidate]");
  if (!form || form.id === "add-record-form") return;

  function messageFor(field) {
    const v = field.validity;
    if (v.valueMissing) return "Vui lòng không để trống trường này.";
    if (v.typeMismatch && field.type === "email")
      return "Email chưa đúng định dạng. Ví dụ: admin@hotel.com";
    if (v.patternMismatch && field.type === "tel")
      return "Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0.";
    return "Dữ liệu nhập vào chưa hợp lệ.";
  }

  function validateField(field) {
    const errorBox =
      field.parentElement.querySelector(".field-error") ||
      createErrorBox(field);
    if (!field.checkValidity()) {
      field.setAttribute("aria-invalid", "true");
      errorBox.textContent = messageFor(field);
      return false;
    } else {
      field.removeAttribute("aria-invalid");
      errorBox.textContent = "";
      return true;
    }
  }

  function createErrorBox(field) {
    const p = document.createElement("p");
    p.className = "field-error";
    p.setAttribute("role", "alert");
    field.parentElement.appendChild(p);
    return p;
  }

  // Validate realtime khi người dùng nhập/rời ô
  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstInvalid = null;
    let isValid = true;

    form.querySelectorAll("input, select, textarea").forEach((field) => {
      if (!validateField(field)) {
        isValid = false;
        if (!firstInvalid) firstInvalid = field;
      }
    });

    if (!isValid) {
      if (firstInvalid) firstInvalid.focus();
    } else {
      alert(
        "Gửi thông tin đăng ký thành công! ResiStay sẽ liên hệ lại sớm nhất.",
      );
      form.reset();
    }
  });
}
