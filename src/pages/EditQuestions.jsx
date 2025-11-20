import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { QuestionContext } from "../context/QuestionContext";
import AddQuestions from "./AddQuestions";

const EditQuestions = () => {
  const { id } = useParams();
  const { state, dispatch } = useContext(QuestionContext);

  const [editing, setEditing] = useState(null);
  const [showAdd, setShowAdd] = useState(false);

  const topic = state.topics.find((t) => String(t.id) === String(id));
  if (!topic) {
    return <h2>Topic not found</h2>;
  }
  const questions = state.questions[topic.name] || [];

  const handleDelete = (id) => {
    if (!confirm("Delete this question?")) return;
    dispatch({
      type: "DELETE_QUESTION",
      payload: { topicName: topic.name, questionId: id },
    });
  };
  const handleEditSave = (updated) => {
    dispatch({
      type: "EDIT_QUESTION",
      payload: { topicName: topic.name, question: updated },
    });
    setEditing(null);
  };
  return (
    <section className="container mx-auto p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Edit Questions - {topic.name}</h2>

          <div className="flex gap-2">
            <button
              className="bg-green-600 text-white px-3 py-2 rounded"
              onClick={() => setShowAdd((s) => !s)}
            >
              {showAdd ? "Close" : "Add Question"}
            </button>
          </div>
        </div>

        {showAdd && (
          <AddQuestions
            topicName={topic.name}
            onClose={() => setShowAdd(false)}
          />
        )}

        {questions.length === 0 && <p>No questions yet.</p>}

        <ul className="space-y-3">
          {questions.map((q) => (
            <li key={q.id} className="border p-4 rounded flex flex-col">
              {editing === q.id ? (
                <Editor
                  q={q}
                  onSave={handleEditSave}
                  onCancel={() => setEditing(null)}
                />
              ) : (
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium">{q.question}</h4>
                      <div className="mt-2">
                        {q.options.map((o, i) => (
                          <div
                            key={i}
                            className={`text-sm ${
                              0 === q.answer ? "font-semibold" : ""
                            }`}
                          >
                            {String.fromCharCode(65 + i)}. {o.text}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        className="px-3 py-1 bg-yellow-400 rounded"
                        onClick={() => setEditing(q.id)}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(q.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

function Editor({ q, onSave, onCancel }) {
  const [question, setCQuestion] = useState(q.question);
  const [options, setOptions] = useState(q.options);
  const [answer, setAnswer] = useState(q.answer);

  const save = () => {
    if (!question.trim()) return alert("Question cannot be empty");
    if (options.some((o) => !o.text.trim())) return alert("All options required");
    // onSave({ ...q, question: question.trim(), options, answer });
    const formattedOptions = options.map((opt, index) => ({
  ...opt,
  isCorrect: index === Number(answer)
}));

onSave({
  ...q,
  question: question.trim(),
  options: formattedOptions
});

  };

  return (
    <div className="space-y-2">
      <input
        className="w-full border px-3 py-2 rounded"
        onChange={(e) => setCQuestion(e.target.value)}
        value={question}
        type="text"
      />
      <div className="grid grid-cols-1 gap-2">
        {options.map((opt, i) => (
          <input
            className="border px-3 py-2 rounded"
            onChange={(e) =>
              setOptions((s) =>
                s.map((v, idx) => (idx === i ? {...v, text:e.target.value }: v))
              )
            }
            value={opt.text}
            key={i}
          />
        ))}
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm">Answer:</label>
        <select
          className="border px-2 py-1 rounded"
          onChange={(e) => setAnswer(Number(e.target.value))}
          value={answer}
        >
          {options.map((opt, i) => (
            <option key={i} value={opt.text}>
              {opt.text}
            </option>
          ))}
        </select>
      </div>
      <div className="flex gap-2">
        <button
          onClick={save}
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          Save
        </button>
        <button onClick={onCancel} className="bg-gray-300 px-3 py-1 rounded">
          Cancel
        </button>
      </div>
    </div>
  );
}

export default EditQuestions;
