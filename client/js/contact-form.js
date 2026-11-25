import { get, post, put } from "./api.js";
import { requireLogin, setupLogoutLink, isEditor } from "./auth.js";

// must match the default in server/models/Contact.js
const DEFAULT_IMAGE = "../assets/images/profile_default.jpeg";

if (requireLogin()) {
  setupLogoutLink();

  // viewers cannot add or edit contacts
  if (!isEditor()) {
    window.location.href = "contacts.html";
  } else {
    // an id in the address means edit, no id means create
    const contactId = new URLSearchParams(window.location.search).get("id");
    const isEditing = Boolean(contactId);

    const form = document.getElementById("contact-form");
    const nameInput = document.getElementById("name");
    const phoneInput = document.getElementById("phone");
    const emailInput = document.getElementById("email");
    const imageInput = document.getElementById("image");
    const tagsInput = document.getElementById("tags");
    const messageEl = document.getElementById("message");
    const formTitle = document.getElementById("form-title");
    const submitBtn = form.querySelector("button[type=submit]");

    formTitle.textContent = isEditing ? "Edit Contact" : "Add Contact";
    submitBtn.textContent = isEditing ? "Update" : "Save";

    // fills the form with the saved contact (edit mode only)
    const loadContact = async () => {
      try {
        const contact = await get("/contacts/" + contactId);

        nameInput.value = contact.name || "";
        phoneInput.value = contact.phone || "";
        emailInput.value = contact.email || "";
        tagsInput.value = Array.isArray(contact.tags) ? contact.tags.join(", ") : "";

        // leave the field empty when the contact uses the default picture
        imageInput.value = contact.image === DEFAULT_IMAGE ? "" : contact.image || "";
      } catch (error) {
        messageEl.textContent = error.message;
        // the contact could not be loaded, so do not allow saving
        submitBtn.disabled = true;
      }
    };

    if (isEditing) {
      loadContact();
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      messageEl.textContent = "";

      const data = {
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        email: emailInput.value.trim(),
        tags: tagsInput.value.trim(),
        image: imageInput.value.trim(),
      };

      submitBtn.disabled = true;

      try {
        const savedContact = isEditing
          ? await put("/contacts/" + contactId, data)
          : await post("/contacts", data);

        // after add or update, go to the details page
        window.location.href = "contact-details.html?id=" + savedContact._id;
      } catch (error) {
        messageEl.textContent = error.message;
        submitBtn.disabled = false;
      }
    });
  }
}