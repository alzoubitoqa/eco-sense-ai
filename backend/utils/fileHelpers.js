import fs from "fs/promises";

export const readJsonFile = async (filePath) => {
  try {
    const data = await fs.readFile(filePath, "utf-8");

    if (!data.trim()) return [];

    const parsedData = JSON.parse(data);

    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    return [];
  }
};

export const writeJsonFile = async (filePath, data) => {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
};