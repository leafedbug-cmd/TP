import React, { useState, useEffect } from 'react';
import { Calendar, User, Wrench, AlertCircle, FileText, Mail, CheckCircle } from 'lucide-react';
import FormSection from './FormSection';
import InputField from './InputField';
import SelectField from './SelectField';
import TextAreaField from './TextAreaField';
import CheckboxField from './CheckboxField';
import SubmissionModal from './SubmissionModal';
import { FormData, ValidationErrors } from '../types/form';
import { validateForm, generateTicketNumber } from '../utils/formUtils';

const EquipmentIntakeForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    // Equipment Information
    equipmentType: '',
    brand: '',
    model: '',
    serialNumber: '',
    condition: '',
    accessories: '',
    
    // Customer Details
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    company: '',
    address: '',
    
    // Issue Description
    problemDescription: '',
    symptomsObserved: '',
    previousRepairs: '',
    
    // Intake Details
    dateReceived: new Date().toISOString().split('T')[0],
    receivedBy: '',
    priorityLevel: '',
    estimatedCompletion: '',
    
    // Terms and Conditions
    termsAccepted: false,
    dataProcessingConsent: false,
    repairAuthorization: false,
    
    // System Generated
    ticketNumber: '',
    submissionTimestamp: ''
  });

  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      ticketNumber: generateTicketNumber()
    }));
  }, []);

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear validation error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      setIsSubmitting(false);
      return;
    }

    // Set submission timestamp
    const submissionData = {
      ...formData,
      submissionTimestamp: new Date().toISOString()
    };

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Here you would:
      // 1. Save to database
      // 2. Generate PDF
      // 3. Send email
      console.log('Form submitted:', submissionData);
      
      setShowSuccessModal(true);
      
    } catch (error) {
      console.error('Submission error:', error);
      alert('There was an error submitting the form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const equipmentTypes = [
    'Computer/Laptop',
    'Mobile Device',
    'Printer',
    'Monitor',
    'Network Equipment',
    'Audio/Visual Equipment',
    'Medical Equipment',
    'Industrial Machinery',
    'Other'
  ];

  const conditionOptions = [
    'Excellent',
    'Good',
    'Fair',
    'Poor',
    'Not Working'
  ];

  const priorityLevels = [
    'Low - Non-urgent',
    'Medium - Normal',
    'High - Urgent',
    'Critical - Emergency'
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
          <div className="flex items-center gap-3 mb-4">
            <Wrench className="h-8 w-8" />
            <h1 className="text-3xl font-bold">Equipment Intake Form</h1>
          </div>
          <p className="text-blue-100">Please provide detailed information about your equipment and the issue you're experiencing.</p>
          {formData.ticketNumber && (
            <div className="mt-4 bg-blue-500 bg-opacity-50 rounded-lg p-3">
              <span className="text-sm font-medium">Ticket Number: </span>
              <span className="text-lg font-bold">{formData.ticketNumber}</span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Equipment Information */}
          <FormSection icon={Wrench} title="Equipment Information" description="Basic details about the equipment">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SelectField
                label="Equipment Type"
                value={formData.equipmentType}
                onChange={(value) => handleInputChange('equipmentType', value)}
                options={equipmentTypes}
                required
                error={validationErrors.equipmentType}
              />
              <InputField
                label="Brand"
                value={formData.brand}
                onChange={(value) => handleInputChange('brand', value)}
                placeholder="e.g., Dell, Apple, HP"
                required
                error={validationErrors.brand}
              />
              <InputField
                label="Model"
                value={formData.model}
                onChange={(value) => handleInputChange('model', value)}
                placeholder="e.g., XPS 13, MacBook Pro"
                required
                error={validationErrors.model}
              />
              <InputField
                label="Serial Number"
                value={formData.serialNumber}
                onChange={(value) => handleInputChange('serialNumber', value)}
                placeholder="Usually found on label or in settings"
                error={validationErrors.serialNumber}
              />
              <SelectField
                label="Current Condition"
                value={formData.condition}
                onChange={(value) => handleInputChange('condition', value)}
                options={conditionOptions}
                required
                error={validationErrors.condition}
              />
              <InputField
                label="Included Accessories"
                value={formData.accessories}
                onChange={(value) => handleInputChange('accessories', value)}
                placeholder="e.g., Power adapter, cables, manual"
                error={validationErrors.accessories}
              />
            </div>
          </FormSection>

          {/* Customer Details */}
          <FormSection icon={User} title="Customer Information" description="Contact details and company information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="Full Name"
                value={formData.customerName}
                onChange={(value) => handleInputChange('customerName', value)}
                required
                error={validationErrors.customerName}
              />
              <InputField
                label="Email Address"
                type="email"
                value={formData.customerEmail}
                onChange={(value) => handleInputChange('customerEmail', value)}
                required
                error={validationErrors.customerEmail}
              />
              <InputField
                label="Phone Number"
                type="tel"
                value={formData.customerPhone}
                onChange={(value) => handleInputChange('customerPhone', value)}
                required
                error={validationErrors.customerPhone}
              />
              <InputField
                label="Company/Organization"
                value={formData.company}
                onChange={(value) => handleInputChange('company', value)}
                error={validationErrors.company}
              />
            </div>
            <TextAreaField
              label="Address"
              value={formData.address}
              onChange={(value) => handleInputChange('address', value)}
              rows={3}
              error={validationErrors.address}
            />
          </FormSection>

          {/* Issue Description */}
          <FormSection icon={AlertCircle} title="Issue Description" description="Detailed information about the problem">
            <div className="space-y-6">
              <TextAreaField
                label="Problem Description"
                value={formData.problemDescription}
                onChange={(value) => handleInputChange('problemDescription', value)}
                placeholder="Please describe the issue in detail..."
                rows={4}
                required
                error={validationErrors.problemDescription}
              />
              <TextAreaField
                label="Symptoms Observed"
                value={formData.symptomsObserved}
                onChange={(value) => handleInputChange('symptomsObserved', value)}
                placeholder="What specific symptoms have you noticed?"
                rows={3}
                error={validationErrors.symptomsObserved}
              />
              <TextAreaField
                label="Previous Repairs/Attempts"
                value={formData.previousRepairs}
                onChange={(value) => handleInputChange('previousRepairs', value)}
                placeholder="Have any repair attempts been made previously?"
                rows={3}
                error={validationErrors.previousRepairs}
              />
            </div>
          </FormSection>

          {/* Intake Details */}
          <FormSection icon={Calendar} title="Intake Details" description="Administrative information and scheduling">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="Date Received"
                type="date"
                value={formData.dateReceived}
                onChange={(value) => handleInputChange('dateReceived', value)}
                required
                error={validationErrors.dateReceived}
              />
              <InputField
                label="Received By"
                value={formData.receivedBy}
                onChange={(value) => handleInputChange('receivedBy', value)}
                placeholder="Staff member name"
                required
                error={validationErrors.receivedBy}
              />
              <SelectField
                label="Priority Level"
                value={formData.priorityLevel}
                onChange={(value) => handleInputChange('priorityLevel', value)}
                options={priorityLevels}
                required
                error={validationErrors.priorityLevel}
              />
              <InputField
                label="Estimated Completion"
                type="date"
                value={formData.estimatedCompletion}
                onChange={(value) => handleInputChange('estimatedCompletion', value)}
                error={validationErrors.estimatedCompletion}
              />
            </div>
          </FormSection>

          {/* Terms and Conditions */}
          <FormSection icon={FileText} title="Terms and Conditions" description="Required acknowledgments and authorizations">
            <div className="space-y-4">
              <CheckboxField
                label="I acknowledge and accept the terms and conditions for equipment repair services"
                checked={formData.termsAccepted}
                onChange={(checked) => handleInputChange('termsAccepted', checked)}
                required
                error={validationErrors.termsAccepted}
              />
              <CheckboxField
                label="I consent to the processing of my personal data for service purposes"
                checked={formData.dataProcessingConsent}
                onChange={(checked) => handleInputChange('dataProcessingConsent', checked)}
                required
                error={validationErrors.dataProcessingConsent}
              />
              <CheckboxField
                label="I authorize the repair work to be performed on the equipment described above"
                checked={formData.repairAuthorization}
                onChange={(checked) => handleInputChange('repairAuthorization', checked)}
                required
                error={validationErrors.repairAuthorization}
              />
            </div>
          </FormSection>

          {/* Submit Button */}
          <div className="flex items-center justify-center pt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-12 rounded-xl shadow-lg transform hover:scale-105 disabled:hover:scale-100 transition-all duration-200 flex items-center gap-3 text-lg"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Mail className="h-5 w-5" />
                  Submit Intake Form
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {showSuccessModal && (
        <SubmissionModal
          ticketNumber={formData.ticketNumber}
          onClose={() => {
            setShowSuccessModal(false);
            // Reset form
            window.location.reload();
          }}
        />
      )}
    </div>
  );
};

export default EquipmentIntakeForm;