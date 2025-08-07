/* Image utilities */

/**
 * Optimizes an image URL by appending query parameters for resizing.
 * @param url - The original image URL.
 * @param width - The desired width.
 * @param height - The desired height.
 * @returns The optimized image URL.
 */
export function optimizeImageUrl(url: string, width: number, height: number): string {
  return `${url}?w=${width}&h=${height}&fit=crop`;
}

/**
 * Converts an image to a base64 string.
 * @param file - The image file.
 * @returns A promise resolving to the base64 string.
 */
export function imageToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}