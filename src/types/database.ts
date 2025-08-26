/* Database types */

/**
 * Represents a base entity with common fields.
 */
export interface BaseEntity {
  id: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Represents a family entity in the database.
 */
export interface Family extends BaseEntity {
  name: string;
}

/**
 * Represents an event in the calendar.
 */
export interface Event extends BaseEntity {
  familyId: number;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
}

/**
 * Represents a task assigned to a family member.
 */
export interface Task extends BaseEntity {
  familyId: number;
  title: string;
  description?: string;
  assignedTo: number;
  dueDate: Date;
  status: 'pending' | 'completed' | 'overdue';
}

/**
 * Represents an item in the shopping list.
 */
export interface ShoppingListItem extends BaseEntity {
  familyId: number;
  itemName: string;
  quantity: number;
  purchased: boolean;
}

/**
 * Represents a message sent within the family chat.
 */
export interface Message extends BaseEntity {
  familyId: number;
  senderId: number;
  content: string;
  timestamp: Date;
}

/**
 * Represents a photo shared among family members.
 */
export interface Photo extends BaseEntity {
  familyId: number;
  userId: number;
  url: string;
  description?: string;
  uploadTime: Date;
}