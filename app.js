const profiles = [
  { name: "Amara", age: 28, city: "Nairobi", country: "Kenya", region: "Africa", initial: "A", color: "linear-gradient(145deg, #e6b49b, #b96654)", photo: "photo-1531123897727-8f129e1688ce" },
  { name: "Luca", age: 31, city: "Lisbon", country: "Portugal", region: "Europe", initial: "L", color: "linear-gradient(145deg, #eac696, #8c9972)", photo: "photo-1506794778202-cad84cf45f1d" },
  { name: "Zuri", age: 26, city: "Cape Town", country: "South Africa", region: "Africa", initial: "Z", color: "linear-gradient(145deg, #d9bd9a, #8a6e5d)", photo: "photo-1517841905240-472988babdf9" },
  { name: "Sofia", age: 29, city: "Buenos Aires", country: "Argentina", region: "Americas", initial: "S", color: "linear-gradient(145deg, #d6a797, #80718d)", photo: "photo-1524504388940-b1c1722653e1" },
  { name: "Noah", age: 30, city: "Accra", country: "Ghana", region: "Africa", initial: "N", color: "linear-gradient(145deg, #e1be94, #8c745e)", photo: "photo-1507003211169-0a1dd7228f2d" },
  { name: "Mina", age: 27, city: "Seoul", country: "South Korea", region: "Asia", initial: "M", color: "linear-gradient(145deg, #e9b5b4, #957a91)", photo: "photo-1508214751196-bcfd4ca60f91" },
  { name: "Elena", age: 32, city: "Barcelona", country: "Spain", region: "Europe", initial: "E", color: "linear-gradient(145deg, #efc79f, #a87061)", photo: "photo-1534528741775-53994a69daeb" },
  { name: "Mateo", age: 29, city: "Mexico City", country: "Mexico", region: "Americas", initial: "M", color: "linear-gradient(145deg, #d9b78e, #68816b)", photo: "photo-1500648767791-00dcc994a43e" },
  { name: "Kesi", age: 29, city: "Kampala", country: "Uganda", region: "Africa", initial: "K", color: "linear-gradient(145deg, #d7ad91, #85705b)", photo: "photo-1544005313-94ddf0286df2" },
  { name: "Omar", age: 33, city: "Copenhagen", country: "Denmark", region: "Europe", initial: "O", color: "linear-gradient(145deg, #d0b59b, #687d80)", photo: "photo-1504593811423-6dd665756598" },
  { name: "Aya", age: 27, city: "Tokyo", country: "Japan", region: "Asia", initial: "A", color: "linear-gradient(145deg, #e4b7aa, #967887)", photo: "photo-1488426862026-3ee34a7d66df" },
  { name: "Nia", age: 28, city: "Sydney", country: "Australia", region: "Oceania", initial: "N", color: "linear-gradient(145deg, #edc49e, #7d8c78)", photo: "photo-1534751516642-a1af1ef26a56" },
  { name: "Rafael", age: 30, city: "Rio de Janeiro", country: "Brazil", region: "Americas", initial: "R", color: "linear-gradient(145deg, #dcb591, #71846e)", photo: "photo-1521119989659-a83eee488004" },
  { name: "Ivy", age: 26, city: "Vancouver", country: "Canada", region: "Americas", initial: "I", color: "linear-gradient(145deg, #e0bca8, #807b91)", photo: "photo-1494790108377-be9c29b29330" },
  { name: "Yusuf", age: 31, city: "Casablanca", country: "Morocco", region: "Africa", initial: "Y", color: "linear-gradient(145deg, #d8b795, #8b7965)", photo: "photo-1509967419530-da38b4704bc6" },
  { name: "Aria", age: 29, city: "Mumbai", country: "India", region: "Asia", initial: "A", color: "linear-gradient(145deg, #e6b9a2, #977c75)", photo: "photo-1529139574466-a303027c1d8b" }
];

