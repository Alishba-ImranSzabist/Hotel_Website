const userSchema = require("../models/userSchema");
const bcrypt = require("bcrypt");

const userController = {
  registerUser: async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.json({
        message: "Required fields are misssing",
        status: false,
      });
    } else {
      const existingUser = await userSchema.findOne({ email });

      if (existingUser) {
        res.json({
          message: "Account already exist with this email!",
          status: false,
        });
      } else {
        const hashPass = await bcrypt.hash(password, 10);

        let user = await userSchema({ email, name, password: hashPass });
        user.save();
        res.json({
          message: "Signup successful",
          status: true,
          user,
        });
      }
    }
  },
  loginUser: async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      res.json({
        message: "Please fill out all the field to login",
        status: false,
      });
    } else {
      const existingUser = await userSchema.findOne({ email });
      if (existingUser) {
        const comparePassword = await bcrypt.compare(
          password,
          existingUser.password
        );
        if (comparePassword) {
          res.json({
            message: "user loggedin successful",
            status: true,
            user: existingUser,
          });
        } else {
          res.json({
            message: "incorrect creditionals",
            status: false,
          });
        }
      } else {
        res.json({
          message: "user doesnot exist",
          status: false,
        });
      }
    }
  },

  logoutUser: async (req, res) => {
    try {
      // There's nothing to clear on the server if no session/token is set.
      return res.json({
        message: "User logged out successfully",
        status: true,
      });
    } catch (error) {
      return res.json({
        message: "Logout failed",
        status: false,
      });
    }
  },

  updateUser: async (req, res) => {
    const { id } = req.params;
    const { name, email, password } = req.body;

    try {
      const updatedData = {};

      if (name) updatedData.name = name;
      if (email) updatedData.email = email;
      if (password) {
        const hashedPassword = await bcrypt.hash(password, 10);
        updatedData.password = hashedPassword;
      }

      const updatedUser = await userSchema.findByIdAndUpdate(id, updatedData, {
        new: true,
      });

      if (!updatedUser) {
        return res.json({
          message: "User not found",
          status: false,
        });
      }

      return res.json({
        message: "User updated successfully",
        status: true,
        user: updatedUser,
      });
    } catch (error) {
      return res.json({
        message: "Error updating user",
        status: false,
      });
    }
  },

  deleteUser: async (req, res) => {
    const { id } = req.params;

    try {
      const deletedUser = await userSchema.findByIdAndDelete(id);

      if (!deletedUser) {
        return res.json({
          message: "User not found",
          status: false,
        });
      }

      return res.json({
        message: "User deleted successfully",
        status: true,
      });
    } catch (error) {
      return res.json({
        message: "Error deleting user",
        status: false,
      });
    }
  },

  getAllUsers: async (req, res) => {
    try {
      const users = await userSchema.find();
      console.log(users);
      res.json({
        message: "All users fetched successfully",
        status: true,
        users,
      });
    } catch (error) {
      res.json({
        message: "Error fetching users",
        status: false,
      });
    }
  },

  getUserById: async (req, res) => {
    const { id } = req.params;

    try {
      const user = await userSchema.findById(id).select("-password");

      if (!user) {
        return res.json({
          message: "User not found",
          status: false,
        });
      }

      return res.json({
        message: "User fetched successfully",
        status: true,
        user,
      });
    } catch (error) {
      console.error("Error fetching user:", error);
      return res.json({
        message: "Error fetching user",
        status: false,
      });
    }
  },
};

module.exports = userController;
