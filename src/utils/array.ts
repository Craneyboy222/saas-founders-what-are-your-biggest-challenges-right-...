export function removeDuplicates(arr: any[]): any[] {
  try {
    return [...new Set(arr)];
  } catch (error) {
    console.error('Error removing duplicates:', error);
    throw new Error('Array error');
  }
}

export function flattenArray(arr: any[]): any[] {
  try {
    return arr.reduce((acc, val) => acc.concat(Array.isArray(val) ? flattenArray(val) : val), []);
  } catch (error) {
    console.error('Error flattening array:', error);
    throw new Error('Array error');
  }
}