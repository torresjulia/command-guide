import { useState } from "react";
import { commands } from "../data/commands";

export default function Terminal() {
  const initialHistory = [
    "Welcome to the Command Guide!",
    "Type 'help' for a list of available commands and 'cls' to clear the history.",
    "------------------------------------------------------------------------------",
  ];

  const [inputValue, setInputValue] = useState<string>("");
  const [history, setHistory] = useState<string[]>(initialHistory);

  const handleCommand = () => {
    const command = inputValue.trim().toLowerCase();

    if (command === "cls") {
      clearHistory();
      setInputValue("");
      return;
    }

    if (command === "help") {
      const availableCommands = Object.keys(commands).join(", ");
      setHistory((prev) => [
        ...prev,
        `Available commands: ${availableCommands}`,
      ]);
      setInputValue("");
      return;
    }

    if (!command) {
      setHistory((prev) => [
        ...prev,
        `>`,
        "error: Please enter a valid command.",
      ]);
      return;
    }

    if (commands[command]) {
      setHistory((prev) => [
        ...prev,
        `> ${command}`,
        `**${commands[command].name + ": " + commands[command].description}**`,
      ]);
    } else {
      setHistory((prev) => [
        ...prev,
        `> ${command}`,
        "error: Command not found.",
      ]);
      setInputValue("");
      return;
    }

    setInputValue("");
  };

  const clearHistory = () => {
    setHistory(initialHistory);
    setInputValue("");
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="w-[750px] h-[450px] bg-black border border-gray-700 rounded-lg shadow-lg flex flex-col">
        <div className="flex items-center justify-between bg-gray-800 px-4 py-2 rounded-t-lg">
          <div className="flex space-x-2">
            <span className="w-[12px] h-[12px] rounded-full bg-white"></span>
            <span className="w-[12px] h-[12px] rounded-full bg-pink-400"></span>
            <span className="w-[12px] h-[12px] rounded-full bg-blue-400"></span>
          </div>
          <span className="text-gray-300 text-sm font-mono">Command Guide</span>

          <div
            className="text-gray-300 text-sm font-mono cursor-pointer hover:text-white"
            onClick={clearHistory}
          >
            Clear
          </div>
        </div>

        <div className="flex-1 p-[16px] overflow-y-auto text-green-400 font-mono text-sm">
          {history.map((line, index) => {
            const isError = line.startsWith("error");
            const isBold = line.startsWith("**") && line.endsWith("**");

            return (
              <div
                key={index}
                className={`whitespace-pre-wrap ${
                  isError
                    ? "text-red-500"
                    : isBold
                    ? "text-white"
                    : "text-green-400"
                }`}
              >
                {isBold ? <strong>{line.slice(2, -2)}</strong> : line}
              </div>
            );
          })}

          <div className="flex items-center mt-[8px]">
            <span className="text-green-500 mr-[8px]">C:\&gt;</span>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCommand()}
              className="bg-black text-green-400 outline-none flex-1"
              autoFocus
            />
          </div>
        </div>
      </div>
    </div>
  );
}
