import { useState } from "react";

const SingleQuestion = ({ title, body }) => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="bg-white/10 border border-white/20 backdrop-blur-lg p-6 rounded-xl shadow-md">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-right">{title}</h3>
        <button
          className="text-sm bg-pink-600 text-white px-4 py-1 rounded-lg hover:bg-pink-700 transition"
          onClick={() => setShowInfo(!showInfo)}
        >
          {showInfo ? "بستن" : "نمایش"}
        </button>
      </div>

      {showInfo && (
        <p className="text-right mt-4 leading-relaxed text-white/90">
          {body}
        </p>
      )}
    </div>
  );
};

export default SingleQuestion;
