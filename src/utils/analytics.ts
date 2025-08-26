/* Analytics utilities */

import { v4 as uuidv4 } from 'uuid';

export function generateSessionId(): string {
  return uuidv4();
}

export interface Event {
  eventType: string;
  data: Record<string, any>;
  timestamp: Date;
}

export function logEvent(event: Event): void {
  console.log(`Event Logged: ${event.eventType} at ${event.timestamp.toISOString()}`, event.data);
}
