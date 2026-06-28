const { Schema, model } = require("mongoose");
const { createHmac, randomBytes } = require("crypto");
const { generateToken } = require("../services/auth");

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    role: {
      type: String,
      default: "user",
      enum: ["user", "admin"],
    },
    salt: {
      type: String,
      //   required: true,
    },
    password: {
      type: String,
      required: true,
    },
    profileImageURL: {
      type: String,
      default: "/images/defaultAvatar.png",
    },
  },
  { timestamps: true },
);

// A mongoose middleware that run before the saving data to the database. its an standard way to hash password before saving them in DB.
userSchema.pre("save", async function () {
  const user = this; // this here refers to the current user or document.
  if (!user.isModified("password")) return;

  const salt = randomBytes(16).toString();
  const hashedPassword = createHmac("sha256", salt)
    .update(user.password)
    .digest("hex");

  user.salt = salt;
  user.password = hashedPassword;
});

// this is a custom static function belong to the model. Its like adding our own method in the model
// userSchema.static(
//   "matchPasswordAndGenerateToken",
//   async function (email, password) {
//     const user = await this.findOne({ email });
//     if (!user) {
//       throw new Error("User not found!");
//     }

//     const salt = user.salt;
//     const hashedPassword = user.password;
//     const userProvidedHash = createHmac("sha256", salt)
//       .update(password)
//       .digest("hex");

//     if (hashedPassword !== userProvidedHash) {
//       throw new Error("Incorrect Password!");
//     }
//     const token = generateToken(user);
//     return token;
//   },
// );

userSchema.static("matchPassword", async function (email, password) {
  const user = await this.findOne({ email });
  if (!user) {
    throw new Error("User not found!");
  }

  const salt = user.salt;
  const originalPassword = user.password;

  const hashedPassword = createHmac("sha256", salt)
    .update(password)
    .digest("hex");

  if (originalPassword !== hashedPassword) {
    throw new Error("Incorrect User Name or Password!");
  }

  return user;
});

const User = model("user", userSchema);

module.exports = {
  User,
};
