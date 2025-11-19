export interface ICollaction {
  collactions: Pokemon[];
  addToCollaction: (item: Pokemon) => void;
  removeFromCollaction: (name: string) => void;
}

export interface Pokemon {}
