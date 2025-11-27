import { useEffect, useState } from "react";

function Extension({ extension, onToggle, onRemove,showing }) {
  const shouldShow =
    showing == 1 ? extension.isActive :
    showing == 2 ? !extension.isActive :
    true;

  return (
    shouldShow&&<div className="bg-neutral-0 flex flex-col w-full p-5 rounded-2xl h-full place-content-between dark:bg-neutral-800 border-2 border-neutral-100 dark:border-neutral-600 ">
      <div className="flex space-x-5">
        <img src={extension.logo} alt="logo"/>
        <div className="flex-col">
          <div className="text-2xl font-bold dark:text-neutral-0">{extension.name}</div>
          <div className="text-lg text-neutral-600 dark:text-neutral-300">{extension.description}</div>
        </div>
      </div>

      <div className="flex justify-between mt-5">
        <div
          onClick={() => onRemove(extension.name)}
          className="text-lg border-1 border-neutral-100 rounded-2xl px-2 cursor-pointer dark:text-neutral-0 dark:border-neutral-600"
        >
          Remove
        </div>

        <label
          htmlFor={"Toggle-" + extension.name}
          className="inline-flex items-center space-x-4 cursor-pointer dark:text-gray-800"
        >
          <span className="relative">
            <input
              id={"Toggle-" + extension.name}
              type="checkbox"
              className="hidden peer"
              checked={extension.isActive}
              onChange={() => onToggle(extension.name)}
            />

            <div className="w-10 h-6 rounded-full bg-neutral-300 peer-checked:bg-red-700 dark:bg-neutral-600"></div>

            <div className="absolute inset-y-0 left-0 w-5 h-5 m-0.5 bg-neutral-0 rounded-full shadow peer-checked:right-0 peer-checked:left-auto"></div>
          </span>
        </label>
      </div>
    </div>
  );
}

export default Extension;