const db = require('../config/db');
const bcrypt = require('bcryptjs');

// GET USERS
const getUsers = (req, res) => {

    const query = 'SELECT id, name, email, role FROM users';

    db.query(query, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err
            });
        }

        res.json(results);
    });
};

// CREATE USER
const createUser = async (req, res) => {

    const { name, email, password, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `
        INSERT INTO users (name,email,password,role)
        VALUES (?,?,?,?)
    `;

    db.query(
        query,
        [name, email, hashedPassword, role],
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err
                });
            }

            res.json({
                success: true,
                message: 'User Created'
            });
        }
    );
};

// UPDATE USER
const updateUser = (req, res) => {

    const { id } = req.params;
    const { name, email, role } = req.body;

    const query = `
        UPDATE users
        SET name=?, email=?, role=?
        WHERE id=?
    `;

    db.query(query, [name, email, role, id], (err) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err
            });
        }

        res.json({
            success: true,
            message: 'User Updated'
        });
    });
};
const deleteUser = (req, res) => {

    const { id } = req.params;

    const query = `DELETE FROM users WHERE id=?`;

    db.query(query, [id], (err) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err
            });
        }

        res.json({
            success: true,
            message: 'User Deleted'
        });
    });
};

module.exports = {
    getUsers,
    createUser,
    updateUser,
    deleteUser
};
