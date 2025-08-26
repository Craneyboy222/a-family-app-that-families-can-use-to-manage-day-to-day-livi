export interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
}

export interface Family {
  id: number;
  name: string;
}

export interface Event {
  id: number;
  family_id: number;
  title: string;
  description: string;
  start_time: Date;
  end_time: Date;
}