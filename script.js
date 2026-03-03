document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const nav = document.querySelector(".nav");
  const toggle = document.getElementById("menuToggle");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("is-open");
    });

    nav.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        nav.classList.remove("is-open");
      }
    });
  }

  const form = document.getElementById("contactForm");
  if (form instanceof HTMLFormElement) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !email || !message) {
        alert("请完整填写表单。");
        return;
      }

      console.log("新留言：", { name, email, message });
      alert("感谢你的留言！（本示例只在控制台打印表单内容）");
      form.reset();
    });
  }
});

