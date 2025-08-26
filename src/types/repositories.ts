import { User, Family, FamilyMember } from './models';

export interface UserRepository {
  findById(id: number): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  create(user: Partial<User>): Promise<User>;
}

export interface FamilyRepository {
  findById(id: number): Promise<Family | null>;
  findByName(name: string): Promise<Family | null>;
  create(family: Partial<Family>): Promise<Family>;
}

export interface FamilyMemberRepository {
  findById(id: number): Promise<FamilyMember | null>;
  findByFamilyId(familyId: number): Promise<FamilyMember[]>;
  create(member: Partial<FamilyMember>): Promise<FamilyMember>;
}