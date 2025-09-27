const mongoose = require("mongoose");
// require chat from Models
const Chat = require("./models/chat");

async function main() {
  await mongoose.connect("mongodb://localhost:27017/chatapp");
}

main()
  .then(() => {
    console.log("connected to DATABASE");
  })
  .catch((err) => {
    console.log("some error", err);
  });

const messages = [
  {
    from: "neha",
    to: "priya",
    msg: "send me your notes",
    created_at: new Date(),
  },
  {
    from: "amit",
    to: "rahul",
    msg: "kal milte h canteen me",
    created_at: new Date(),
  },
  {
    from: "sara",
    to: "aditya",
    msg: "assignment complete hua kya?",
    created_at: new Date(),
  },
  {
    from: "priya",
    to: "neha",
    msg: "haan notes bhejti hu",
    created_at: new Date(),
  },
  {
    from: "rahul",
    to: "amit",
    msg: "canteen wali maggi treat teri ",
    created_at: new Date(),
  },
  {
    from: "aditya",
    to: "sara",
    msg: "abhi half hi kiya h",
    created_at: new Date(),
  },
];

Chat.insertMany(messages);
