
import React from 'react';
import { CardType } from '../types';
import ClockIcon from './icons/ClockIcon';
import TrashIcon from './icons/TrashIcon';

interface CardProps {
  card: CardType;
  listId: string;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, cardId: string, listId: string) => void;
  onDeleteCard: (cardId: string, listId: string) => void;
}

const Card: React.FC<CardProps> = ({ card, listId, onDragStart, onDeleteCard }) => {

  const getDueDateStatus = () => {
    if (!card.dueDate) return { className: 'border-l-transparent', text: null };

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Compare dates only
    const dueDate = new Date(card.dueDate);
    
    // The API uses UTC dates, so we need to adjust for the user's timezone offset
    const userTimezoneOffset = dueDate.getTimezoneOffset() * 60000;
    const localDueDate = new Date(dueDate.getTime() + userTimezoneOffset);
    localDueDate.setHours(0,0,0,0);


    const diffTime = localDueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { className: 'border-l-red-500', text: `Overdue by ${Math.abs(diffDays)} day(s)`, color: 'text-red-600' };
    }
    if (diffDays === 0) {
      return { className: 'border-l-yellow-500', text: 'Due today', color: 'text-yellow-700' };
    }
    if (diffDays === 1) {
      return { className: 'border-l-yellow-500', text: 'Due tomorrow', color: 'text-yellow-700' };
    }

    return { className: 'border-l-transparent', text: `Due in ${diffDays} days`, color: 'text-gray-500' };
  };

  const { className, text, color } = getDueDateStatus();

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, card.id, listId)}
      className={`relative group bg-white rounded-lg shadow-sm p-3 border-l-4 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow ${className}`}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDeleteCard(card.id, listId);
        }}
        aria-label="Delete card"
        className="absolute top-2 right-2 p-1 text-gray-400 bg-transparent rounded-full opacity-0 group-hover:opacity-100 hover:bg-gray-200 hover:text-gray-600 transition-all"
      >
        <TrashIcon className="h-4 w-4" />
      </button>

      <h3 className="font-medium text-gray-800 pr-6">{card.title}</h3>
      <p className="text-sm text-gray-600 mt-1">{card.description}</p>
      {card.dueDate && (
        <div className={`mt-3 flex items-center text-xs ${color}`}>
          <ClockIcon className="h-4 w-4 mr-1" />
          <span>{new Date(card.dueDate).toLocaleDateString(undefined, { timeZone: 'UTC', month: 'short', day: 'numeric'})}</span>
          {text && <span className="ml-2 font-semibold">({text})</span>}
        </div>
      )}
    </div>
  );
};

export default Card;
