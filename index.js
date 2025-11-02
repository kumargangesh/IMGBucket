const express = require('express');
const cors = require('cors');
const { MONGODB_URL, PORT } = require('./config/ServerConfig');
const { connectDB } = require('./DB/Connect');

const app = express()
app.use(cors());
app.use(express.json());

app.use('/api', require('./routes/Authentication'));
app.use('/api', require('./routes/UploadImageRoute'));
app.use('/api', require('./routes/GetImageRoute'));

async function serverStart() {
    try {
        await connectDB(MONGODB_URL);
        console.log("Connected to Database");
        app.listen(PORT, () => {
            console.log("server is running");
        })
    } catch (error) {
        console.log(error);
    }
}

serverStart();