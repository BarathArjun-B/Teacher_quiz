import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { firebaseAdmin } from "../services/firebaseAdmin.js";

function tokenFor(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    profilePicture: user.profilePicture
  };
}

export async function googleAuth(req, res) {
  const { idToken } = req.body;
  if (!idToken) return res.status(400).json({ message: "Firebase ID token is required" });

  let decoded;
  try {
    decoded = await firebaseAdmin().auth().verifyIdToken(idToken);
  } catch {
    return res.status(401).json({ message: "Google authentication failed. Please sign in again." });
  }

  const email = decoded.email?.toLowerCase();
  if (!email) return res.status(401).json({ message: "Google account email is required" });

  const profile = {
    firebaseUid: decoded.uid,
    name: decoded.name || email.split("@")[0],
    email,
    profilePicture: decoded.picture,
    role: "teacher"
  };

  let user = await User.findOne({ $or: [{ firebaseUid: decoded.uid }, { email }] });
  if (user) {
    user.firebaseUid = user.firebaseUid || profile.firebaseUid;
    user.name = profile.name;
    user.profilePicture = profile.profilePicture;
    user.role = user.role || "teacher";
    await user.save();
  } else {
    user = await User.create(profile);
  }

  res.json({ user: publicUser(user), token: tokenFor(user) });
}

export async function me(req, res) {
  res.json({ user: publicUser(req.user) });
}
