import React from 'react';
import { CheckCircle, Copy, Mail, FileText, X } from 'lucide-react';

interface SubmissionModalProps {
  ticketNumber: string;
  onClose: () => void;
}

const SubmissionModal: React.FC<SubmissionModalProps> = ({ ticketNumber, onClose }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(ticketNumber);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-scale-in">
        <div className="p-8 text-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          
          <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Form Submitted Successfully!</h3>
          <p className="text-gray-600 mb-6">
            Your equipment intake form has been received and processed.
          </p>
          
          <div className="space-y-3 mb-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-blue-500" />
              <span>PDF receipt sent to your email</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-green-500" />
              <span>Form data saved to our system</span>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors w-full"
          >
            Create New Intake Form
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubmissionModal;