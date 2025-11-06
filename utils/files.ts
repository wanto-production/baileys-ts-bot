import fs from 'fs';
import { fileURLToPath } from 'url'; // Import untuk mengonversi URL ke path
import path from 'path';
import { dirname } from 'path'; // Import untuk mendapatkan nama direktori

// Dapatkan __dirname dalam lingkungan ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Mendapatkan path lengkap dari file JSON.
 * @param {string} filename - Nama file JSON.
 * @returns {string} - Path lengkap file JSON.
 */
const getFilePath = (filename: string): string =>
  // Gunakan __dirname yang disimulasikan
  path.join(__dirname, '..', 'system', filename);

/**
 * Membaca file JSON secara asinkron.
 * @param {string} filename - Nama file JSON.
 * @returns {Promise<any>} - Data JSON yang telah dibaca.
 */
export const readJson = async (filename: string): Promise<any> => {
  try {
    const fullPath = getFilePath(filename);
    if (!fs.existsSync(fullPath)) {
      // Opsional: Buat file dengan struktur default jika tidak ada
      // await writeJson(filename, {}); // Jika kamu ingin file dibuat otomatis
      return {}; // Jika file tidak ada, kembalikan objek kosong
    }
    const data = await fs.promises.readFile(fullPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Gagal membaca file ${filename}:`, error);
    // Disarankan untuk mengembalikan objek kosong {} daripada null
    // untuk mencegah error "Cannot read properties of null" di tempat lain
    return {};
  }
};

/**
 * Mengedit file JSON dengan data baru.
 * @param {string} filename - Nama file JSON.
 * @param {object} newData - Data yang akan disimpan.
 * @returns {Promise<boolean>} - Status sukses atau gagal.
 */
export const writeJson = async (filename: string, newData: object): Promise<boolean> => {
  try {
    const fullPath = getFilePath(filename);
    await fs.promises.writeFile(fullPath, JSON.stringify(newData, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error(`Gagal menulis file ${filename}:`, error);
    return false;
  }
};

/**
 * Mengupdate properti tertentu dalam file JSON.
 * @param {string} filename - Nama file JSON.
 * @param {string} key - Kunci yang akan diperbarui.
 * @param {any} value - Nilai baru.
 * @returns {Promise<boolean>} - Status sukses atau gagal.
 */
export const updateJson = async (filename: string, key: string, value: any): Promise<boolean> => {
  try {
    const data = await readJson(filename);
    // Periksa apakah data adalah objek sebelum mengakses propertinya
    if (typeof data !== 'object' || data === null) {
      console.error(`Data dari ${filename} tidak valid untuk diupdate.`);
      return false;
    }

    data[key] = value; // Update data
    return await writeJson(filename, data);
  } catch (error) {
    console.error(`Gagal mengupdate file ${filename}:`, error);
    return false;
  }
};
