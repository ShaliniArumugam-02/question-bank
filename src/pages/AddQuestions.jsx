import React, { useState, useContext } from "react";
import { QuestionContext } from "../context/QuestionContext";

const AddQuestions = ({ topicName, onClose }) => {
  const { dispatch } = useContext(QuestionContext);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("");

  const handleOptionChange = (index, value) => {
    const next = [...options];
    next[index] = value;
    setOptions(next);
  };

  const handleAdd = () => {
    if (!question.trim()) return alert("Enter question");
    if (options.some((opt) => !opt.trim())) return alert("Enter all options");
    if (answer === "") return alert("Select correct answer");

    const formattedOptions = options.map((opt, index) => ({
    text: opt,
    isCorrect: index === Number(answer)
    }));


    const qobj = { id: Date.now(), question: question.trim(), options: formattedOptions };
    dispatch({ type: "ADD_QUESTION", payload: { topicName, question: qobj } });
    setQuestion("");
    setOptions(["", "", "", ""]);
    setAnswer("");
    if (onClose) onClose();
  };
  return (
    <section className="mb-4 border p-4 rounded ">
      <input
        className="w-full border px-3 py-2 rounded mb-2"
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Question"
        value={question}
        type="text"
      />

      {options.map((opt, i) => (
        <input
          key={i}
          className="w-full border px-3 py-2 rounded mb-2"
          placeholder={`Option ${i + 1}`}
          value={opt}
          onChange={(e) => handleOptionChange(i, e.target.value)}
        />
      ))}

      <div className="mt-2 flex items-center gap-2">
        <label> Answer</label>
        <select
          className="border px-2 py-1 rounded"
          onChange={(e) => setAnswer(Number (e.target.value))}
          value={answer}
        >
          <option value="">Select</option>
          {options.map((o, i) => (
            <option key={i} value={i}>
              {o || `Option ${i + 1}`}
            </option>
          ))}
        </select>
        <div className="mt-3 flex gap-2">
          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Add Question
          </button>
          <button onClick={onClose} className="bg-gray-200 px-3 py-1 rounded">
            Cancel
          </button>
        </div>
      </div>
    </section>
  );
};

export default AddQuestions;
