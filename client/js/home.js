// ---------- 1. Imports ----------
import { get } from "./api.js";
import { requireLogin, setupLogoutLink, getUser } from "./auth.js";

// ---------- 2. Find the HTML elements ----------
const welcomeName = document.getElementById("welcome-name");
const topTagsBody = document.getElementById("top-tags-body");

// ---------- 3. Main functions ----------

// Show "Welcome, <name>" using the user saved at login
function showWelcome() {
  const user = getUser();

  if (user) {
    welcomeName.textContent = "Welcome, " + user.name;
  } else {
    welcomeName.textContent = "Welcome to OutreachHub";
  }
}

// Put one message row in the Top Tags table (used for empty or error cases)
function showTagsMessage(text) {
  topTagsBody.textContent = "";

  const row = document.createElement("tr");
  const cell = document.createElement("td");
  cell.colSpan = 2; // the cell covers both columns
  cell.textContent = text;

  row.appendChild(cell);
  topTagsBody.appendChild(row);
}

// Get the top 5 tags from the server and fill the table
async function loadTopTags() {
  try {
    const tags = await get("/contacts/tags/top");

    if (tags.length === 0) {
      showTagsMessage("No tags yet");
      return;
    }

    topTagsBody.textContent = ""; // clear old rows

    for (let i = 0; i < tags.length; i++) {
      const row = document.createElement("tr");

      const tagCell = document.createElement("td");
      tagCell.textContent = tags[i].tag;

      const countCell = document.createElement("td");
      countCell.textContent = tags[i].count;

      row.appendChild(tagCell);
      row.appendChild(countCell);
      topTagsBody.appendChild(row);
    }
  } catch (error) {
    showTagsMessage(error.message);
  }
}

// ---------- 4. Start the page ----------
function startPage() {
  setupLogoutLink();
  showWelcome();
  loadTopTags();
}

// only run the page when the user is logged in
if (requireLogin()) {
  startPage();
}