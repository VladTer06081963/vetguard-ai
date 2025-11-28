// Simulates End-to-End Encryption using Web Crypto API (AES-GCM)
// In a real app, the key would be derived from a user password or managed via a secure key management system.
// For this demo, we generate a random key and store it in session storage (so it persists on refresh but is separate from data).

const KEY_STORAGE_NAME = 'vetguard_master_key';

// Check if Web Crypto API is available
function isCryptoAvailable(): boolean {
  return typeof window !== 'undefined' &&
    window.crypto &&
    window.crypto.subtle !== undefined;
}

async function getOrCreateKey(): Promise<CryptoKey | null> {
  if (!isCryptoAvailable()) {
    console.warn('Web Crypto API not available. Running in insecure mode.');
    return null;
  }

  let jwkStr = sessionStorage.getItem(KEY_STORAGE_NAME);

  if (jwkStr) {
    const jwk = JSON.parse(jwkStr);
    return window.crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "AES-GCM", length: 256 },
      true,
      ["encrypt", "decrypt"]
    );
  }

  const key = await window.crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"]
  );

  const exported = await window.crypto.subtle.exportKey("jwk", key);
  sessionStorage.setItem(KEY_STORAGE_NAME, JSON.stringify(exported));
  return key;
}

export async function encryptData(data: any): Promise<{ iv: number[]; cipherText: number[] }> {
  const key = await getOrCreateKey();

  // Fallback: if crypto is not available, use base64 encoding (NOT SECURE, just for demo)
  if (!key || !isCryptoAvailable()) {
    const jsonStr = JSON.stringify(data);
    const encoded = btoa(jsonStr);
    return {
      iv: [],
      cipherText: Array.from(new TextEncoder().encode(encoded))
    };
  }

  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encodedData = new TextEncoder().encode(JSON.stringify(data));

  const encryptedBuffer = await window.crypto.subtle.encrypt(
    { name: "AES-GCM", iv: iv },
    key,
    encodedData
  );

  return {
    iv: Array.from(iv),
    cipherText: Array.from(new Uint8Array(encryptedBuffer))
  };
}

export async function decryptData(encryptedObj: { iv: number[]; cipherText: number[] }): Promise<any> {
  try {
    const key = await getOrCreateKey();

    // Fallback: if crypto is not available, decode base64
    if (!key || !isCryptoAvailable()) {
      const encoded = new TextDecoder().decode(new Uint8Array(encryptedObj.cipherText));
      const jsonStr = atob(encoded);
      return JSON.parse(jsonStr);
    }

    const iv = new Uint8Array(encryptedObj.iv);
    const cipherText = new Uint8Array(encryptedObj.cipherText);

    const decryptedBuffer = await window.crypto.subtle.decrypt(
      { name: "AES-GCM", iv: iv },
      key,
      cipherText
    );

    const decodedString = new TextDecoder().decode(decryptedBuffer);
    return JSON.parse(decodedString);
  } catch (e) {
    console.error("Decryption failed", e);
    return null;
  }
}