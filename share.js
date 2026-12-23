const KUNA_APP_URL = "https://amadoualikampore-hash.github.io/kuna-academy/";

function getKunaRefCode() {
  const el = document.querySelector("[data-ref-code], #refCode, .ref-code");
  const text = el ? el.textContent.trim() : "";
  return text || "KUNA-ADM";
}

function getKunaInviteLink() {
  const code = getKunaRefCode();
  return `${KUNA_APP_URL}?ref=${encodeURIComponent(code)}`;
}

window.shareKunaWhatsApp = function () {
  const code = getKunaRefCode();
  const link = getKunaInviteLink();
  const msg = encodeURIComponent(
    `Join Kamporito USDT Niger Academy (KUNA)! Use my referral code: ${code}\nLink: ${link}`
  );
  window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
};

window.copyKunaInviteLink = async function () {
  const link = getKunaInviteLink();
  try {
    await navigator.clipboard.writeText(link);
    return link;
  } catch (e) {
    return link;
  }
};

(function saveKunaRefFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const ref = params.get("ref");
  if (ref) {
    localStorage.setItem("kuna_referred_by", ref.trim());
  }
})();
