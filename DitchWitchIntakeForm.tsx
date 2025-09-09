import React, { useState, useEffect } from 'react';
import { Calendar, User, Wrench, AlertCircle, FileText, Mail, CheckCircle, Paperclip } from 'lucide-react';
import FormSection from './FormSection';
import InputField from './InputField';
import TextAreaField from './TextAreaField';
import CheckboxField from './CheckboxField';
import DateTimeField from './DateTimeField';
import FileUploadField from './FileUploadField';
import SubmissionModal from './SubmissionModal';
import { DitchWitchFormData, ValidationErrors } from '../types/ditchWitchForm';
import { validateDitchWitchForm, generateTicketNumber } from '../utils/ditchWitchFormUtils';

const DitchWitchIntakeForm: React.FC = () => {
  const [formData, setFormData] = useState<DitchWitchFormData>({
    // Customer Information
    companyName: '',
    customerName: '',
    contactPhoneNumber: '',
    contactEmail: '',
    poRequired: '',
    
    // Equipment Information
    equipmentMake: '',
    equipmentModel: '',
    equipmentSerialNumber: '',
    equipmentHours: '',
    
    // Service Information
    winterizationRequired: false,
    repairAuthorization: '',
    employeeCheckInSignature: '',
    checkInDateTime: '',
    customerConcerns: '',
    
    // Attachments
    attachments: [],
    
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
      ticketNumber: generateTicketNumber(),
      checkInDateTime: new Date().toISOString().slice(0, 16)
    }));
  }, []);

  const handleInputChange = (field: keyof DitchWitchFormData, value: string | boolean | File[]) => {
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

    const errors = validateDitchWitchForm(formData);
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
      
      console.log('Ditch Witch form submitted:', submissionData);
      setShowSuccessModal(true);
      
    } catch (error) {
      console.error('Submission error:', error);
      alert('There was an error submitting the form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Wrench className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Equipment Intake form</h1>
              <p className="text-orange-100 mt-1">Checking in machines for repairs</p>
            </div>
          </div>
          
          <div className="mt-4 text-sm text-orange-100">
            <p>Hi Tanner Pinson, when you submit this form, the owner will see your name and email address</p>
            <p>tpinson@ditchwitchark.com</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Customer Information */}
          <FormSection icon={User} title="Customer Information" description="Contact details and company information">
            <div className="space-y-6">
              <InputField
                label="Company Name:"
                value={formData.companyName}
                onChange={(value) => handleInputChange('companyName', value)}
                placeholder="Enter value here"
                error={validationErrors.companyName}
              />
              <InputField
                label="Customer Name:"
                value={formData.customerName}
                onChange={(value) => handleInputChange('customerName', value)}
                placeholder="Enter value here"
                required
                error={validationErrors.customerName}
              />
              <InputField
                label="Contact Phone Number:"
                type="tel"
                value={formData.contactPhoneNumber}
                onChange={(value) => handleInputChange('contactPhoneNumber', value)}
                placeholder="Enter value here"
                required
                error={validationErrors.contactPhoneNumber}
              />
              <InputField
                label="Contact Email:"
                type="email"
                value={formData.contactEmail}
                onChange={(value) => handleInputChange('contactEmail', value)}
                placeholder="Enter value here"
                error={validationErrors.contactEmail}
              />
              <InputField
                label="PO Required?"
                value={formData.poRequired}
                onChange={(value) => handleInputChange('poRequired', value)}
                placeholder="Enter value here"
                error={validationErrors.poRequired}
              />
            </div>
          </FormSection>

          {/* Equipment Information */}
          <FormSection icon={Wrench} title="Equipment Information" description="Details about the equipment being serviced">
            <div className="space-y-6">
              <InputField
                label="Equipment Make:"
                value={formData.equipmentMake}
                onChange={(value) => handleInputChange('equipmentMake', value)}
                placeholder="Enter value here"
                required
                error={validationErrors.equipmentMake}
              />
              <InputField
                label="Equipment Model:"
                value={formData.equipmentModel}
                onChange={(value) => handleInputChange('equipmentModel', value)}
                placeholder="Enter value here"
                required
                error={validationErrors.equipmentModel}
              />
              <InputField
                label="Equipment Serial Number:"
                value={formData.equipmentSerialNumber}
                onChange={(value) => handleInputChange('equipmentSerialNumber', value)}
                placeholder="Enter value here"
                required
                error={validationErrors.equipmentSerialNumber}
              />
              <InputField
                label="Equipment Hours:"
                value={formData.equipmentHours}
                onChange={(value) => handleInputChange('equipmentHours', value)}
                placeholder="Enter value here"
                required
                error={validationErrors.equipmentHours}
              />
            </div>
          </FormSection>

          {/* Service Information */}
          <FormSection icon={AlertCircle} title="Service Information" description="Service requirements and authorization">
            <div className="space-y-6">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <CheckboxField
                  label="Winterization Required?"
                  checked={formData.winterizationRequired}
                  onChange={(checked) => handleInputChange('winterizationRequired', checked)}
                  required
                  error={validationErrors.winterizationRequired}
                />
                <p className="text-sm text-gray-600 mt-2 ml-7">
                  If machine is marked as winterized above, Ditch Witch of Arkansas will not be responsible for any 
                  damage to machine from freezing. If Ditch Witch Of Arkansas is required to winterize machine an extra 
                  charge will be applied to Work Order.
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Repair Authorization & Electronic Signature Agreement <span className="text-red-500">*</span>
                </label>
                <p className="text-sm text-gray-600 mb-4">
                  I hereby authorize the repair work described above, including any additional work deemed necessary 
                  or incidental thereto, along with all required parts and labor. I understand that payment is due upon 
                  completion of the work unless alternative arrangements have been agreed to in advance. I 
                  acknowledge and consent to an express mechanic's lien on this equipment to secure payment for all 
                  repairs and any associated fees in the event of non-payment. Customer acknowledges that an 
                  unloading fee will be applied if the machine is not unloaded from trailers. Furthermore, if Ditch Witch 
                  of Arkansas is required to unload a machine, we are not responsible for any damages that may occur 
                  to the equipment or trailer during the loading or unloading process. Furthermore, by signing below, I 
                  consent to the use of an electronic signature, which shall have the same legal effect and enforceability 
                  as a handwritten signature.
                </p>
                <InputField
                  label=""
                  value={formData.repairAuthorization}
                  onChange={(value) => handleInputChange('repairAuthorization', value)}
                  placeholder="Enter value here"
                  required
                  error={validationErrors.repairAuthorization}
                />
              </div>

              <InputField
                label="Employee Check in eSignature:"
                value={formData.employeeCheckInSignature}
                onChange={(value) => handleInputChange('employeeCheckInSignature', value)}
                placeholder="Enter value here"
                required
                error={validationErrors.employeeCheckInSignature}
              />

              <DateTimeField
                label="Check In Date and Time"
                value={formData.checkInDateTime}
                onChange={(value) => handleInputChange('checkInDateTime', value)}
                required
                error={validationErrors.checkInDateTime}
              />

              <TextAreaField
                label="Customer Concerns:"
                value={formData.customerConcerns}
                onChange={(value) => handleInputChange('customerConcerns', value)}
                placeholder="Enter value here"
                rows={4}
                required
                error={validationErrors.customerConcerns}
              />
            </div>
          </FormSection>

          {/* Attachments */}
          <FormSection icon={Paperclip} title="Attachments" description="Upload any relevant documents or images">
            <FileUploadField
              label="Attachments"
              files={formData.attachments}
              onChange={(files) => handleInputChange('attachments', files)}
              error={validationErrors.attachments}
            />
          </FormSection>

          {/* Submit Button */}
          <div className="flex items-center justify-center pt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-12 rounded-xl shadow-lg transform hover:scale-105 disabled:hover:scale-100 transition-all duration-200 flex items-center gap-3 text-lg"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <Mail className="h-5 w-5" />
                  Submit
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
            window.location.reload();
          }}
        />
      )}
    </div>
  );
};

export default DitchWitchIntakeForm;