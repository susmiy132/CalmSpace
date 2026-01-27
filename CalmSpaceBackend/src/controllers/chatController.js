// import Chat from "../models/chatModel.js";
// import Message from "../models/messageModel.js";

// // CREATE OR GET CHAT
// export const createOrGetChat = async (req, res) => {
//   try {
//     const { userId, otherUserId } = req.body;

//     let chat = await Chat.findOne({
//       participants: { $all: [userId, otherUserId] },
//     });

//     if (!chat) {
//       chat = await Chat.create({
//         participants: [userId, otherUserId],
//       });
//     }

//     res.json(chat);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// // SEND MESSAGE
// export const sendMessage = async (req, res) => {
//   try {
//     const { chatId, senderId, text } = req.body;

//     if (!chatId || !senderId || !text) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const message = await Message.create({
//       chatId,
//       senderId,
//       text,
//     });

//     res.status(201).json(message);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// // GET MESSAGES OF A CHAT
// export const getMessages = async (req, res) => {
//   try {
//     const { chatId } = req.params;

//     const messages = await Message.find({ chatId }).sort({
//       createdAt: 1,
//     });

//     res.json(messages);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };
