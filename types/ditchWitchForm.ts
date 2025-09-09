export interface DitchWitchFormData {
  // Customer Information
  companyName: string;
  customerName: string;
  contactPhoneNumber: string;
  contactEmail: string;
  poRequired: string;
  
  // Equipment Information
  equipmentMake: string;
  equipmentModel: string;
  equipmentSerialNumber: string;
  equipmentHours: string;
  
  // Service Information
  winterizationRequired: boolean;
  repairAuthorization: string;
  employeeCheckInSignature: string;
  checkInDateTime: string;
  customerConcerns: string;
  
  // Attachments
  attachments: File[];
  
  // System Generated
  ticketNumber: string;
  submissionTimestamp: string;
}

export interface ValidationErrors {
  [key: string]: string | undefined;
}