import { useState } from "react";
import data from "./data";
import SingleQuestion from "./SingleQuestion";

const Exercise2 = () => {
  const [questions, setQuestions] = useState(data);

  return (
    <section className="min-h-screen bg-dark-900 text-white py-12 px-6">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold border-b-2 border-pink-600 inline-block pb-2">
          سوالی دارید؟
        </h2>
      </div>

      <div className="space-y-6 max-w-3xl mx-auto">
        {questions.map((question, index) => (
          <SingleQuestion key={index} {...question} />
        ))}
      </div>
    </section>
  );
};

export default Exercise2;
