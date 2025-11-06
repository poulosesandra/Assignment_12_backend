const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  name: String,
  title: String,
  profile: String,
  contact: {
    phone: String,
    email: String,
    address: String
  },
  education: [
    {
      institution: String,
      years: String,
      course: String
    }
  ],
  languages: [String],
  computerSkills: [String],
  workExperience: [
    {
      company: String,
      years: String,
      description: String
    }
  ]
});

module.exports = mongoose.model("Resume", resumeSchema);
