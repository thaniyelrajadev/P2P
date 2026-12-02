import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import * as FaIcons from 'react-icons/fa';

function UploadFiles(props) {
  const [files, setFiles] = useState([]);
  const [remarks, setRemarks] = useState('');
  const [submitted,setSubmitted]=useState(false)

  const onDrop = useCallback((acceptedFiles) => {
    setFiles(acceptedFiles.slice(0, 1));
  }, []);

  const removeFile = (fileName) => {
    setFiles([]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if(remarks.trim() === '' || files.length === 0) return;
    props?.onSubmit({ file: files, remarks: remarks });
    setFiles([]);
    setRemarks('')
    setSubmitted(false);
  };

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Left - File Upload */}
        <div className="col-md-6">
          <strong>Upload Files</strong>
          <div
            {...getRootProps()}
            className={`border p-4 text-center bg-light rounded mt-1 ${isDragActive ? 'border-primary' : ''}`}
            style={{ cursor: 'pointer' }}
          >
            <input {...getInputProps()} />
            {
              isDragActive ?
                <p className="text-primary">Drop the files here...</p> :
                <p className="mb-2">Drag & drop files here, or click to select</p>
            }
          </div>
           {submitted && files.length === 0 && (
            <div className="text-danger mt-1">File is required.</div>
          )}

          {files.length > 0 && (
            <div className="mt-3">
              <h6>Uploaded Files:</h6>
              <ul className="list-group">
                {files.map((file, index) => (
                  <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                    <span>{file.name}</span>
                    <FaIcons.FaTimes
                      onClick={() => removeFile(file.name)}
                      style={{ color: "red", cursor: "pointer" }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right - Remarks */}
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="remarks"><strong>Remarks:</strong></label>
            <textarea
              id="remarks"
              className={`form-control ${submitted && remarks.trim() === '' && 'is-invalid'}`}
              rows="3"
              value={remarks}
              required
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Enter your remarks here"
            ></textarea>
            {submitted && remarks.trim() === '' && (
              <div className="invalid-feedback">
                Remarks are required.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Submit Button - Right Aligned */}
      <div className="d-flex justify-content-end mt-2">
        <button className="btn btn-primary " onClick={handleSubmit} style={{ marginRight: "5px", marginBottom: "5px" }}>
          Submit
        </button>
      </div>
    </div>
  );
}
export default UploadFiles;