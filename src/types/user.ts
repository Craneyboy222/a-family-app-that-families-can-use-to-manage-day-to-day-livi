/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: number;
  username: string;
  email: string;
}

/**
 * Represents a family member, which is a user associated with a family.
 */
export interface FamilyMember {
  id: number;
  familyId: number;
  userId: number;
  role: 'parent' | 'child' | 'guardian';
}