document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#application-form");
  if (!form) return;
  const msg = document.querySelector("#application-msg");
  const client = getSupabaseClient();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.textContent = "";
    msg.className = "form-msg";

    const payload = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      experience: form.experience.value.trim(),
      role: form.role.value,
    };

    if (!payload.name || !payload.phone) {
      msg.textContent = "Please add your name and phone number.";
      msg.classList.add("err");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    if (!client) {
      msg.textContent = "Applications aren't connected yet. Please WhatsApp us your CV instead.";
      msg.classList.add("err");
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit application";
      return;
    }

    const { error } = await client.from("applications").insert([payload]);

    submitBtn.disabled = false;
    submitBtn.textContent = "Submit application";

    if (error) {
      console.error(error);
      msg.textContent = "Something went wrong — please try again or WhatsApp us.";
      msg.classList.add("err");
    } else {
      msg.textContent = "Application received. We'll be in touch if it's a fit.";
      msg.classList.add("ok");
      form.reset();
    }
  });
});
