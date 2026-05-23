import Contact from "../models/Contact.js";

export const createContact = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);

    const contact = new Contact({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      message: req.body.message,
    });

    await contact.save();

    return res.status(201).json({
      success: true,
      message: "Message Sent Successfully",
    });
  } catch (error) {
    console.log("ERROR:", error);

    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};