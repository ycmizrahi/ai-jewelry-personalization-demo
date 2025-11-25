/**
 * Converts a Blob or File to base64 string
 * Ported from Chrome extension sidepanel.js (lines 2261-2268)
 * @param {Blob|File} blob - The blob/file to convert
 * @returns {Promise<string>} - Base64 data URL
 */
export function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Fetches an image URL and converts it to base64
 * @param {string} imageUrl - URL or path to the image
 * @returns {Promise<string>} - Base64 string (without data URI prefix)
 */
export async function imageUrlToBase64(imageUrl) {
  const response = await fetch(imageUrl);
  const blob = await response.blob();
  const base64 = await blobToBase64(blob);
  // Remove data URI prefix (e.g., "data:image/png;base64,")
  return base64.split(',')[1];
}

/**
 * Loads an image from the assets folder and converts to base64
 * @param {string} filename - Filename in /assets folder
 * @returns {Promise<string>} - Base64 string (without data URI prefix)
 */
export async function loadAssetAsBase64(filename) {
  const imagePath = `/assets/${filename}`;
  return imageUrlToBase64(imagePath);
}

/**
 * Gets the MIME type from a base64 data URL
 * @param {string} base64WithPrefix - Base64 string with data URI prefix
 * @returns {string} - MIME type (e.g., "image/png")
 */
export function getMimeType(base64WithPrefix) {
  const match = base64WithPrefix.match(/data:([^;]+);base64,/);
  return match ? match[1] : 'image/png';
}
