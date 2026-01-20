
export type Role = 'user' | 'model';

export interface Message {
  role: Role;
  content: string;
  timestamp: Date;
}

export interface ProductConfig {
  productName: string;
  productDescription: string;
  programName: string;
  programDetails: string;
  tone: 'professional' | 'friendly' | 'concise' | 'enthusiastic';
}

export const DEFAULT_CONFIG: ProductConfig = {
  productName: "EcoSphere Smart Hub",
  productDescription: "An all-in-one home automation controller that focuses on energy efficiency and privacy. It connects with all Zigbee and Matter devices locally.",
  programName: "Early Adopter Program",
  programDetails: "Participants get the hardware at 50% discount, lifetime free cloud backup, and direct access to the engineering team for feedback.",
  tone: 'friendly'
};
