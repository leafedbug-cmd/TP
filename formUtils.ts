import { FormData, ValidationErrors } from '../types/form';

export const generateTicketNumber = (): string => {
  const prefix = 'EQI';
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  
  return `${prefix}-${year}${month}${day}-${random}`;
};

export const validateForm = (data: FormData): ValidationErrors => {
  const errors: ValidationErrors = {};

  // Equipment Information
  if (!data.equipmentType.trim()) {
    errors.equipmentType = 'Equipment type is required';
  }
  if (!data.brand.trim()) {
    errors.brand = 'Brand is required';
  }
  if (!data.model.trim()) {
    errors.model = 'Model is required';
  }
  if (!data.condition.trim()) {
    errors.condition = 'Condition assessment is required';
  }

  // Customer Details
  if (!data.customerName.trim()) {
    errors.customerName = 'Customer name is required';
  }
  if (!data.customerEmail.trim()) {
    errors.customerEmail = 'Email address is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.customerEmail)) {
    errors.customerEmail = 'Please enter a valid email address';
  }
  if (!data.customerPhone.trim()) {
    errors.customerPhone = 'Phone number is required';
  }

  // Issue Description
  if (!data.problemDescription.trim()) {
    errors.problemDescription = 'Problem description is required';
  } else if (data.problemDescription.trim().length < 10) {
    errors.problemDescription = 'Please provide a more detailed description (at least 10 characters)';
  }

  // Intake Details
  if (!data.dateReceived) {
    errors.dateReceived = 'Date received is required';
  }
  if (!data.receivedBy.trim()) {
    errors.receivedBy = 'Staff member name is required';
  }
  if (!data.priorityLevel.trim()) {
    errors.priorityLevel = 'Priority level is required';
  }

  // Terms and Conditions
  if (!data.termsAccepted) {
    errors.termsAccepted = 'You must accept the terms and conditions';
  }
  if (!data.dataProcessingConsent) {
    errors.dataProcessingConsent = 'Data processing consent is required';
  }
  if (!data.repairAuthorization) {
    errors.repairAuthorization = 'Repair authorization is required';
  }

  return errors;
};