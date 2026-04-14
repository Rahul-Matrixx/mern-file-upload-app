import React, { useState } from 'react';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5001',
});

function UploadForm() {
  const [inputText, setInputText] = useState('');
  const [inputFile, setInputFile] = useState(null);

  const handleTextInput = (event) => {
    setInputText(event.target.value);
  };

  const handleFileInput = (event) => {
    setInputFile(event.target.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!inputFile) {
      alert('Please select a file first.');
      return;
    }

    const formData = new FormData();
    formData.append('file', inputFile);
    formData.append('title', inputText);
    formData.append('description', inputText);

    try {
      const response = await apiClient.post('/upload', formData);

      alert('Upload successful: ' + response.data.fileUrl);
      setInputText('');
      setInputFile(null);
    } catch (error) {
      console.error('Upload error:', error.response || error.message || error);
      const message = error.response?.data?.message || error.message || 'An error occurred. Please try again.';
      alert(message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="">
      <div>
        <label
          htmlFor="inputText"
          className="inline-block text-sm font-medium text-gray-800 mr-4 mb-4"
        >
          Text Input:
        </label>
        <input
          type="text"
          id="inputText"
          value={inputText}
          onChange={handleTextInput}
          className="inline-block w-64 px-2 py-1 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-400 focus:border-blue-400"
        />
      </div>

      <div>
        <label
          htmlFor="inputFile"
          className="inline-block text-sm font-medium text-gray-800 mr-4 mb-4"
        >
          File Input:
        </label>
        <input
          type="file"
          id="inputFile"
          onChange={handleFileInput}
          className="inline-block w-64 px-2 py-1 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400"
        />
      </div>

      <button
        type="submit"
        className="inline-flex justify-center py-1 px-2 text-sm font-medium rounded-md text-white bg-gray-800 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400"
      >
        Submit
      </button>
    </form>
  );
}

export default UploadForm;
