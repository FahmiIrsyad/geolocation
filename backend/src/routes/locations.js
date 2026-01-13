import express from "express";
import multer from "multer";
import { authenticate } from "../middleware/auth.js";
import { query, getClient } from "../db.js";
import { parseZipLocations } from "../utils/zipParser.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

router.use(authenticate);

router.get("/", async (req, res, next) => {
  try {
    const result = await query(
      "SELECT id, name, latitude, longitude, created_at FROM locations WHERE user_id = $1 ORDER BY created_at DESC",
      [req.user.id]
    );
    return res.json(result.rows);
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, latitude, longitude } = req.body;
    const lat = Number.parseFloat(latitude);
    const lng = Number.parseFloat(longitude);

    if (!name || Number.isNaN(lat) || Number.isNaN(lng)) {
      return res.status(400).json({ message: "Name, latitude, and longitude are required" });
    }

    const result = await query(
      "INSERT INTO locations (user_id, name, latitude, longitude) VALUES ($1, $2, $3, $4) RETURNING id, name, latitude, longitude, created_at",
      [req.user.id, name, lat, lng]
    );
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    return next(error);
  }
});

router.post("/bulk-upload", upload.single("file"), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "ZIP file is required" });
    }

    const { locations, error } = parseZipLocations(req.file.buffer);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const client = await getClient();
    try {
      await client.query("BEGIN");
      const insertValues = [];
      const params = [];
      let index = 1;

      for (const location of locations) {
        insertValues.push(`($${index++}, $${index++}, $${index++}, $${index++})`);
        params.push(req.user.id, location.name, location.latitude, location.longitude);
      }

      const sql = `
        INSERT INTO locations (user_id, name, latitude, longitude)
        VALUES ${insertValues.join(", ")}
        RETURNING id, name, latitude, longitude, created_at
      `;

      const result = await client.query(sql, params);
      await client.query("COMMIT");
      return res.status(201).json({ locations: result.rows });
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  } catch (error) {
    return next(error);
  }
});

export default router;
