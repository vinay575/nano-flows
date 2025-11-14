const pool = require('../config/db');

const createPurchase = async (req, res) => {
  try {
    const { course_id, razorpay_payment_id, razorpay_order_id, amount } = req.body;
    const user_id = req.user.id;

    if (!course_id) {
      return res.status(400).json({ error: 'Course ID is required' });
    }

    const existingPurchase = await pool.query(
      'SELECT * FROM purchases WHERE user_id = $1 AND course_id = $2',
      [user_id, course_id]
    );

    if (existingPurchase.rows.length > 0) {
      return res.status(400).json({ error: 'Course already purchased' });
    }

    const result = await pool.query(
      `INSERT INTO purchases (user_id, course_id, razorpay_payment_id, razorpay_order_id, amount, status)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [user_id, course_id, razorpay_payment_id || 'FREE', razorpay_order_id, amount || 0, 'completed']
    );

    res.status(201).json({ message: 'Purchase successful', purchase: result.rows[0] });
  } catch (error) {
    console.error('Create purchase error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getUserPurchases = async (req, res) => {
  try {
    const user_id = req.user.id;

    const result = await pool.query(
      `SELECT 
        p.id AS purchase_id,
        p.user_id,
        p.course_id,
        p.amount,
        p.status,
        p.purchased_at,
        c.id AS course_id_alt,
        c.title,
        c.description,
        c.price,
        c.category,
        c.thumbnail,
        c.instructor_name
       FROM purchases p
       JOIN courses c ON p.course_id = c.id
       WHERE p.user_id = $1
       ORDER BY p.purchased_at DESC`,
      [user_id]
    );

    const purchases = result.rows.map(row => ({
      id: row.purchase_id,
      user_id: row.user_id,
      course_id: row.course_id,
      amount: row.amount,
      status: row.status,
      purchased_at: row.purchased_at,
      course: {
        id: row.course_id,
        title: row.title,
        description: row.description,
        price: row.price,
        category: row.category,
        thumbnail: row.thumbnail,
        instructor_name: row.instructor_name
      }
    }));

    res.json({ purchases });
  } catch (error) {
    console.error('Get purchases error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const checkPurchase = async (req, res) => {
  try {
    const { course_id } = req.params;
    const user_id = req.user.id;

    const result = await pool.query(
      'SELECT * FROM purchases WHERE user_id = $1 AND course_id = $2',
      [user_id, course_id]
    );

    res.json({ purchased: result.rows.length > 0 });
  } catch (error) {
    res.json({ purchased: false });
  }
};

const getAllPurchases = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.*, u.name as user_name, u.email, c.title as course_title
       FROM purchases p
       JOIN users u ON p.user_id = u.id
       JOIN courses c ON p.course_id = c.id
       ORDER BY p.purchased_at DESC`
    );

    res.json({ purchases: result.rows });
  } catch (error) {
    console.error('Get all purchases error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  createPurchase,
  getUserPurchases,
  checkPurchase,
  getAllPurchases
};
