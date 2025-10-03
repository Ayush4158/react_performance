import React from "react";

type CardProps = {
  id: number;
  title: string;
  name: string;
  description: string;
  category: string;
  isActive: boolean;
  handleClick: (id: number, category: string) => void
};

const Card: React.FC<CardProps> = ({ id, title, name, description, category, isActive, handleClick }) => {
  return (
    <div
      key={id}
      className=" rounded-lg shadow-md py-2 px-2  m-2 w-full bg-white"
    >
      <button onClick={() => handleClick(id,category)}>{isActive ? 'Active' : 'draft'}</button>
      <h2 className="text-xl font-bold">{title}</h2>
      <h3 className="text-gray-700">By: {name}</h3>
      <p className="text-gray-600 mt-2">{description}</p>
      <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded mt-2 inline-block">
        {category}
      </span>
    </div>
  );
};

export default Card;
