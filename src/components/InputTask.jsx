import { useState } from 'react';

export function InputTask({ onAddTask }) {

  const [inputValue, setInputValue] = useState('');

  const addTask = (e) => {
    e.preventDefault(); //THIS IS THE FIX: It stops the page from refreshing

    if(!inputValue.trim()) return;

    const newTask = {
      id : crypto.randomUUID(),
      text : inputValue,
      completed : false
    };

    onAddTask(newTask);
    setInputValue('');
  };

  return (
    <form className="max-w-350 mx-auto text-center" onSubmit={addTask}>
      <div>
        <h1 className="text-2xl font-bold pb-3 pl-3 pt-3">Input Here!</h1>
        <div className="p-2 flex justify-center gap-3">
          <input className="border border-default-medium rounded-lg py-3 pl-5 pr-25 shadow-lg"
            type="text"
            placeholder="Enter Task"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button className="bg-[#72aaf4] text-white font-bold py-3 px-7 rounded-lg cursor-pointer" onClick={addTask}>Input</button>
        </div>
      </div>
    </form>
  );
}