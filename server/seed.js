
const mongoose = require("mongoose");
require("dotenv").config();

const Resource = require("./models/Resource");

const resources = [
  {
    title: "Women Helpline",
    category: "Helplines",
    description: "Emergency support and assistance for women facing violence or harassment.",
    contactNumber: "181",
    websiteLink: "https://wcd.gov.in/"
  },
  {
    title: "Police Emergency",
    category: "Helplines",
    description: "Contact police for immediate emergency assistance.",
    contactNumber: "112",
    websiteLink: "https://112.gov.in/"
  },
  {
    title: "National Commission for Women",
    category: "Support Organizations",
    description: "An organization that supports women's rights and helps address complaints.",
    websiteLink: "https://www.ncw.gov.in/"
  },
  {
    title: "One Stop Centre Scheme",
    category: "Government Schemes",
    description: "Provides support services to women affected by violence.",
    websiteLink: "https://wcd.gov.in/"
  },
  {
    title: "Beti Bachao Beti Padhao",
    category: "Government Schemes",
    description: "Government initiative supporting girls' education and welfare.",
    websiteLink: "https://wcd.gov.in/"
  },
  {
    title: "Right to Equality",
    category: "Women's Rights",
    description: "Women have the right to equality and equal protection under the law.",
    websiteLink: "https://www.india.gov.in/"
  },
  {
    title: "Right Against Harassment",
    category: "Women's Rights",
    description: "Women have legal protections against harassment and abuse.",
    websiteLink: "https://www.ncw.gov.in/"
  },
  {
    title: "Sakhi Support Services",
    category: "Support Organizations",
    description: "Support services for women who need assistance and protection.",
    websiteLink: "https://wcd.gov.in/"
  },
  {
    title: "Cyber Crime Helpline",
    category: "Helplines",
    description: "Report cybercrime and online harassment.",
    contactNumber: "1930",
    websiteLink: "https://cybercrime.gov.in/"
  },
  {
    title: "Free Legal Aid",
    category: "Support Organizations",
    description: "Eligible women can seek free legal assistance through legal services authorities.",
    websiteLink: "https://nalsa.gov.in/"
  }
];

async function seedResources() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected!");

    for (const resource of resources) {
      const existing = await Resource.findOne({
        title: resource.title
      });

      if (!existing) {
        await Resource.create(resource);
        console.log("Added:", resource.title);
      } else {
        console.log("Already exists:", resource.title);
      }
    }

    console.log("10 sample resources checked successfully!");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedResources();
