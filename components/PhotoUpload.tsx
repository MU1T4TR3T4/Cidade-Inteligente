'use client';

import { useState, useRef } from 'react';
import { compressImage } from '@/lib/utils';

interface PhotoUploadProps {
  photo: string | null;
  onPhotoChange: (photo: string | null) => void;
}

export default function PhotoUpload({ photo, onPhotoChange }: PhotoUploadProps) {
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione apenas imagens');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('A imagem deve ter no máximo 10MB');
      return;
    }

    setIsLoading(true);
    try {
      const compressedImage = await compressImage(file);
      onPhotoChange(compressedImage);
    } catch (error) {
      console.error('Erro ao processar imagem:', error);
      alert('Erro ao processar a imagem. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemovePhoto = () => {
    onPhotoChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="photo-upload">
      <label className="form-label">Foto do problema (opcional)</label>

      {!photo ? (
        <div className="upload-area">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="file-input"
            id="photo-input"
            disabled={isLoading}
          />
          <label htmlFor="photo-input" className="upload-label">
            {isLoading ? (
              <>
                <div className="loading"></div>
                <span>Processando imagem...</span>
              </>
            ) : (
              <>
                <span className="upload-icon">📷</span>
                <span className="upload-text">
                  <strong>Clique para adicionar foto</strong>
                  <br />
                  ou arraste a imagem aqui
                </span>
              </>
            )}
          </label>
        </div>
      ) : (
        <div className="photo-preview">
          <img src={photo} alt="Foto do problema" />
          <button
            type="button"
            onClick={handleRemovePhoto}
            className="btn-remove"
            aria-label="Remover foto"
          >
            ✕
          </button>
        </div>
      )}

      <style jsx>{`
        .photo-upload {
          margin-bottom: var(--spacing-lg);
        }
        
        .upload-area {
          position: relative;
        }
        
        .file-input {
          position: absolute;
          width: 1px;
          height: 1px;
          opacity: 0;
          overflow: hidden;
        }
        
        .upload-label {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-md);
          padding: var(--spacing-2xl);
          border: 2px dashed var(--color-gray-3);
          border-radius: var(--radius-lg);
          background-color: var(--color-gray-1);
          cursor: pointer;
          transition: all var(--transition-base);
          min-height: 200px;
        }
        
        .upload-label:hover {
          border-color: var(--color-primary);
          background-color: #E8F0FE;
        }
        
        .upload-icon {
          font-size: 3rem;
        }
        
        .upload-text {
          text-align: center;
          color: var(--color-gray-5);
          font-size: var(--font-size-sm);
        }
        
        .upload-text strong {
          color: var(--color-primary);
          font-size: var(--font-size-base);
        }
        
        .photo-preview {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
        }
        
        .photo-preview img {
          width: 100%;
          height: auto;
          display: block;
        }
        
        .btn-remove {
          position: absolute;
          top: var(--spacing-md);
          right: var(--spacing-md);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: var(--color-error);
          color: var(--color-white);
          border: none;
          font-size: 1.25rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-base);
          box-shadow: var(--shadow-md);
        }
        
        .btn-remove:hover {
          background-color: #C41E00;
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}
