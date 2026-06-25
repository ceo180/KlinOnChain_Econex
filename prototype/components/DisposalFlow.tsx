"use client";
import { useState, useEffect } from 'react';
import { X, MapPin, ScanLine, Camera, CheckCircle2, Leaf, Recycle, ShieldCheck, HardDrive } from 'lucide-react';
import styles from './DisposalFlow.module.css';

interface DisposalFlowProps {
  onClose: () => void;
  onSuccess: (tokens: number) => void;
}

export default function DisposalFlow({ onClose, onSuccess }: DisposalFlowProps) {
  const [step, setStep] = useState<number>(0);
  const [wasteType, setWasteType] = useState<string | null>(null);

  const handleSelect = (type: string) => {
    setWasteType(type);
    setStep(1);
  };

  useEffect(() => {
    if (step === 1) {
      const timer = setTimeout(() => {
        setStep(2);
      }, 1500);
      return () => clearTimeout(timer);
    }
    if (step === 3) {
      const timer = setTimeout(() => {
        setStep(4);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.header}>
          <h3 className={styles.title}>Log Cleanup</h3>
          <button onClick={onClose} className={styles.closeBtn}><X size={24} /></button>
        </div>

        <div className={styles.content}>
          {/* Step 0: Selection */}
          {step === 0 && (
            <div className={`${styles.stepContainer} fade-in`}>
              <p className={styles.instruction}>What are you dropping off today?</p>
              <div className={styles.cards}>
                <button className={styles.typeCard} onClick={() => handleSelect('plastics')}>
                  <div className={`${styles.iconWrapper} ${styles.blueIcon}`}>
                    <Recycle size={32} />
                  </div>
                  <span className={styles.cardTitle}>Dry Recyclables</span>
                  <span className={styles.cardDesc}>Bottles, tin cans, nylon</span>
                </button>
                <button className={styles.typeCard} onClick={() => handleSelect('organic')}>
                  <div className={`${styles.iconWrapper} ${styles.greenIcon}`}>
                    <Leaf size={32} />
                  </div>
                  <span className={styles.cardTitle}>Organic / Wet Waste</span>
                  <span className={styles.cardDesc}>Food waste for BSF farming</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 1: Geo-location */}
          {step === 1 && (
            <div className={`${styles.stepContainer} fade-in`}>
              <div className={styles.mapMockup}>
                <div className={styles.mapPin}>
                  <MapPin size={40} className="pulse-anim" color="var(--color-primary)" />
                </div>
              </div>
              <div className={styles.toast}>
                <ShieldCheck size={20} color="var(--color-primary)" />
                <span>Checking 50-meter GPS Radius Lock...</span>
              </div>
            </div>
          )}

          {/* Step 2 & 3 & 4: AI Camera */}
          {step >= 2 && (
            <div className={`${styles.stepContainer} fade-in`}>
              {step === 4 ? (
                <div className={styles.successState}>
                  <div className={styles.successCircle}>
                    <CheckCircle2 size={64} color="white" />
                  </div>
                  <h2 className={styles.successTitle}>Submitted to Community Validators!</h2>
                  <p className={styles.successDesc} style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    Your GPS-tagged cleanup has been placed in the queue for validator staking. Once approved, the smart contract will execute.
                  </p>
                  <p className={styles.successDesc} style={{ marginTop: '16px' }}>Potential Reward: <strong>+50 $KLIN</strong></p>
                  <button className={styles.primaryBtn} onClick={() => onSuccess(0)}>
                    Close
                  </button>
                </div>
              ) : (
                <div className={styles.cameraContainer}>
                  <div className={styles.viewfinder}>
                    <div className={styles.cornerTopLeft}></div>
                    <div className={styles.cornerTopRight}></div>
                    <div className={styles.cornerBottomLeft}></div>
                    <div className={styles.cornerBottomRight}></div>
                    
                    {step === 3 && (
                      <>
                        <div className="scanner-line"></div>
                        <div className={styles.scanningOverlay}>
                          <HardDrive size={48} className="pulse-anim" color="white" style={{ marginBottom: '16px' }} />
                          <p style={{ textAlign: 'center', padding: '0 20px', fontSize: '0.9rem', lineHeight: '1.6' }}>
                            <strong>pHash deduplication running...</strong><br/>
                            Checking 50m GPS cooldown...
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                  
                  {step === 2 && (
                    <button className={styles.captureBtn} onClick={() => setStep(3)}>
                      <div className={styles.captureInner}>
                        <Camera size={28} />
                      </div>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
