const jwt = require('jsonwebtoken');
const db = require('../db');

exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      });
    }
    const [rows] = await db.query(
      'SELECT id, email, password FROM admin WHERE email = ?',
      [email]
    );
    if (rows.length === 0) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }
    const admin = rows[0];
    if (admin.password !== password) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }
    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
        
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );
    res.status(200).json({
      message: 'Login successful',
      token,
      admin: {
        id: admin.id,
        email: admin.email, 
      }
    });
  } catch (error) {
    // console.error('Admin login error:', error);
    res.status(500).json({
      message: 'Server error'
    });
  }
};
