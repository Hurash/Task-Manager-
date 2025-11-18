
import React from 'react';
import { ListType } from '../types';
import List from './List';

interface BoardProps {
  lists: ListType[];
  onDragStart: (e: React.DragEvent<HTMLDivElement>, cardId: string, listId: string) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, targetListId: string) => void;
  onAddCard: (listId: string) => void;
  onDeleteCard: (cardId: string, listId: string) => void;
}

const Board: React.FC<BoardProps> = ({ lists, onDragStart, onDrop, onAddCard, onDeleteCard }) => {
  return (
    <main className="flex space-x-4 overflow-x-auto p-4 rounded-lg min-h-[70vh]">
      {lists.map(list => (
        <List
          key={list.id}
          list={list}
          onDragStart={onDragStart}
          onDrop={onDrop}
          onAddCard={onAddCard}
          onDeleteCard={onDeleteCard}
        />
      ))}
    </main>
  );
};

export default Board;
