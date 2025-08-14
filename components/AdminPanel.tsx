
import React, { useState } from 'react';

interface AdminPanelProps {
  schoolPolicy: string;
  setSchoolPolicy: (policy: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ schoolPolicy, setSchoolPolicy }) => {
  const [policyText, setPolicyText] = useState(schoolPolicy);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setSchoolPolicy(policyText);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg animate-slide-in-up">
      <h1 className="text-2xl font-bold text-brand-dark mb-2">Administrator Control Panel</h1>
      <p className="text-gray-500 mb-6">Manage global settings and content for the Scholara application.</p>

      <div className="space-y-8">
        {/* Policy Editor */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">School Policy Editor</h2>
          <p className="text-sm text-gray-500 mb-4">
            Edit the school policy text below. This content will be used by the AI Assistant to answer user questions.
          </p>
          <textarea
            value={policyText}
            onChange={(e) => setPolicyText(e.target.value)}
            className="w-full h-64 p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary transition-shadow"
            placeholder="Enter school policy details..."
          />
          <div className="mt-4 flex items-center justify-end space-x-4">
            {isSaved && (
              <p className="text-sm text-green-600 animate-fade-in">Policy updated successfully!</p>
            )}
            <button
              onClick={handleSave}
              className="bg-brand-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors duration-300"
            >
              Save Policy
            </button>
          </div>
        </div>

        {/* More admin tools would go here */}
        <div className="border-t pt-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">User Management</h2>
            <p className="text-sm text-gray-500 mb-4">
            In a full application, this section would allow for adding, removing, and editing user accounts.
            </p>
            <button className="bg-gray-200 text-gray-600 font-bold py-2 px-4 rounded-lg cursor-not-allowed">
            Manage Users (Coming Soon)
            </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
