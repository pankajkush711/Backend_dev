const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"));

app.use("/api/v1/auth", require("./routes/auth"));
app.use("/api/v1/tasks", require("./routes/task"));
app.use("/api/v1/admin", require("./routes/admin"));


const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("./swagger");
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

app.listen(process.env.PORT, () =>
  console.log("Server running on port", process.env.PORT)
);
