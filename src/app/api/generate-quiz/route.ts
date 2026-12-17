import { NextResponse } from "next/server";

const FALLBACK_AI_BANK = [
  {
    q: "Which scheduling algorithm can cause starvation for long processes?",
    options: ["Round Robin", "Shortest Job First (SJF)", "FCFS", "Multilevel Feedback Queue"],
    answer: 1,
  },
  {
    q: "In TCP, what mechanism prevents a fast sender from overwhelming a slow receiver?",
    options: ["Congestion Control", "Flow Control (Sliding Window)", "Three-Way Handshake", "Checksum"],
    answer: 1,
  },
  {
    q: "Which normal form eliminates transitive functional dependencies?",
    options: ["1NF", "2NF", "3NF", "BCNF"],
    answer: 2,
  },
  {
    q: "What is the average-case lookup time complexity of a Hash Table?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 0,
  },
  {
    q: "Which Git command creates a new branch and switches to it immediately?",
    options: ["git branch -n", "git checkout -b", "git merge --new", "git switch --create-only"],
    answer: 1,
  },
];

export async function POST(req: Request) {
  try {
    const { topic = "CSE, DSA, OS, DBMS" } = await req.json().catch(() => ({}));
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Generate 5 tough multiple-choice questions for engineering students on "${topic}". Return ONLY a valid JSON array of objects with keys: "q" (string), "options" (array of 4 strings), "answer" (number 0-3). No markdown.`,
                  },
                ],
              },
            ],
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        const cleaned = text.replace(/```json|```/g, "").trim();
        const parsed = JSON.parse(cleaned);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return NextResponse.json({ questions: parsed, source: "gemini" });
        }
      }
    }

    const shuffled = [...FALLBACK_AI_BANK].sort(() => Math.random() - 0.5);
    return NextResponse.json({ questions: shuffled, source: "curated-ai-bank" });
  } catch {
    return NextResponse.json({ questions: FALLBACK_AI_BANK, source: "fallback" });
  }
}
