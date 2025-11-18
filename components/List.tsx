
import React, { useState } from 'react';
import { ListType } from '../types';
import Card from './Card';
import PlusIcon from './icons/PlusIcon';

interface ListProps {
  list: ListType;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, cardId: string, listId: string) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, targetListId: string) => void;
  onAddCard: (listId: string) => void;
  onDeleteCard: (cardId: string, listId: string) => void;
}

const List: React.FC<ListProps> = ({ list, onDragStart, onDrop, onAddCard, onDeleteCard }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };
  
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    onDrop(e, list.id);
    setIsDragOver(false);
  };

  return (
    <div
      className={`bg-gray-100 rounded-lg shadow-md w-80 flex-shrink-0 transition-colors duration-300 ${isDragOver ? 'bg-blue-100' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-700">{list.title}</h2>
      </div>
      <div className="p-2 space-y-3 max-h-[60vh] overflow-y-auto">
        {list.cards.map(card => (
          <Card key={card.id} card={card} listId={list.id} onDragStart={onDragStart} onDeleteCard={onDeleteCard} />
        ))}
      </div>
      <div className="p-2 mt-2">
        <button 
          onClick={() => onAddCard(list.id)}
          className="w-full flex items-center justify-center p-2 text-sm text-gray-600 hover:bg-gray-200 rounded-md transition-colors"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          Add a card
        </button>
      </div>
    </div>
  );
};

export default List;
