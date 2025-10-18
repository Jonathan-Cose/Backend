const express = require('express');
const cors = require('cors');
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes.js");
const addResourcesRoutes = require("./routes/addResourcesRoutes.js");
const getResourcesRoutes = require("./routes/getResourcesRoute.js");
const updateResourceRoutes = require("./routes/updateResourcesRoutes.js");
const deleteResourceRoutes = require("./routes/deleteResourceRoutes.js")
const connectMongoDB = require("./DB/connectMongoDB.js");
const imagekitAuth = require("./routes/imageKitRoutes.js");

const app = express();
dotenv.config();

const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to the backend API!');
});

app.use('/api/auth/imagekit', imagekitAuth);

app.use("/api/auth",authRoutes);
app.use("/api/addresources",addResourcesRoutes);
app.use("/api/getresources",getResourcesRoutes);
app.use("/api/updateresources",updateResourceRoutes);
app.use("/api/deleteresources", deleteResourceRoutes);

app.listen(PORT, () => {
  connectMongoDB();
  console.log(`Server running on http://localhost:${PORT}`);
}); 