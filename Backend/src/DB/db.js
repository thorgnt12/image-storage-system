const mongoose = require('mongoose')


async function ConnectDB() {
    await mongoose.connect('mongodb+srv://no:zLBQoKJ7VA2hkxjp@cluster0.foldwbg.mongodb.net/project1')
    console.log('connected to database');
}

module.exports = ConnectDB

