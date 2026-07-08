document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#booking-form");
  if (!form) return;
  const msg = document.querySelector("#booking-msg");
  const client = getSupabaseClient();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.textContent = "";
    msg.className = "form-msg";

    const payload = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      date: form.date.value,
      training_type: form.training_type.value,
      number_of_people: Number(form.number_of_people.value),
    };

    if (!payload.name || !payload.phone || !payload.date) {
      msg.textContent = "Please fill in your name, phone number, and date.";
      msg.classList.add("err");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = "Booking...";

    if (!client) {
      msg.textContent = "Booking system isn't connected yet. Please WhatsApp us instead.";
      msg.classList.add("err");
      submitBtn.disabled = false;
      submitBtn.textContent = "Book training / visit";
      return;
    }

    const { error } = await client.from("bookings").insert([payload]);

    submitBtn.disabled = false;
    submitBtn.textContent = "Book training / visit";

    if (error) {
      console.error(error);
      msg.textContent = "Something went wrong — please try again or WhatsApp us.";
      msg.classList.add("err");
    } else {
      msg.textContent = "Booking received. We'll confirm by phone or WhatsApp shortly.";
      msg.classList.add("ok");
      form.reset();
    }
  });
});
