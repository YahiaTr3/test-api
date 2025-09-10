
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const port = 5000;

// Middleware لفهم JSON
app.use(express.json());

// اتصال مع MongoDB
mongoose
  .connect("mongodb+srv://user1:yahiamo99@cluster0.kpyq2lj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Schema و Model للمستخدمين
const userSchema = new mongoose.Schema({
  username: String,
  password: String,
});

const User = mongoose.model("User", userSchema);

// API: تسجيل مستخدم جديد
app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      status: "error",
      message: "الرجاء إدخال اسم المستخدم وكلمة المرور",
    });
  }

  // تحقق إذا المستخدم موجود
  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return res.status(409).json({
      status: "error",
      message: "اسم المستخدم موجود مسبقًا",
    });
  }

  const newUser = new User({ username, password });
  await newUser.save();

  return res.status(201).json({
    status: "success",
    message: "تم إنشاء الحساب بنجاح",
  });
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      status: "error",
      message: "الرجاء إدخال اسم المستخدم وكلمة المرور",
    });
  }

  // البحث عن المستخدم
  const user = await User.findOne({ username, password });

  if (user) {
    return res.status(200).json({
      status: "success",
      message: "تسجيل الدخول ناجح",
      token: "fake-jwt-token-123",
    });
  } else {
    return res.status(401).json({
      status: "error",
      message: "اسم المستخدم أو كلمة المرور غير صحيحة",
    });
  }
});


app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
