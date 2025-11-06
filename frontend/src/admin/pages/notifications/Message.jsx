import React, { useState } from 'react';
import NotificationForm from './NotificationForm';

const Message = () => {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');

  const handleEditTemplate = () => {
    // Handle edit template logic
    console.log('Edit template clicked');
  };
  const handleSave = () => {
    // Handle save logic
    console.log('Save clicked');
  };

  const templateOptions = [
    { value: 'welcome', label: 'Welcome Template' },
    { value: 'reminder', label: 'Reminder Template' },
    { value: 'verification', label: 'Verification Template' },
  ];

  return (
    <NotificationForm
      subject={subject}
      setSubject={setSubject}
      message={message}
      setMessage={setMessage}
      selectedTemplate={selectedTemplate}
      setSelectedTemplate={setSelectedTemplate}
      handleEditTemplate={handleEditTemplate}
      handleSave={handleSave}
      templateOptions={templateOptions}
      title="Email Template"
      showEdit={true}
    />
  );
};

export default Message;
