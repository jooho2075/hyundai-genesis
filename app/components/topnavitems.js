'use client';

export default function TopNavItems({ option, active }) {
  return (
    <p
      className={[
        "font-bold cursor-pointer",
        active ? "text-white" : "text-gray-300 hover:text-white",
      ].join(" ")}
    >
      {option}
    </p>
  );
}
