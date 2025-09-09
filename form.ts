export interface FormData {
  // Equipment Information
  equipmentType: string;
  brand: string;
  model: string;
  serialNumber: string;
  condition: string;
  accessories: string;
  
  // Customer Details
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  company: string;
  address: string;
  
  // Issue Description
  problemDescription: string;
  symptomsObserved: string;
  previousRepairs: string;
  
  // Intake Details
  dateReceived: string;
  receivedBy: string;
  priorityLevel: string;
  estimatedCompletion: string;
  
  // Terms and Conditions
  termsAccepted: boolean;
  dataProcessingConsent: boolean;
  repairAuthorization: boolean;
  
  // System Generated
  ticketNumber: string;
  submissionTimestamp: string;
}

export interface ValidationErrors {
  [key: string]: string | undefined;
}