const BUCKET = "gallery-images";
const FOLDER = "public";

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("#gallery-grid");
  const client = getSupabaseClient();
  if (grid) loadGallery(client, grid);

  // ---- Admin unlock ----
  const unlockForm = document.querySelector("#admin-unlock");
  const adminPanel = document.querySelector("#admin-panel");
  if (unlockForm) {
    unlockForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = unlockForm.passcode.value;
      if (code === SITE_CONFIG.ADMIN_PASSCODE) {
        unlockForm.classList.add("hidden-panel");
        adminPanel.classList.remove("hidden-panel");
      } else {
        document.querySelector("#unlock-msg").textContent = "Incorrect passcode.";
      }
    });
  }

  // ---- Upload ----
  const uploadForm = document.querySelector("#upload-form");
  if (uploadForm) {
    uploadForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fileInput = document.querySelector("#imageInput");
      const uploadMsg = document.querySelector("#upload-msg");
      const file = fileInput.files[0];
      if (!file) return;

      uploadMsg.textContent = "Uploading...";
      const cleanName = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;

      const { error } = await client.storage.from(BUCKET).upload(`${FOLDER}/${cleanName}`, file);

      if (error) {
        console.error(error);
        uploadMsg.textContent = "Upload failed: " + error.message;
        uploadMsg.className = "form-msg err";
      } else {
        uploadMsg.textContent = "Uploaded! Refreshing gallery...";
        uploadMsg.className = "form-msg ok";
        fileInput.value = "";
        loadGallery(client, grid);
      }
    });
  }
});

async function loadGallery(client, grid) {
  if (!client) {
    // Not configured yet — keep the photos already in the page.
    return;
  }

  const { data, error } = await client.storage.from(BUCKET).list(FOLDER, {
    sortBy: { column: "created_at", order: "desc" },
  });

  if (error || !data || data.length === 0) {
    // No uploads yet — keep the photos already in the page.
    return;
  }

  grid.innerHTML = data
    .filter((f) => f.name && !f.name.startsWith("."))
    .map((file, i) => {
      const { data: urlData } = client.storage.from(BUCKET).getPublicUrl(`${FOLDER}/${file.name}`);
      return `<figure style="animation-delay:${i * 0.06}s"><img src="${urlData.publicUrl}" alt="Sameer Cattle Breeders farm photo" loading="lazy"></figure>`;
    })
    .join("");
}