const grid = document.querySelector("#profile-grid");
const searchInput = document.querySelector("#search-input");
const emptyState = document.querySelector("#empty-state");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const dialog = document.querySelector("#app-dialog");
const dialogBackdrop = document.querySelector("#dialog-backdrop");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCopy = document.querySelector("#dialog-copy");
const paymentFlow = document.querySelector("#payment-flow");
const paymentSteps = [...document.querySelectorAll(".payment-step")];
const copyPochiNumberButton = document.querySelector("#copy-pochi-number");
const pochiNumberInput = document.querySelector("#pochi-number");
const copyStatus = document.querySelector("#copy-status");
const profileDialog = document.querySelector("#profile-dialog");
const profileForm = document.querySelector("#profile-form");
const profileStatus = document.querySelector("#profile-status");
const accountButton = document.querySelector("#account-button");
const profileStorageKey = "orbit-profile";
let activeFilter = "all";

function readUserProfile() {
  try {
    const storedProfile = localStorage.getItem(profileStorageKey);
    if (!storedProfile) return null;

    const profile = JSON.parse(storedProfile);
    if (
      typeof profile.name !== "string" ||
      typeof profile.location !== "string" ||
      !Number.isInteger(profile.age) ||
      profile.age < 18 ||
      profile.age > 120
    ) {
      profileStatus.textContent = "The saved profile is invalid. Clear this site's browser data before creating another profile.";
      return null;
    }

    return {
      name: profile.name,
      age: profile.age,
      location: profile.location,
      region: "Your profile",
      initial: profile.name.charAt(0).toUpperCase(),
      color: "linear-gradient(145deg, #d7ddcb, #84917a)",
      isUser: true
    };
  } catch (error) {
    if (error instanceof DOMException || error instanceof SyntaxError) {
      profileStatus.textContent = "The saved profile couldn't be read from this browser. Clear this site's browser data to start over.";
      return null;
    }
    throw error;
  }
}

let userProfile = readUserProfile();

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderProfiles() {
  const query = searchInput.value.trim().toLowerCase();
  const allProfiles = userProfile ? [userProfile, ...profiles] : profiles;
  const visibleProfiles = allProfiles.filter((profile) => {
    const matchesRegion = activeFilter === "all" || (!profile.isUser && profile.region === activeFilter);
    const matchesSearch = `${profile.name} ${profile.city || ""} ${profile.country || ""} ${profile.location || ""}`.toLowerCase().includes(query);
    return matchesRegion && matchesSearch;
  });

  grid.innerHTML = visibleProfiles.map((profile) => {
    const photo = profile.photo
      ? `<img class="profile-photo" src="https://images.unsplash.com/${escapeHtml(profile.photo)}?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Illustrative stock portrait, not a member profile" loading="lazy" decoding="async">`
      : `<span class="profile-initial" aria-hidden="true">${escapeHtml(profile.initial)}</span>`;
    const location = profile.location || [profile.city, profile.country].filter(Boolean).join(", ");
    const label = profile.isUser ? "Your profile" : profile.region;
    return `
    <article class="profile-card">
      <div class="profile-art" style="background: ${profile.color}">
        ${photo}
        <span class="profile-tag">${escapeHtml(label)}</span>
        <button class="profile-heart" type="button" aria-label="Save ${escapeHtml(profile.name)}" aria-pressed="false">♡</button>
      </div>
      <div class="profile-info">
        <div class="profile-name-row">
          <div><span class="profile-name">${escapeHtml(profile.name)}</span><span class="profile-age">${profile.age}</span></div>
        </div>
        <p class="profile-location">${escapeHtml(location)}</p>
        <button class="chat-button" type="button" data-dialog="activation">Say hello <span aria-hidden="true">↗</span></button>
      </div>
    </article>
    `;
  }).join("");

  emptyState.hidden = visibleProfiles.length > 0;
}

