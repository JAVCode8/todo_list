import { useState, useEffect } from "react";
import dayjs from "dayjs";

export function Header() {
  const [now, setNow] = useState(dayjs().format('HH:mm:ss A'));

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(dayjs().format('HH:mm:ss A'));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="p-5">
      <div className="max-w-350 mx-auto bg-[#a7a7a7] rounded-3xl mt-10">
        <h1 className="text-center text-[#f0f0f0] text-[50px] font-bold px-5 pt-5"> Basic Todo-List</h1>
        <div className="flex justify-center">
          <span className="font-bold text-2xl pt-3 pb-5 text-[#f0f0f0]">Current Time : {now}</span>
        </div>
      </div>
    </header>
  );
}