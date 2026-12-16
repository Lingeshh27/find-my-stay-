const pool = require('../config/db');
const fs = require('fs');
const path = require('path');

// GET /api/hotels
exports.getHotels = async (req, res) => {
  try {
    const { title, minPrice, maxPrice, page = 1, limit = 6, sort } = req.query;
    const conditions = [];
    const values = [];
    let idx = 1;

    if (title) {
      conditions.push(`title ILIKE $${idx++}`);
      values.push(`%${title}%`);
    }
    if (minPrice) {
      conditions.push(`price >= $${idx++}`);
      values.push(minPrice);
    }
    if (maxPrice) {
      conditions.push(`price <= $${idx++}`);
      values.push(maxPrice);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const offset = (Number(page) - 1) * Number(limit);

    let orderBy = 'ORDER BY id DESC';
    if (sort === 'low') orderBy = 'ORDER BY price ASC';
    if (sort === 'high') orderBy = 'ORDER BY price DESC';

    const countResult = await pool.query(`SELECT COUNT(*) FROM hotels ${where}`, values);
    const total = parseInt(countResult.rows[0].count);

    const dataResult = await pool.query(
      `SELECT * FROM hotels ${where} ${orderBy} LIMIT $${idx++} OFFSET $${idx++}`,
      [...values, Number(limit), offset]
    );

    res.json({ data: dataResult.rows, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/hotels/:id
exports.getHotelById = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM hotels WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Hotel not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/hotels
exports.createHotel = async (req, res) => {
  try {
    const { title, description, latitude, longitude, price } = req.body;

    if (!title || !description || !latitude || !longitude || !price) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Image is required' });
    }

    const imagePath = `/uploads/${req.file.filename}`;
    const result = await pool.query(
      `INSERT INTO hotels (title, description, latitude, longitude, price, image)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [title, description, latitude, longitude, price, imagePath]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/hotels/:id
exports.updateHotel = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, latitude, longitude, price } = req.body;

    const existing = await pool.query('SELECT * FROM hotels WHERE id = $1', [id]);
    if (existing.rows.length === 0) return res.status(404).json({ error: 'Hotel not found' });

    let imagePath = existing.rows[0].image;

    if (req.file) {
      const oldFile = path.join(__dirname, '../../', existing.rows[0].image);
      if (fs.existsSync(oldFile)) fs.unlinkSync(oldFile);
      imagePath = `/uploads/${req.file.filename}`;
    }

    const result = await pool.query(
      `UPDATE hotels SET title=$1, description=$2, latitude=$3, longitude=$4, price=$5, image=$6, updated_at=NOW()
       WHERE id=$7 RETURNING *`,
      [title, description, latitude, longitude, price, imagePath, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/hotels/:id
exports.deleteHotel = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await pool.query('SELECT * FROM hotels WHERE id = $1', [id]);
    if (existing.rows.length === 0) return res.status(404).json({ error: 'Hotel not found' });

    const imagePath = path.join(__dirname, '../../', existing.rows[0].image);
    if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);

    await pool.query('DELETE FROM hotels WHERE id = $1', [id]);
    res.json({ message: 'Hotel deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};