import type React from "react";

type TagProps = {
  name: string;
  className?: string;
};

const Tag: React.FC<TagProps> = ({ name, className }) => {
  return (
    <span
      className={`inline-block rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-800 ${
        className || ""
      }`}
    >
      {name}
    </span>
  );
};

export default Tag;
