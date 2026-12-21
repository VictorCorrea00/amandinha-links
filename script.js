// Edite somente este objeto para personalizar a página.
const PROFILE_CONFIG = {
  displayName: "Amandinha Ribeiro",
  handle: "@amandinharibeiro",
  monogram: "AR", // Usado caso photoUrl falhe ou fique vazio
  photoUrl: "photo.jpg", // Foto completa (ex.: "photo.jpg" ou URL https://)
  adultNote: "Conteúdo exclusivo para maiores de 18 anos.",
  primaryLabel: "Clique aqui para liberar o acesso (+18)",
  beaconsUrl: "https://beacons.ai/amandinharibeiro",
  footerText: "beacons.ai/amandinharibeiro · Apenas +18",
};

function sanitizeUrl(rawUrl) {
  if (typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";

  try {
    const parsed = new URL(trimmed, window.location.href);
    if (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:"
    ) {
      return parsed.href;
    }
  } catch {
    return "";
  }
  return "";
}

function sanitizeMediaUrl(rawUrl) {
  if (typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";

  if (!/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed) && !trimmed.startsWith("//")) {
    return trimmed;
  }
  return sanitizeUrl(trimmed);
}

function applyProfile() {
  const nameEl = document.getElementById("profile-name");
  const handleEl = document.getElementById("profile-handle");
  const noteEl = document.getElementById("notice-text");
  const labelEl = document.getElementById("primary-label");
  const primaryLink = document.getElementById("primary-link");
  const footerEl = document.getElementById("footer-text");
  const photoEl = document.getElementById("profile-photo");
  const backdropEl = document.getElementById("photo-backdrop");
  const monogramEl = document.getElementById("profile-monogram");

  nameEl.textContent = PROFILE_CONFIG.displayName;
  handleEl.textContent = PROFILE_CONFIG.handle;
  noteEl.textContent = PROFILE_CONFIG.adultNote;
  labelEl.textContent = PROFILE_CONFIG.primaryLabel;
  footerEl.textContent = PROFILE_CONFIG.footerText;
  document.title = `${PROFILE_CONFIG.displayName} · Acesso +18`;

  const safeTarget = sanitizeUrl(PROFILE_CONFIG.beaconsUrl);
  if (safeTarget) {
    primaryLink.href = safeTarget;
  } else {
    primaryLink.removeAttribute("href");
    primaryLink.setAttribute("aria-disabled", "true");
  }

  monogramEl.textContent =
    PROFILE_CONFIG.monogram ||
    PROFILE_CONFIG.displayName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0] || "")
      .join("")
      .toUpperCase();

  const safePhoto = sanitizeMediaUrl(PROFILE_CONFIG.photoUrl);
  if (safePhoto) {
    photoEl.src = safePhoto;
    photoEl.alt = `Foto de ${PROFILE_CONFIG.displayName}`;
    photoEl.hidden = false;
    backdropEl.src = safePhoto;
    backdropEl.hidden = false;
    monogramEl.hidden = true;
    photoEl.addEventListener("error", () => {
      photoEl.hidden = true;
      backdropEl.hidden = true;
      monogramEl.hidden = false;
    });
  } else {
    photoEl.hidden = true;
    backdropEl.hidden = true;
    monogramEl.hidden = false;
  }
}

function initDeclineToggle() {
  const declineBtn = document.getElementById("decline-btn");
  const backBtn = document.getElementById("back-btn");
  const gateView = document.getElementById("gate-view");
  const declinedView = document.getElementById("declined-view");

  declineBtn.addEventListener("click", () => {
    gateView.hidden = true;
    declinedView.hidden = false;
    backBtn.focus();
  });

  backBtn.addEventListener("click", () => {
    declinedView.hidden = true;
    gateView.hidden = false;
    declineBtn.focus();
  });
}

applyProfile();
initDeclineToggle();
