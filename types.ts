
export interface CardType {
  id: string;
  title: string;
  description: string;
  dueDate: string | null;
}

export interface ListType {
  id: string;
  title: string;
  cards: CardType[];
}
