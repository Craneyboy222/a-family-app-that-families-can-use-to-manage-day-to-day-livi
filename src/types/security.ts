export interface SecurityEvent {
  message: string;
  meta?: any;
}

export interface RateLimitConfig {
  windowMs: number;
  max: number;
  message: string;
}