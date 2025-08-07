import React, { useState } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, className }) => {
  const [fileName, setFileName] = useState('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onFileSelect(file);
    }
  };

  return (
    <div className={`file-upload ${className}`} aria-label="File Upload">
      <input
        type="file"
        className="hidden"
        id="file"
        onChange={handleFileChange}
      />
      <label htmlFor="file" className="cursor-pointer p-2 border rounded">
        {fileName || "Choose a file..."}
      </label>
    </div>
  );
};

export default FileUpload;