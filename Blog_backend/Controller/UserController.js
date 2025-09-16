const MySql_pool=require("../Database/db.js")

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.createuser = async (req, res) => {
    const { username, email, password } = req.body;


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ errorcode: 400, errorMessage: 'Invalid email format' });
    }


    if (!username) {
        return res.status(400).json({ errorcode: 400, errorMessage: 'All fields are required' });
    }


    MySql_pool.getConnection((err, con) => {
        const checkQuery = 'SELECT email FROM login WHERE email = ? ';
        if (err) {
            return res.status(500).json({ errorcode: 500, errorMessage: 'Database connection error' });
        }


        con.query(checkQuery, [email], async (err, results) => {
            if (err) {
                con.release();
                console.log(err);
                return res.status(400).json({ errorcode: 400, errorMessage: 'Query error' });
            }

            if (results.length > 0) {
                con.release();
                return res.status(400).json({ errorcode: 400, errorMessage: 'Email already registered' });
            }


            try {
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(password, salt);

                let sqlQuery = 'INSERT INTO login (username, email, password) VALUES (?, ?, ?, ?)';

                con.query(sqlQuery, [username, email, hashedPassword], (err, results) => {
                    con.release();

                    if (err) {
                        console.log(err);
                        return res.status(400).json({ errorcode: 400, errorMessage: 'Query error' });
                    } else {
                        return res.status(200).json({ errorMessage: 'User registered successfully', results });
                    }
                });
            } catch (error) {
                con.release();
                console.error(error);
                return res.status(500).json({ errorcode: 500, errorMessage: 'Server error' });
            }
        });
    });
};


exports.loginUser = (req, res) => {

    const { email, password } = req.body;
    console.log(req.body);




    let sqlQuery = "SELECT * FROM login WHERE email = ?";

    MySql_pool.getConnection((err, con) => {
        if (err) {
            return res.status(400).json({ errorcode: 400, errorMessage: "Database connection error" });
        }

        con.query(sqlQuery, [email], async (err, results) => {
            con.release();

            if (err) {
                console.log(err);
                return res.status(400).json({ errorcode: 400, errorMessage: "Query error" });
            }

            if (results.length === 0) {
                return res.status(401).json({ errorcode: 401, errorMessage: "Invalid email " });
            }

            const user = results[0];




            const passwordMatch = await bcrypt.compare(password, user.password);
            if (!passwordMatch) {
                return res.status(401).json({ errorcode: 401, errorMessage: "Invalid  password" });
            }


            const token = jwt.sign({ userId: user.id }, 'sdfghj3456vbn', { expiresIn: "1h" });

            res.status(200).json({
                errorMessage: "Login successful",
                token,
                user: {
                    user_id: user.user_id,
                    email: user.email,
                    username:user.username
                },


            });
            console.log(user);
        });
    });
};