import { get, remove } from "./api.js";
import { requireLogin, setupLogoutLink, isEditor } from "./auth.js";

const DEFAULT_IMAGE = "../assets/images/profile_default.jpeg";
const LIMIT = 5;

// only run the page when the user is logged in
if (requireLogin()) {
  setupLogoutLink();

  // elements from contacts.html
  const contactsBody = document.getElementById("contacts-body");
  const pagination = document.getElementById("pagination");
  const message = document.getElementById("message");
  const addButton = document.getElementById("add-contact-btn");

  let currentPage = 1;

  // viewers cannot add contacts
  if (!isEditor() && addButton) {
    addButton.style.display = "none";
  }

  // makes one table cell with a data-label (used by the mobile card layout)
  const makeCell = (label) => {
    const cell = document.createElement("td");
    cell.setAttribute("data-label", label);
    return cell;
  };

  // builds the table rows
  const showContacts = (contacts) => {
    contactsBody.textContent = "";

    if (contacts.length === 0) {
      message.textContent = "No contacts found.";
      return;
    }

    message.textContent = "";
    const editor = isEditor();

    contacts.forEach((contact) => {
      const row = document.createElement("tr");

      // photo
      const photoCell = makeCell("Photo");
      const photo = document.createElement("img");
      photo.className = "contact-photo";
      photo.alt = "Contact photo";
      photo.src = contact.image || DEFAULT_IMAGE;
      // if the link is broken, show the default picture (only once, to avoid a loop)
      photo.addEventListener(
        "error",
        () => {
          photo.src = DEFAULT_IMAGE;
        },
        { once: true }
      );
      photoCell.appendChild(photo);

      // name and phone
      const nameCell = makeCell("Name");
      nameCell.textContent = contact.name;

      const phoneCell = makeCell("Phone");
      phoneCell.textContent = contact.phone;

      // tags (wrapped in one span so the mobile layout keeps them together)
      const tagsCell = makeCell("Tags");
      const tagsWrapper = document.createElement("span");
      contact.tags.forEach((tag) => {
        const tagSpan = document.createElement("span");
        tagSpan.className = "tag";
        tagSpan.textContent = tag;
        tagsWrapper.appendChild(tagSpan);
        tagsWrapper.appendChild(document.createTextNode(" "));
      });
      tagsCell.appendChild(tagsWrapper);

      // actions
      const actionsCell = makeCell("Actions");
      const buttons = document.createElement("div");
      buttons.className = "buttons";

      const viewLink = document.createElement("a");
      viewLink.href = "contact-details.html?id=" + contact._id;
      viewLink.className = "btn btn-gray btn-small";
      viewLink.textContent = "View";
      buttons.appendChild(viewLink);

      // viewers only get the View button
      if (editor) {
        const editLink = document.createElement("a");
        editLink.href = "contact-form.html?id=" + contact._id;
        editLink.className = "btn btn-gray btn-small";
        editLink.textContent = "Edit";
        buttons.appendChild(editLink);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "btn btn-red btn-small";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = contact._id;
        buttons.appendChild(deleteButton);
      }

      actionsCell.appendChild(buttons);

      row.append(photoCell, nameCell, phoneCell, tagsCell, actionsCell);
      contactsBody.appendChild(row);
    });
  };

  // adds one link to the pagination bar
  const addPageLink = (text, targetPage, isActive) => {
    const link = document.createElement("a");
    link.href = "#";
    link.textContent = text;

    if (isActive) {
      link.className = "active";
    }

    link.addEventListener("click", (event) => {
      event.preventDefault();
      loadContacts(targetPage);
    });

    pagination.appendChild(link);
  };

  // builds the pagination bar
  const showPagination = (page, totalPages) => {
    pagination.textContent = "";

    // nothing to show for a single page
    if (totalPages <= 1) {
      return;
    }

    if (page > 1) {
      addPageLink("Previous", page - 1, false);
    }

    for (let i = 1; i <= totalPages; i++) {
      addPageLink(String(i), i, i === page);
    }

    if (page < totalPages) {
      addPageLink("Next", page + 1, false);
    }
  };

  // gets one page of contacts from the server
  const loadContacts = async (page) => {
    try {
      const data = await get("/contacts?page=" + page + "&limit=" + LIMIT);

      currentPage = data.page;
      showContacts(data.contacts);
      showPagination(data.page, data.totalPages);
    } catch (error) {
      message.textContent = error.message;
    }
  };

  // delete: one listener on the table body for all Delete buttons
  contactsBody.addEventListener("click", async (event) => {
    const deleteButton = event.target.closest("button[data-id]");

    if (!deleteButton) {
      return;
    }

    if (!confirm("Delete this contact?")) {
      return;
    }

    // remember how many rows are on this page before deleting
    const rowsOnPage = contactsBody.children.length;

    try {
      await remove("/contacts/" + deleteButton.dataset.id);

      // if the last row of a later page was deleted, go one page back
      if (rowsOnPage === 1 && currentPage > 1) {
        loadContacts(currentPage - 1);
      } else {
        loadContacts(currentPage);
      }
    } catch (error) {
      message.textContent = error.message;
    }
  });

  // start with page 1
  loadContacts(1);
}