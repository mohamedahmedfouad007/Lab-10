const mongoose = require("mongoose");
const app = require("./app");
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI);
app.listen(PORT, "0.0.0.0", () => console.log(`Listening on ${PORT}`));