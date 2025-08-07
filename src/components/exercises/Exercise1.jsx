import { useState } from "react";

const Exercise1 = () => {
  const [type, setType] = useState("password");
  const [show, setShow] = useState("نمایش");

  const handleClick = () => {
    if (type === "password") {
      setType("text");
      setShow("پنهان");
    } else {
      setType("password");
      setShow("نمایش");
    }
  };

  return (
    <section className="bg-darkSecondary text-white py-2 px-6 min-h-screen flex items-center justify-center">
      <div className="bg-glass border border-borderGlass backdrop-blur-md p-8 rounded-xl shadow-lg w-full max-w-md flex flex-col gap-6">
        <label className="text-lg font-semibold">رمز عبور:</label>
        <input
          type={type}
          placeholder="رمز عبور را وارد کنید"
          className="px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <button
          onClick={handleClick}
          className="bg-accent hover:bg-accent/80 text-white font-medium py-2 px-4 rounded-md transition"
        >
          {show}
        </button>
      </div>
    </section>
  );
};

export default Exercise1;
