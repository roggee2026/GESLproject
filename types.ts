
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
  productName: "GESL Group 8 Project",
  productDescription: "Welcome to GESL Group 8 Project Chatbot. Please ask me anything and I will be happy to assist.",
  programName: "General Information",
  programDetails: "This project is part of the Group Educational Service Learning (GESL) curriculum. We aim to address specific community needs through collaborative effort and sustainable impact.",
  tone: 'friendly'
};
