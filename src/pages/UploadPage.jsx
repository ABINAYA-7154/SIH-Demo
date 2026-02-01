// src/pages/UploadPage.jsx
import { useState, useRef } from 'react';
import axios from 'axios';

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert('Please select a file first!');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Upload successful:', response.data);
      alert('File uploaded successfully!');
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('File upload failed!');
    } finally {
      setIsUploading(false);
      setFile(null);
    }
  };

  return (
    <div className="upload-page">
      <div className="upload-page-content">
        <h2>Upload Your Image</h2>
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
        <div 
          className="drop-zone"
          onDrop={handleDrop}
          onDragOver={handleDrag}
          onDragEnter={handleDrag}
        >
          {file ? <p>{file.name}</p> : <p>Drag and drop an image here</p>}
        </div>
        <div className="upload-buttons">
          <button className="upload-btn" onClick={() => fileInputRef.current.click()}>
            Choose File from Computer
          </button>
          <button className="upload-btn submit-btn" onClick={handleUpload} disabled={isUploading || !file}>
            {isUploading ? 'Uploading...' : 'Submit'}
          </button>
        </div>
      </div>
    </div>
  );
}