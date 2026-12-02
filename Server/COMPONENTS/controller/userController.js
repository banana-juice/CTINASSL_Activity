const router = require('express').Router();
const User = require('../model/userModel');
const { hashPassword, verifyPassword, isHashed } = require('../utils/password');

// Never send the stored password back to the browser
const publicUser = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    staffId: user.staffId
});

//Get all users
router.get('/', async (request, response) => {
    try {
        const users = await User.find().select('-password');
        response.status(200).json(users);
    } catch (error) {
        response.status(500).json({
            message: error.message,
            error: error.message
        });
    }
});

// Create a new user
router.post('/create', async (request, response) => {
    try {
        const { email, name, password, staffId } = request.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return response.status(409).json({
                message: "User with this email already exists",
                success: false
            });
        }

        const newUser = new User({
            email: email,
            name: name,
            staffId: staffId || undefined,
            password: password ? hashPassword(password) : password
        });

        await newUser.save();
        response.status(201).json({
            message: "User created successfully",
            success: true,
            user: publicUser(newUser)
        });
    } catch (error) {
        response.status(500).json({
            message: "Unable to create user",
            error: error.message
        });
    }
});

// Staff Portal login: Staff ID + password
router.post('/login', async (request, response) => {
    try {
        const { staffId, password } = request.body;
        if (!staffId || !password) {
            return response.status(400).json({
                message: "Staff ID and password are required",
                success: false
            });
        }

        const user = await User.findOne({ staffId: String(staffId).trim() });
        // Same message for an unknown ID and a wrong password, so IDs can't be guessed
        if (!user || !verifyPassword(password, user.password)) {
            return response.status(401).json({
                message: "Invalid Staff ID or password",
                success: false
            });
        }

        // Upgrade an old plain-text password to a hash on the first good login
        if (!isHashed(user.password)) {
            user.password = hashPassword(password);
            await user.save();
        }

        response.status(200).json({
            message: "Login successful",
            success: true,
            user: publicUser(user)
        });
    } catch (error) {
        response.status(500).json({
            message: "Unable to log in",
            error: error.message
        });
    }
});

// Forgot password. No mail server is set up yet, so this only validates the email
// and answers the same way whether or not the account exists.
router.post('/forgot-password', async (request, response) => {
    try {
        const { email } = request.body;
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
            return response.status(400).json({
                message: "Enter a valid email address",
                success: false
            });
        }

        const user = await User.findOne({ email: String(email).trim() });
        if (user) {
            // TODO: create a reset token and email the link once a mail service is configured
            console.log(`Password reset requested for ${user.email}`);
        }

        response.status(200).json({
            message: "If an account exists for that email, a reset link has been sent.",
            success: true
        });
    } catch (error) {
        response.status(500).json({
            message: "Unable to send reset link",
            error: error.message
        });
    }
});

router.put('/update/:id', async (request, response) => {
    try{
        const user = await User.findById(request.params.id);
        if (!user) {
            return response.status(404).json({
                message: "User not found",
                success: false
            });
        }
        const {email, name, password, staffId} = request.body;
        user.email = email;
        user.name = name;
        if (staffId !== undefined) user.staffId = staffId || undefined;
        user.password = password ? hashPassword(password) : password;
        await user.save();
        response.status(200).json({
            message: "User updated successfully",
            success: true,
            user: publicUser(user)
        });

    } catch (error) {
        response.status(500).json({
            message: "Unable to update user",
            error: error.message
        });
    }
});

router.delete('/:id', async (request, response) => {
    try {
        await User.findByIdAndDelete(request.params.id);
        response.status(200).json({
            message: "User deleted successfully",
            success: true
        });
    } catch (error) {
        response.status(500).json({
            message: "Unable to delete user",
            error: error.message
        });
    }
});

module.exports = router;