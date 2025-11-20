import React, { createContext, useReducer, useEffect, Children } from "react";

export const QuestionContext = createContext();

const LOCAL_KEY = "qb_state_v1";

const initialSTate = {
  topics: [
    { id: 1, name: "JavaScript", questionCount: 5 },
    { id: 2, name: "CSS", questionCount: 1 },
    { id: 3, name: "React", questionCount: 5 },
  ],
  questions: {
    JavaScript: [
      {
        id: 1,
        question: "What is a closure in JavaScript?",
        options: [
          { text: "A function inside a function", isCorrect: true },
          { text: "A style in CSS", isCorrect: false },
          { text: "A loop", isCorrect: false },
          { text: "A data structure", isCorrect: false },
        ],
      },
      {
        id: 2,
        question: "What is hoisting?",
        options: [
          { text: "Moving declarations to top", isCorrect: true },
          { text: "CSS property", isCorrect: false },
          { text: "React feature", isCorrect: false },
          { text: "None", isCorrect: false },
        ],
      },

      {
        id: 3,
        question: "Which of the following is a JavaScript data type?",
        options: [
          { text: "Boolean", isCorrect: true },
          { text: "Integer", isCorrect: false },
          { text: "Double", isCorrect: false },
          { text: "Character", isCorrect: false },
        ],
      },
      {
        id: 4,
        question: "Which method is used to convert JSON data to an object?",
        options: [
          { text: "JSON.parse()", isCorrect: true },
          { text: "JSON.stringify()", isCorrect: false },
          { text: "JSON.object()", isCorrect: false },
          { text: "parse.JSON()", isCorrect: false },
        ],
      },
      {
        id: 5,
        question: "Which keyword declares a block-scoped variable?",
        options: [
          { text: "var", isCorrect: false },
          { text: "let", isCorrect: true },
          { text: "const", isCorrect: false },
          { text: "scope", isCorrect: false },
        ],
      },
    ],

    CSS: [
      {
        id: 1,
        question: "What is Flexbox used for?",
        options: [
          { text: "Layout", isCorrect: true },
          { text: "Data", isCorrect: false },
          { text: "Routing", isCorrect: false },
          { text: "State", isCorrect: false },
        ],
      },
    ],

    React: [
      {
        id: 1,
        question: "Which hook is used for state management?",
        options: [
          { text: "useState", isCorrect: true },
          { text: "useEffect", isCorrect: false },
          { text: "useMemo", isCorrect: false },
          { text: "useRef", isCorrect: false },
        ],
      },
      {
        id: 2,
        question: "React is a ___?",
        options: [
          { text: "Library", isCorrect: true },
          { text: "Framework", isCorrect: false },
          { text: "Language", isCorrect: false },
          { text: "Compiler", isCorrect: false },
        ],
      },
      {
        id: 3,
        question: "Which hook runs after every render?",
        options: [
          { text: "useEffect", isCorrect: true },
          { text: "useState", isCorrect: false },
          { text: "useRef", isCorrect: false },
          { text: "useCallback", isCorrect: false },
        ],
      },
      {
        id: 4,
        question: "JSX stands for?",
        options: [
          { text: "JavaScript XML", isCorrect: true },
          { text: "Java Syntax Extension", isCorrect: false },
          { text: "JSON XML", isCorrect: false },
          { text: "Java Serialized XML", isCorrect: false },
        ],
      },
      {
        id: 5,
        question: "Which is used for routing in React?",
        options: [
          { text: "React Router DOM", isCorrect: true },
          { text: "Express Router", isCorrect: false },
          { text: "Route.js", isCorrect: false },
          { text: "Path Router", isCorrect: false },
        ],
      },
    ],
  },
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TOPIC": {
      const newTopic = action.payload;
      return {
        ...state,
        topics: [...state.topics, newTopic],
        questions: { ...state.questions, [newTopic.name]: [] },
      };
    }
    case "EDIT_QUESTION": {
      const { topicName, question } = action.payload;

      return {
        ...state,
        questions: {
          ...state.questions,
          [topicName]: state.questions[topicName].map((q) =>
            q.id === question.id ? question : q
          ),
        },
      };
    }

    case "DELETE_TOPIC": {
      const id = action.payload;
      const topic = state.topics.find((t) => t.id === id);
      if (!topic) return state;

      const topics = state.topics.filter((t) => t.id !== id);
      const questions = { ...state.questions };
      delete questions[topic.name];
      return { ...state, topics, questions };
    }

    case "ADD_QUESTION": {
      const { topicName, question } = action.payload;
      const questionsForTopic = state.questions[topicName] || [];
      return {
        ...state,
        questions: {
          ...state.questions,
          [topicName]: [...questionsForTopic, question],
        },
        topics: state.topics.map((t) =>
          t.name === topicName
            ? { ...t, questionCount: t.questionCount + 1 }
            : t
        ),
      };
    }
    case "DELETE_QUESTION": {
      const { topicName, questionId } = action.payload;
      return {
        ...state,
        questions: {
          ...state.questions,
          [topicName]: state.questions[topicName].filter(
            (q) => q.id !== questionId
          ),
        },
        topics: state.topics.map((t) =>
          t.name === topicName
            ? { ...t, questionCount: Math.max(0, t.questionCount - 1) }
            : t
        ),
      };
    }
    case "IMPORT_STATE": {
      return action.payload;
    }
    default:
      return state;
  }
}

export const QuestionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialSTate, (init) => {
    try {
      const localData = localStorage.getItem(LOCAL_KEY);
      return localData ? JSON.parse(localData) : init;
    } catch (error) {
      return init;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
    } catch (error) {
      //
    }
  }, [state]);

  return (
    <QuestionContext.Provider value={{ state, dispatch }}>
      {children}
    </QuestionContext.Provider>
  );
};
