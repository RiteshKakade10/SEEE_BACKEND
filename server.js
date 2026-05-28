import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");

  app.listen(5555, () => {
    console.log("Server running on 5555");
  });

})
.catch((err) => {
  console.log("MongoDB Error:", err);
});

const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

const Contact = mongoose.model("Contact", contactSchema);

app.post("/contact", async (req, res) => {

  try {

    const newContact = new Contact(req.body);

    await newContact.save();

    res.status(201).json({
      message: "Contact Saved Successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

});

app.get("/", (req, res) => {
  res.send("Backend Running");
});