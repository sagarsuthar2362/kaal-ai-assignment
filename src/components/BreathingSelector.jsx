import React from "react";

const BreathingSelector = ({
  breathingOptions,
  selectedOption,
  setSelectedOption,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {breathingOptions.map((option) => (
        <div
          key={option.value}
          className={`border border-gray-200 rounded-full px-4 py-2 font-medium cursor-pointer ${selectedOption === option.value ? "bg-blue-400 text-white" : "bg-white text-gray-700"}`}
          onClick={() => setSelectedOption(option.value)}
        >
          {option.label}
        </div>
      ))}
    </div>
  );
};

export default BreathingSelector;
