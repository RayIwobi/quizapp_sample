// Load all JSON files inside /src/data using require.context (CRA compatible)

const context = require.context("../data", false, /\.json$/);

export function loadSubjects() {
  return context.keys().map((key) =>
    key.replace("./", "").replace(".json", "")
  );
}

export async function loadQuestions(subject, limit = 50) {
  const fileName = `./${subject}.json`;

  if (!context.keys().includes(fileName)) {
    throw new Error("Subject not found: " + subject);
  }

  const data = context(fileName);

  const questions = data.questions || [];

  const shuffled = [...questions].sort(() => Math.random() - 0.5);

  const selected = shuffled.slice(0, limit).map((q, i) => ({
    ...q,
    id: q.id || `Q${i + 1}`,
    options: q.options || { A: "", B: "", C: "", D: "" },
  }));

  return selected;
}
