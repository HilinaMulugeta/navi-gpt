import {
  createConversationService,
  getRecentConversationRows,
} from "../service/chat.service.js";

// async function main() {
//   try {
//     const response = await geminiClient.models.generateContent({
//       model: GEMINI_MODEL,
//       contents: "Predict the future after 5 years",
//     });
//     console.log(response.text);
//   } catch (error) {
//     console.error("Gemini API Error:", error.message);
//   }
// }

// main();

export async function createConversationController(req, res) {
  try {
    const { question } = req.body;

    const result = await createConversationService(question);
    res.status(201).json({
      success: true,
      message: "Conversation created successfully",
      data: result,
    });
  } catch (err) {
    throw err;
  }
}

export async function getConversationsController(req, res) {
  try {
    const result = await getRecentConversationRows(100);
    res.status(200).json({
      success: true,
      message: "Conversations fetched successfully.",
      data: result,
    });
  } catch (err) {
    throw err;
  }
}
