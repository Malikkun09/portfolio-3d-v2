export type ContactKey = "school" | "personal" | "whatsapp";

/** Obfuscated at rest — decoded only when triggered by explicit user interaction */
const CONTACT_PAYLOAD: Record<ContactKey, string> = {
  school: "bXVoYW1tYWQubWFsaWszNDEyM0BzbWsuYmVsYWphci5pZA==",
  personal: "bWFsaWthY2Nvbmx5b25lQGdtYWlsLmNvbQ==",
  whatsapp: "NjI4ODkxOTgzNzIz",
};

function decodeBase64(value: string): string {
  if (typeof window === "undefined" || typeof window.atob !== "function") {
    return "";
  }
  try {
    return window.atob(value);
  } catch {
    return "";
  }
}

export function getDecodedContact(key: ContactKey): string {
  return decodeBase64(CONTACT_PAYLOAD[key]);
}

export function buildContactHref(key: ContactKey): string {
  const decoded = getDecodedContact(key);
  if (!decoded) return "#contact";
  if (key === "whatsapp") {
    return `https://wa.me/${decoded}`;
  }
  return `mailto:${decoded}`;
}