function openDialog(kind) {
  paymentFlow.hidden = kind !== "activation";
  if (kind === "payout") {
    dialogTitle.textContent = "Partner rewards need clear rules";
    dialogCopy.textContent = "The KES 200 per-chat amount is only a proposed preview. Eligible chats, payout timing, dispute handling, and withdrawal methods must be defined before any reward is offered.";
  } else {
    setPaymentStep("method");
    dialogCopy.textContent = "One-time chat activation: KES 950. Payment is made outside this site and verified manually.";
  }

  dialog.showModal();
  dialogBackdrop.hidden = false;
}

function setPaymentStep(stepName) {
  paymentSteps.forEach((step) => {
    step.hidden = step.id !== `payment-step-${stepName}`;
  });

  const titles = {
    method: "Choose how to pay",
    mpesa: "Choose an M-Pesa option",
    pochi: "Pay via Pochi la Biashara",
    till: "Pay by Till"
  };
  dialogTitle.textContent = titles[stepName];
  copyStatus.textContent = "";
}

function closeDialog() {
  if (dialog.open) dialog.close();
  dialogBackdrop.hidden = true;
}

searchInput.addEventListener("input", renderProfiles);
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("selected", item === button));
    renderProfiles();
  });
});

grid.addEventListener("click", (event) => {
  const heart = event.target.closest(".profile-heart");
  if (!heart) return;
  const saved = heart.getAttribute("aria-pressed") !== "true";
  heart.setAttribute("aria-pressed", String(saved));
  heart.textContent = saved ? "♥" : "♡";
});

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-dialog]");
  if (trigger) openDialog(trigger.dataset.dialog);

  const paymentStep = event.target.closest("[data-payment-step]");
  if (paymentStep) setPaymentStep(paymentStep.dataset.paymentStep);
});

copyPochiNumberButton.addEventListener("click", async () => {
  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    pochiNumberInput.select();
    copyStatus.textContent = "Clipboard access isn't available here. The number is selected so you can copy it manually.";
    return;
  }

  try {
    await navigator.clipboard.writeText(pochiNumberInput.value);
    copyStatus.textContent = "Pochi number copied.";
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    pochiNumberInput.select();
    copyStatus.textContent = "Clipboard access was denied. The number is selected so you can copy it manually.";
  }
});

accountButton.addEventListener("click", () => {
  profileForm.reset();
  if (userProfile) {
    profileForm.elements.displayName.value = userProfile.name;
    profileForm.elements.age.value = String(userProfile.age);
    profileForm.elements.location.value = userProfile.location;
  }
  profileDialog.showModal();
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const displayName = profileForm.elements.displayName.value.trim();
  const age = Number(profileForm.elements.age.value);
  const location = profileForm.elements.location.value.trim();

  if (!displayName || !location || !Number.isInteger(age) || age < 18 || age > 120) {
    profileStatus.textContent = "Enter a display name, location, and a whole-number age of 18 or older.";
    return;
  }

  const nextProfile = { name: displayName, age, location };
  let saved = true;
  try {
    localStorage.setItem(profileStorageKey, JSON.stringify(nextProfile));
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    saved = false;
  }

  userProfile = {
    ...nextProfile,
    region: "Your profile",
    initial: displayName.charAt(0).toUpperCase(),
    color: "linear-gradient(145deg, #d7ddcb, #84917a)",
    isUser: true
  };
  activeFilter = "all";
  filterButtons.forEach((button) => button.classList.toggle("selected", button.dataset.filter === "all"));
  profileStatus.textContent = saved
    ? "Profile saved in this browser only. Your legal name was discarded; this preview doesn't publish or verify profiles."
    : "Profile added for this session, but browser storage is unavailable. It won't remain after this page closes.";
  renderProfiles();
  profileForm.reset();
  profileDialog.close();
});

document.querySelector("#cancel-profile").addEventListener("click", () => profileDialog.close());
profileDialog.addEventListener("close", () => profileForm.reset());

dialogBackdrop.addEventListener("click", closeDialog);
dialog.addEventListener("close", () => { dialogBackdrop.hidden = true; });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDialog();
});

renderProfiles();
