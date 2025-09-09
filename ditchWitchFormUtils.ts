import { DitchWitchFormData, ValidationErrors } from '../types/ditchWitchForm';

export const generateTicketNumber = (): string => {
  const prefix = 'DW';
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  
  return `${prefix}-${year}${month}${day}-${random}`;
};

export const validateDitchWitchForm = (data: DitchWitchFormData): ValidationErrors => {
  const errors: ValidationErrors = {};

  // Customer Information
  if (!data.customerName.trim()) {
    errors.customerName = 'Customer name is required';
  }
  if (!data.contactPhoneNumber.trim()) {
    errors.contactPhoneNumber = 'Contact phone number is required';
  }

  // Equipment Information
  if (!data.equipmentMake.trim()) {
    errors.equipmentMake = 'Equipment make is required';
  }
  if (!data.equipmentModel.trim()) {
    errors.equipmentModel = 'Equipment model is required';
  }
  if (!data.equipmentSerialNumber.trim()) {
    errors.equipmentSerialNumber = 'Equipment serial number is required';
  }
  if (!data.equipmentHours.trim()) {
    errors.equipmentHours = 'Equipment hours is required';
  }

  // Service Information
  if (!data.repairAuthorization.trim()) {
    errors.repairAuthorization = 'Repair authorization signature is required';
  }
  if (!data.employeeCheckInSignature.trim()) {
    errors.employeeCheckInSignature = 'Employee check-in signature is required';
  }
  if (!data.checkInDateTime) {
    errors.checkInDateTime = 'Check-in date and time is required';
  }
  if (!data.customerConcerns.trim()) {
    errors.customerConcerns = 'Customer concerns description is required';
  } else if (data.customerConcerns.trim().length < 10) {
    errors.customerConcerns = 'Please provide more detailed customer concerns (at least 10 characters)';
  }

  // Email validation if provided
  if (data.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contactEmail)) {
    errors.contactEmail = 'Please enter a valid email address';
  }

  return errors;
};