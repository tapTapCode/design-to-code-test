/**
 * @param {{ address: string; city: string }} office
 * @returns {string} Two-line address for whitespace-pre-line rendering.
 */
export function formatOfficeAddressLines(office) {
  return `${office.address}\n${office.city}`;
}
