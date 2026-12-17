import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import User from "./models/User.js";
import session from "express-session";


const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

app.use(
    session({
        secret: "my-secret-key",
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 1000 * 60 * 60 * 24
        }
    })
);

mongoose.connect("mongodb://127.0.0.1:27017/expense")
    .then(() => {
        console.log("========== MONGODB CONNECTED ==========");
    })
    .catch((err) => {
        console.log("========== MONGODB ERROR ==========");
        console.log(err);
    });


// LOGIN
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Create session AFTER password is verified
        req.session.userId = user._id;

        res.json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
});

app.post("/api/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                message: "Logout failed"
            });
        }

        res.clearCookie("connect.sid");

        res.json({
            message: "Logout successful"
        });
    });
});

// SIGNUP
app.post("/api/signup", async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            confirmPassword
        } = req.body;

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name: name,
            email: email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "Signup successful"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
});


// ADD EXPENSE
app.post("/api/expenses", async (req, res) => {
    try {

        // Check if logged in
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        const { title, amount, category, date, description } = req.body;

        const expense = new Expense({
            user: req.session.userId,
            title: title,
            amount: amount,
            category: category,
            date: date,
            description: description
        });
        await expense.save();
        res.status(201).json({
            message: "Expense added successfully",
            expense: expense
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
});

app.get("/api/expenses", async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        const expense = await Expense.find({
            user: req.session.userId
        }).populate("user", "name");

        res.json(expense);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to load your Expense"
        });
    }
});

app.delete("/api/expenses/:id", async (req, res) => {
    try {
        // 1. Check login
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        // 2. Find expense
        const expense = await Expense.findById(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        // 3. Check expense ownership
        if (expense.user.toString() !== req.session.userId.toString()) {
            return res.status(403).json({
                message: "You cannot delete this expense"
            });
        }

        // 4. Delete expense
        await Expense.findByIdAndDelete(req.params.id);

        // 5. Success
        res.json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to delete expense"
        });
    }
});

app.put("/api/expenses/:id", async (req, res) => {
    try {
        // 1. Check login
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        // 2. Find expense
        const expense = await Expense.findById(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        // 3. Check ownership
        if (expense.user.toString() !== req.session.userId.toString()) {
            return res.status(403).json({
                message: "You cannot edit this expense"
            });
        }

        // 4. Get updated data
        const {title,amount,category,date,description} = req.body;

        // 5. Update expense
        expense.title = title;
        expense.amount = amount;
        expense.category = category;
        expense.date = date;
        expense.description = description;

        // 6. Save
        await expense.save();

        // 7. Response
        res.json({
            message: "Expense updated successfully",
            expense: expense
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to update expense"
        });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});