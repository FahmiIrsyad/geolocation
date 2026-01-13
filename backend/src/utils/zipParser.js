import AdmZip from "adm-zip";

const parseLine = (line) => {
  const parts = line.split(",").map((part) => part.trim());
  if (parts.length !== 3) {
    return null;
  }

  const [name, latText, lngText] = parts;
  const latitude = Number.parseFloat(latText);
  const longitude = Number.parseFloat(lngText);

  if (!name || Number.isNaN(latitude) || Number.isNaN(longitude)) {
    return null;
  }

  return { name, latitude, longitude };
};

export const parseZipLocations = (buffer) => {
  const zip = new AdmZip(buffer);
  const entries = zip.getEntries().filter((entry) => !entry.isDirectory);

  const txtEntries = entries.filter((entry) => entry.entryName.toLowerCase().endsWith(".txt"));

  if (entries.length !== 1 || txtEntries.length !== 1) {
    return { error: "ZIP must contain exactly one .txt file" };
  }

  const content = txtEntries[0].getData().toString("utf8");
  const lines = content.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

  if (lines.length === 0) {
    return { error: "TXT file is empty" };
  }

  const locations = [];
  for (const line of lines) {
    const parsed = parseLine(line);
    if (!parsed) {
      return { error: "TXT file has invalid format" };
    }
    locations.push(parsed);
  }

  return { locations };
};
