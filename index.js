const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const mongoose = require("mongoose");
// require chat from Models
const Chat = require("./models/chat");
const methodOverride = require("method-override");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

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

// function chat1() {
//    let chat = new Chat({
//     from : "neha",
//     to : "priya",
//     msg:"send me your notes",
//     created_at: new Date(),
// })
//   chat.save();
// }
// chat1();

app.get("/", (req, res) => {
  // console.log("Root node is working");
  // res.send("Root node is working");
  res.redirect("/chats");
});

// ROUTING STARTS WITH RESTFUL API'S

// ALL CHATS
app.get("/chats", async (req, res) => {
  let chats = await Chat.find({});
  // console.log(chats);
  res.render("index.ejs", { chats });
});

//NEW ROUTE, new chat form
app.get("/chats/new", async (req, res) => {
  res.render("new.ejs");
});

//CREATE ROUTE reciveing info from (form) data
app.post("/chats", async (req, res) => {
  let { from, to, msg } = req.body; //url encoded extended true
  console.log(from, to, msg);
  let newChat = new Chat({
    from: from,
    msg: msg,
    to: to,
    created_at: new Date(),
  });
  await newChat.save();
  res.redirect("/chats");
});

// EDIT ROUTE, form render
app.get("/chats/:id/edit", async (req, res) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  console.log(chat);
  res.render("edit.ejs", { chat });
});

// UPDATE ROUTE Get info from Edit form
app.put("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let { msg } = req.body;
  let newMsg = msg;
  console.log(msg);
  let updatedChat = await Chat.findByIdAndUpdate(
    id,
    { msg: newMsg },
    { new: true }
  );
  console.log(updatedChat);
  res.redirect("/chats");
});

// DESTROY ROUTE
app.delete("/chats/:id/", async (req, res) => {
  let { id } = req.params;
  console.log(id);
  let deletedChat = await Chat.findByIdAndDelete(id);
  console.log(deletedChat);

  res.redirect("/chats");
});

app.listen(port, () => {
  console.log("App is listening on port ", port);
});
