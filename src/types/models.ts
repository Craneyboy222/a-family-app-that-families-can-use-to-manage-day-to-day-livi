export interface User {
  id: number;
  username: string;
  password_hash: string;
  email: string;
}

export interface Family {
  id: number;
  name: string;
}

export interface FamilyMember {
  id: number;
  family_id: number;
  user_id: number;
  role: string;
}

// Further model interfaces for Events, Tasks, ShoppingList, Messages, Photos, etc.