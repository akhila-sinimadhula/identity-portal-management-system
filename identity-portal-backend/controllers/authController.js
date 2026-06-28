const db = require('../config/db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const login = (req, res) => {

    const { email, password } = req.body;

    const query = `
        SELECT *
        FROM users
        WHERE email = ?
    `;

    db.query(
        query,
        [email],
        async (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (results.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid Credentials'
                });
            }

            const user = results[0];

            let passwordMatch = false;

            // support old admin account with plain text password
            if (user.password === password) {
                passwordMatch = true;
            } else {
                passwordMatch = await bcrypt.compare(
                    password,
                    user.password
                );
            }

            if (!passwordMatch) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid Credentials'
                });
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                process.env.JWT_SECRET || 'secretkey',
                {
                    expiresIn: '1d'
                }
            );

            res.json({
                success: true,
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });
        }
    );
};

const updateProfile = (req, res) => {

    const { name, email } = req.body;

    const query = `
        UPDATE users
        SET name = ?, email = ?
        WHERE id = ?
    `;

    db.query(
        query,
        [
            name,
            email,
            req.user.id
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                success: true,
                message: 'Profile Updated'
            });
        }
    );
};

module.exports = {
    login,
    updateProfile
};