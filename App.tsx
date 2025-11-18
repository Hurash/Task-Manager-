
import React, { useState, useCallback } from 'react';
import { ListType, CardType } from './types';
import Board from './components/Board';
import AddCardModal from './components/AddCardModal';

const getInitialData = (): ListType[] => {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);

  return [
    {
      id: 'list-1',
      title: 'To Do',
      cards: [
        { id: 'card-1', title: 'Design user interface', description: 'Create mockups for the new dashboard design.', dueDate: tomorrow.toISOString().split('T')[0] },
        { id: 'card-2', title: 'Develop API endpoints', description: 'Set up the necessary API endpoints for user authentication.', dueDate: nextWeek.toISOString().split('T')[0] },
      ],
    },
    {
      id: 'list-2',
      title: 'In Progress',
      cards: [
        { id: 'card-3', title: 'Implement login page', description: 'Build the frontend for the user login page.', dueDate: null },
      ],
    },
    {
      id: 'list-3',
      title: 'Done',
      cards: [
        { id: 'card-4', title: 'Setup project repository', description: 'Initialize the Git repository on GitHub.', dueDate: yesterday.toISOString().split('T')[0] },
      ],
    },
  ];
};

const App: React.FC = () => {
  const [lists, setLists] = useState<ListType[]>(getInitialData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [listToAddCard, setListToAddCard] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, cardId: string, listId: string) => {
    e.dataTransfer.setData('cardId', cardId);
    e.dataTransfer.setData('sourceListId', listId);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetListId: string) => {
    const cardId = e.dataTransfer.getData('cardId');
    const sourceListId = e.dataTransfer.getData('sourceListId');

    if (sourceListId === targetListId) return;

    let cardToMove: CardType | undefined;
    const newLists = lists.map(list => {
      if (list.id === sourceListId) {
        cardToMove = list.cards.find(card => card.id === cardId);
        return { ...list, cards: list.cards.filter(card => card.id !== cardId) };
      }
      return list;
    });

    if (cardToMove) {
      const finalLists = newLists.map(list => {
        if (list.id === targetListId) {
          return { ...list, cards: [...list.cards, cardToMove!] };
        }
        return list;
      });
      setLists(finalLists);
    }
  };

  const openAddCardModal = (listId: string) => {
    setListToAddCard(listId);
    setIsModalOpen(true);
  };

  const closeAddCardModal = () => {
    setIsModalOpen(false);
    setListToAddCard(null);
  };

  const handleAddCard = (title: string, description: string, dueDate: string | null) => {
    if (!listToAddCard) return;

    const newCard: CardType = {
      id: `card-${Date.now()}`,
      title,
      description,
      dueDate,
    };

    const newLists = lists.map(list => {
      if (list.id === listToAddCard) {
        return { ...list, cards: [...list.cards, newCard] };
      }
      return list;
    });

    setLists(newLists);
    closeAddCardModal();
  };
  
  const handleDeleteCard = (cardId: string, listId: string) => {
    setLists(prevLists => 
      prevLists.map(list => {
        if (list.id === listId) {
          return {
            ...list,
            cards: list.cards.filter(card => card.id !== cardId)
          };
        }
        return list;
      })
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-indigo-300 font-sans p-4 md:p-8">
        <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 text-center">Trello Clone</h1>
            <p className="text-center text-gray-600 mt-2">Organize your tasks with ease. Drag and drop cards to manage your workflow.</p>
        </header>
        <Board 
            lists={lists} 
            onDragStart={handleDragStart} 
            onDrop={handleDrop}
            onAddCard={openAddCardModal}
            onDeleteCard={handleDeleteCard}
        />
        {isModalOpen && listToAddCard && (
            <AddCardModal 
                onClose={closeAddCardModal}
                onAddCard={handleAddCard}
            />
        )}
    </div>
  );
};

export default App;
