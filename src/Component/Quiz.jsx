import React, { useRef, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { data } from "../data/data";

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const Option1 = useRef(null);
  const Option2 = useRef(null);
  const Option3 = useRef(null);
  const Option4 = useRef(null);

  const OptionArray = [Option1, Option2, Option3, Option4];
  const question = data[index];

  const checkAns = (e, ans) => {
    if (!lock) {
      if (question.correctAnswer === ans) {
        e.target.style.backgroundColor = "green";
        e.target.style.borderColor = "lime";
        setScore((prev) => prev + 1);
      } else {
        e.target.style.backgroundColor = "red";
        e.target.style.borderColor = "crimson";
        OptionArray[question.correctAnswer - 1].current.style.backgroundColor =
          "green";
        OptionArray[question.correctAnswer - 1].current.style.borderColor =
          "lime";
      }
      setLock(true);
    }
  };

  const next = () => {
    if (lock) {
      // Reset previous option styles
      OptionArray.forEach((opt) => {
        opt.current.style.backgroundColor = "";
        opt.current.style.borderColor = "";
      });

      if (index === data.length - 1) {
        setResult(true);
      } else {
        setIndex((prev) => prev + 1);
        setLock(false);
      }
    }
  };

  const reset = () => {
    setIndex(0);
    setScore(0);
    setLock(false);
    setResult(false);
    OptionArray.forEach((opt) => {
      if (opt.current) {
        opt.current.style.backgroundColor = "";
        opt.current.style.borderColor = "";
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black flex flex-col items-center justify-center text-white p-4">
      <div className="bg-gray-800/70 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-8 w-full max-w-md transition-all duration-300 hover:scale-[1.01]">
        {/* Title */}
        <h1 className="text-3xl font-bold text-green-400 text-center mb-2">
          Quiz App
        </h1>
        <hr className="border-gray-700 mb-6" />

        {/* Conditional Render */}
        {!result ? (
          <>
            {/* Question */}
            <h2 className="text-lg font-semibold mb-4">
              {index + 1}. {question.question}
            </h2>

            {/* Options */}
            <ul className="space-y-3">
              <li
                ref={Option1}
                onClick={(e) => checkAns(e, 1)}
                className="bg-gray-700/60 hover:bg-green-600/70 transition-all rounded-xl p-3 cursor-pointer border border-gray-600 hover:border-green-400"
              >
                {question.option1}
              </li>

              <li
                ref={Option2}
                onClick={(e) => checkAns(e, 2)}
                className="bg-gray-700/60 hover:bg-green-600/70 transition-all rounded-xl p-3 cursor-pointer border border-gray-600 hover:border-green-400"
              >
                {question.option2}
              </li>

              <li
                ref={Option3}
                onClick={(e) => checkAns(e, 3)}
                className="bg-gray-700/60 hover:bg-green-600/70 transition-all rounded-xl p-3 cursor-pointer border border-gray-600 hover:border-green-400"
              >
                {question.option3}
              </li>

              <li
                ref={Option4}
                onClick={(e) => checkAns(e, 4)}
                className="bg-gray-700/60 hover:bg-green-600/70 transition-all rounded-xl p-3 cursor-pointer border border-gray-600 hover:border-green-400"
              >
                {question.option4}
              </li>
            </ul>

            {/* Next Button */}
            <button
              onClick={next}
              className="mt-6 w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 transition-all text-black font-semibold py-2 rounded-full"
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>

            {/* Progress */}
            <div className="text-sm text-gray-400 text-center mt-4">
              {index + 1} of {data.length} questions
            </div>
          </>
        ) : (
          // ✅ Result Screen
          <div className="text-center">
            <h2 className="text-2xl font-bold text-green-400 mb-4">
              🎉 Quiz Finished!
            </h2>
            <p className="text-lg mb-6">
              You scored{" "}
              <span className="text-green-400 font-semibold">
                {score}
              </span>{" "}
              out of{" "}
              <span className="text-yellow-400 font-semibold">
                {data.length}
              </span>
            </p>

            <button
              onClick={reset}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-full transition-all"
            >
              <RotateCcw className="w-4 h-4" /> Restart Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
