import { useState, useRef } from 'react';
import { Upload, X, FileText } from 'lucide-react';

interface FileUploadProps {
  label: string;
  labelHi: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
  accept?: string;
  required?: boolean;
}

export function FileUpload({
  label,
  labelHi,
  file,
  onFileChange,
  accept = '*',
  required = false,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      onFileChange(droppedFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      onFileChange(selectedFile);
    }
  };

  const handleRemove = () => {
    onFileChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const isImage = file?.type?.startsWith('image/');
  const isPdf = file?.type === 'application/pdf';

  return (
    <div>
      <label className="block text-sm mb-2">
        {label} / {labelHi} {required && <span className="text-red-500">*</span>}
      </label>

      {!file ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
            isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
          <p className="text-sm text-gray-600 mb-1">
            Drag and drop file here or click to browse
          </p>
          <p className="text-xs text-gray-500">
            यहाँ फ़ाइल खींचें या ब्राउज़ करने के लिए क्लिक करें
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      ) : (
        <div className="border border-gray-300 rounded-lg p-4">
          <div className="flex items-start gap-3">
            {isImage ? (
              <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                <img
                  src={URL.createObjectURL(file)}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : isPdf ? (
              <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                <iframe
                  src={URL.createObjectURL(file)}
                  className="w-full h-full"
                />
              </div>
            ) : (
              <div className="w-16 h-16 bg-blue-50 rounded flex items-center justify-center flex-shrink-0">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
            )}

            <div className="flex-1 min-w-0">
              {/* Mobile: सिर्फ 7 characters दिखें */}
              <p className="block sm:hidden text-sm text-slate-700">
                {file?.name && file.name.length > 7 ? file.name.slice(0, 7) + "..." : file?.name}
              </p>

              {/* Desktop: पूरा नाम दिखे */}
              <p className="hidden sm:block text-sm text-slate-700 truncate">
                {file?.name}
              </p>

              <p className="text-xs text-gray-500">
                {file?.size ? (file.size / 1024).toFixed(2) : 0} KB
              </p>
            </div>

            <button
              onClick={handleRemove}
              className="p-1 hover:bg-gray-100 rounded transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
