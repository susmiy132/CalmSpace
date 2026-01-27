import express from "express";
import {
  createOrGetChat,
  sendMessage,
  getMessages,
} from "../controllers/chatController.js";

const router = express.Router();

router.post("/chat", createOrGetChat);      // create/get chat
router.post("/message", sendMessage);       // send message
router.get("/message/:chatId", getMessages); // get messages

export default router;
