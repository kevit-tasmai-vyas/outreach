// ---------- 1. Imports ----------
import { get, remove } from "./api.js";
import { requireLogin, setupLogoutLink, isEditor } from "./auth.js";

// This must be the same as the default image in server/models/Contact.js
const DEFAULT_IMAGE = "../assets/images/profile_default.jpeg";

// ---------- 2. Find the HTML elements ----------
const photo = document.getElementById("contact-image");
const nameText = document.getElementById("detail-name");
const phoneText = document.getElementById("detail-phone");
const emailText = document.getElementById("detail-email");
const tagsBox = document.getElementById("detail-tags");
const messageText = document.getElementById("message");
const editLink = document.getElementById("edit-link");
const deleteButton = document.getElementById("delete-button");

// ---------- 3. Get the contact id from the address ----------
// The address looks like: contact-details.html?id=12345
const params = new URLSearchParams(window.location.search);
const contactId = params.get("id");

// ---------- 4. Small helper functions ----------

// Hide the Edit and Delete buttons
function hideButtons() {
  editLink.style.display = "none";
  deleteButton.style.display = "none";
}

// Show the picture. If the link is broken, show the default picture.
function showPhoto(imageLink) {
  photo.onerror = function () {
    photo.onerror = null; // stop here, so a broken default image cannot loop
    photo.src = DEFAULT_IMAGE;
  };
  photo.src = imageLink || DEFAULT_IMAGE;
}

// Show the tags as small badges
function showTags(tags) {
  tagsBox.textContent = ""; // clear old content

  if (tags.length === 0) {
    tagsBox.textContent = "No tags";
    return;
  }

  for (let i = 0; i < tags.length; i++) {
    const badge = document.createElement("span");
    badge.className = "tag";
    badge.textContent = tags[i];
    tagsBox.appendChild(badge);
    tagsBox.appendChild(document.createTextNode(" ")); // space between tags
  }
}

// ---------- 5. Main functions ----------

// Get the contact from the server and fill the page
async function loadContact() {
  try {
    const contact = await get("/contacts/" + contactId);

    nameText.textContent = contact.name;
    phoneText.textContent = contact.phone;
    emailText.textContent = contact.email || "Not provided";

    showPhoto(contact.image);
    showTags(contact.tags);

    // the Edit button goes to the form with this contact's id
    editLink.href = "contact-form.html?id=" + contact._id;
  } catch (error) {
    // show the error and hide the buttons, because there is no contact
    messageText.textContent = error.message;
    hideButtons();
  }
}

// Delete the contact, then go back to the list
async function deleteContact() {
  const sure = confirm("Delete this contact?");

  if (!sure) {
    return; // the user clicked Cancel
  }

  try {
    await remove("/contacts/" + contactId);
    window.location.href = "contacts.html";
  } catch (error) {
    messageText.textContent = error.message;
  }
}

// ---------- 6. Start the page ----------
function startPage() {
  setupLogoutLink();

  // no id in the address means there is nothing to show
  if (!contactId) {
    window.location.href = "contacts.html";
    return;
  }

  // viewers can only look, so hide Edit and Delete
  if (!isEditor()) {
    hideButtons();
  }

  deleteButton.addEventListener("click", deleteContact);
  loadContact();
}

// only run the page when the user is logged in
if (requireLogin()) {
  startPage();
}