import { PrismaClient } from '@prisma/client';

export async function seedOrders(prisma: PrismaClient) {
  await prisma.tasks.createMany({
    data: [
      { family_id: 1, title: 'Grocery Shopping', description: 'Buy groceries for the week', assigned_to: 1, due_date: new Date(), status: 'Pending' },
      { family_id: 2, title: 'Clean Garage', description: 'Organize and clean the garage', assigned_to: 2, due_date: new Date(), status: 'In Progress' }
    ]
  });
}