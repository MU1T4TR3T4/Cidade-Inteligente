'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import CategorySelector from '@/components/CategorySelector';
import PhotoUpload from '@/components/PhotoUpload';
import LocationPicker from '@/components/LocationPicker';
import { CategoryId } from '@/lib/types';

export default function NewReportPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form state
    const [category, setCategory] = useState<CategoryId | null>(null);
    const [photo, setPhoto] = useState<string | null>(null);
    const [latitude, setLatitude] = useState<number | null>(null);
    const [longitude, setLongitude] = useState<number | null>(null);
    const [address, setAddress] = useState('');
    const [description, setDescription] = useState('');

    const handleLocationChange = (lat: number, lng: number, addr: string) => {
        setLatitude(lat);
        setLongitude(lng);
        setAddress(addr);
    };

    const handleNext = () => {
        if (step === 1 && !category) {
            alert('Por favor, selecione uma categoria');
            return;
        }
        // Photo is optional - no validation
        if (step === 3 && (!latitude || !longitude)) {
            alert('Por favor, defina a localização do problema');
            return;
        }
        setStep(step + 1);
    };

    const handleBack = () => {
        setStep(step - 1);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!category || !latitude || !longitude || !description) {
            alert('Por favor, preencha todos os campos obrigatórios');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch('/api/reports', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    category,
                    description,
                    photo,
                    latitude,
                    longitude,
                    address,
                }),
            });

            if (!response.ok) {
                throw new Error('Erro ao criar chamado');
            }

            const data = await response.json();
            alert(`Chamado criado com sucesso! Protocolo #${data.report.id}`);
            router.push('/meus-chamados');
        } catch (error) {
            console.error('Error submitting report:', error);
            alert('Erro ao criar chamado. Tente novamente.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="page">
            <div className="container">
                <div className="form-container">
                    <h1>Abrir Novo Chamado</h1>

                    <div className="progress-bar">
                        <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
                            <div className="step-number">1</div>
                            <div className="step-label">Categoria</div>
                        </div>
                        <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
                            <div className="step-number">2</div>
                            <div className="step-label">Foto</div>
                        </div>
                        <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
                            <div className="step-number">3</div>
                            <div className="step-label">Localização</div>
                        </div>
                        <div className={`progress-step ${step >= 4 ? 'active' : ''}`}>
                            <div className="step-number">4</div>
                            <div className="step-label">Descrição</div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {step === 1 && (
                            <div className="form-step">
                                <CategorySelector
                                    selectedCategory={category}
                                    onSelectCategory={setCategory}
                                />
                            </div>
                        )}

                        {step === 2 && (
                            <div className="form-step">
                                <p style={{ marginBottom: 'var(--spacing-md)', color: 'var(--color-gray-5)' }}>
                                    A foto é opcional, mas ajuda a equipe a entender melhor o problema.
                                </p>
                                <PhotoUpload photo={photo} onPhotoChange={setPhoto} />
                            </div>
                        )}

                        {step === 3 && (
                            <div className="form-step">
                                <LocationPicker
                                    latitude={latitude}
                                    longitude={longitude}
                                    address={address}
                                    onLocationChange={handleLocationChange}
                                />
                            </div>
                        )}

                        {step === 4 && (
                            <div className="form-step">
                                <div className="form-group">
                                    <label className="form-label" htmlFor="description">
                                        Descrição do problema *
                                    </label>
                                    <textarea
                                        id="description"
                                        className="form-textarea"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="Descreva o problema em detalhes..."
                                        required
                                    />
                                </div>

                                <div className="summary-card">
                                    <h3>Resumo do Chamado</h3>
                                    <div className="summary-item">
                                        <strong>Categoria:</strong> {category}
                                    </div>
                                    <div className="summary-item">
                                        <strong>Foto:</strong> {photo ? 'Adicionada' : 'Não adicionada'}
                                    </div>
                                    <div className="summary-item">
                                        <strong>Localização:</strong> {address || 'Não definida'}
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="form-actions">
                            {step > 1 && (
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="btn btn-secondary"
                                    disabled={isSubmitting}
                                >
                                    Voltar
                                </button>
                            )}

                            {step < 4 ? (
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    className="btn btn-primary"
                                >
                                    Próximo
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="loading"></div>
                                            Enviando...
                                        </>
                                    ) : (
                                        'Enviar Chamado'
                                    )}
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>

            <style jsx>{`
        .form-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .form-container h1 {
          text-align: center;
          color: var(--color-primary);
          margin-bottom: var(--spacing-xl);
        }

        .progress-bar {
          display: flex;
          justify-content: space-between;
          margin-bottom: var(--spacing-2xl);
          padding: 0 var(--spacing-md);
        }

        .progress-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-sm);
          flex: 1;
          position: relative;
        }

        .progress-step:not(:last-child)::after {
          content: '';
          position: absolute;
          top: 20px;
          left: 50%;
          width: 100%;
          height: 2px;
          background-color: var(--color-gray-2);
          z-index: -1;
        }

        .progress-step.active:not(:last-child)::after {
          background-color: var(--color-primary);
        }

        .step-number {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: var(--color-gray-2);
          color: var(--color-gray-5);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: var(--font-weight-bold);
          transition: all var(--transition-base);
        }

        .progress-step.active .step-number {
          background-color: var(--color-primary);
          color: var(--color-white);
        }

        .step-label {
          font-size: var(--font-size-sm);
          color: var(--color-gray-4);
          font-weight: var(--font-weight-medium);
        }

        .progress-step.active .step-label {
          color: var(--color-primary);
        }

        .form-step {
          background-color: var(--color-white);
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          margin-bottom: var(--spacing-lg);
          min-height: 400px;
        }

        .summary-card {
          background-color: var(--color-gray-1);
          padding: var(--spacing-lg);
          border-radius: var(--radius-md);
          margin-top: var(--spacing-lg);
        }

        .summary-card h3 {
          margin-bottom: var(--spacing-md);
          color: var(--color-secondary);
        }

        .summary-item {
          padding: var(--spacing-sm) 0;
          border-bottom: 1px solid var(--color-gray-2);
        }

        .summary-item:last-child {
          border-bottom: none;
        }

        .form-actions {
          display: flex;
          gap: var(--spacing-md);
          justify-content: space-between;
        }

        .form-actions button {
          flex: 1;
        }

        @media (max-width: 768px) {
          .step-label {
            font-size: var(--font-size-xs);
          }

          .step-number {
            width: 32px;
            height: 32px;
            font-size: var(--font-size-sm);
          }

          .form-step {
            padding: var(--spacing-md);
          }

          .progress-bar {
            padding: 0;
          }
        }
      `}</style>
        </div>
    );
}
