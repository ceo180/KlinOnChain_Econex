"use client";
import { X, QrCode } from 'lucide-react';
import styles from './QRCodeModal.module.css';

interface QRCodeModalProps {
  onClose: () => void;
  walletId: string;
}

export default function QRCodeModal({ onClose, walletId }: QRCodeModalProps) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h3 className={styles.title}>Hub Drop-off</h3>
          <button onClick={onClose} className={styles.closeBtn}><X size={24} /></button>
        </div>

        <div className={styles.content}>
          <p className={styles.instruction}>
            Present this QR code to the staff at any registered Klin-OnChain physical collection center.
          </p>
          
          <div className={styles.qrWrapper}>
            {/* Mock QR Code visual */}
            <div className={styles.qrBox}>
              <QrCode size={180} strokeWidth={1} color="#0f172a" />
              <div className={styles.scanLine}></div>
            </div>
          </div>

          <div className={styles.walletInfo}>
            <span className={styles.label}>Linked Account ID</span>
            <span className={styles.id}>{walletId}</span>
          </div>

          <p className={styles.footerText}>
            When staff logs your waste volume, $KLIN tokens are instantly minted to this account.
          </p>

          <button className={styles.primaryBtn} onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
