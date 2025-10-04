import "dotenv/config";
const { OPENAI_API_KEY } = process.env;
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
});

const completion = await openai.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [
    {
      role: "system",
      content:
        "You are a helpful assistant that can answer questions and help with tasks.",
    },
    {
      role: "user",
      content: "ChatGPT와 대화할 때 주의할 점을 100자 미만으로 알려줘",
    },
  ],
});

console.log(completion.choices[0].message);
