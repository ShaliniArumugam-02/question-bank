import React, { useContext, useState } from "react";
import { useParams, Link} from "react-router-dom";
import { QuestionContext } from "../context/QuestionContext";

const Questions = () => {
  const { state } = useContext(QuestionContext);

  const [current, setCurrent] = useState(0);
  const [selected, setSelectede] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const { id } = useParams();
  const topic = state.topics.find((t) => String(t.id) === String(id));
  if (!topic) {
    return <h2>Topic not found</h2>;
  }
  const questions = state.questions[topic.name] || [];

  const handleSubmit = () => {
    const q = questions[current];
    if (!q) return;
    if (q.options[selected].isCorrect) {
  setScore((s) => s + 1);
}


    if (current + 1 === questions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelectede(null);
    }
  };
  return (
    <section className="container mx-auto p-6">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">{topic.name} - Quiz</h2>

        {questions.length === 0 && <p>No questions yet for this topic.</p>}

        {questions.length > 0 && (
          <div>
            {!finished ? (
              <div>
                <p className="mb-2">
                  Question {current + 1} of {questions.length}
                </p>
                <h3 className="font-medium mb-4">
                  {" "}
                  {questions[current].question}
                </h3>

                <div className="flex flex-col gap-2">
                  {questions[current].options.map((opt, i) => (
                    <label
                      key={i}
                      className={`border p-3 rounded cursor-pointer ${
                        selected === i ? "bg-gray-100 border-blue-500" : ""
                      }`}
                    >
                      <input
                        name="opt"
                        type="radio"
                        checked={selected === i}
                        onChange={() => setSelectede(i)}
                        className="mr-2"
                      />
                      {opt.text}
                    </label>
                  ))}
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                    onClick={handleSubmit}
                  >
                    Submit
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-xl">Finished!</h3>
                <p className="mb-4">
                  Your score: {score} / {questions.length}
                </p>

                <Link 
                className=" bg-purple-700 text-white px-3 py-2 rounded"
                to="/">Back to Home</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Questions;
