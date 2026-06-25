"use client";
import { useState } from 'react';
import { mockData } from '../../services/mockData';
import { Leaf, Recycle, Plus, Flame, Wallet, CheckCircle2, ScanLine } from 'lucide-react';
import styles from './page.module.css';
import DisposalFlow from '../../components/DisposalFlow';
import QRCodeModal from '../../components/QRCodeModal';
import { QrCode, Banknote } from 'lucide-react';

export default function Dashboard() {
  const [showDisposalFlow, setShowDisposalFlow] = useState<boolean>(false);
  const [showQRCodeModal, setShowQRCodeModal] = useState<boolean>(false);
  const [balance, setBalance] = useState<number>(mockData.userProfile.tokens);
  const [naira, setNaira] = useState<number>(mockData.userProfile.naira);
  const [isWalletConnected, setIsWalletConnected] = useState<boolean>(false);

  const handleDisposalSuccess = (earnedTokens: number) => {
    setBalance(prev => prev + earnedTokens);
    setNaira(prev => prev + (earnedTokens * 30));
    setShowDisposalFlow(false);
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.topNav}>
        <div className={styles.logoSmall}>
          <Leaf size={16} className={styles.tokenIcon} /> Klin
        </div>
        <button 
          className={`${styles.phantomBtn} ${isWalletConnected ? styles.phantomConnected : ''}`}
          onClick={() => setIsWalletConnected(!isWalletConnected)}
        >
          {isWalletConnected ? <><Wallet size={16}/> 8x...A2</> : <><Wallet size={16}/> Connect Phantom</>}
        </button>
      </div>

      <header className={styles.header}>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>E</div>
          <div>
            <h2 className={styles.greeting}>Hi, {mockData.userProfile.name}</h2>
            <div className={styles.abstractedBadge}>
              <CheckCircle2 size={12} /> BVN & Phone Linked
            </div>
          </div>
        </div>
      </header>

      <div className={styles.walletCard}>
        <div className={styles.walletHeader}>
          <p className={styles.walletLabel}>Fiat Balance (via Jupiter DEX)</p>
          <div className={styles.autoSwapBadge}>Auto-Swap ON</div>
        </div>
        <h1 className={styles.nairaBalance}>₦{naira.toLocaleString()}</h1>
        <div className={styles.tokenBadge}>
          <Leaf size={14} className={styles.tokenIcon} />
          <span>{balance} $KLIN Tokens Staked</span>
        </div>
        
        <button className={styles.withdrawBtn} onClick={() => alert('Mock: Withdrawing to Bank...')}>
          <Banknote size={18} /> Withdraw to Bank
        </button>
      </div>

      <div className={styles.actionRow}>
        <button className={`${styles.actionBtn} glass`} onClick={() => setShowQRCodeModal(true)}>
          <QrCode size={24} className={styles.actionIcon} />
          <span>Hub Drop-off</span>
        </button>
        <button className={`${styles.actionBtn} glass`} onClick={() => setShowDisposalFlow(true)}>
          <ScanLine size={24} className={styles.actionIcon} />
          <span>Log Cleanup</span>
        </button>
      </div>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} glass`}>
          <Recycle size={20} className={styles.statIcon} />
          <div>
            <p className={styles.statValue}>{mockData.userProfile.kgRecycled} kg</p>
            <p className={styles.statLabel}>Total Recycled</p>
          </div>
        </div>
        <div className={`${styles.statCard} glass`}>
          <Flame size={20} className={styles.statIcon} style={{ color: '#f97316' }} />
          <div>
            <p className={styles.statValue}>{mockData.userProfile.streak} Days</p>
            <p className={styles.statLabel}>7-Day Streak</p>
          </div>
        </div>
      </div>

      <div className={styles.transactions}>
        <h3 className={styles.sectionTitle}>On-Chain Activity</h3>
        <div className={styles.transactionList}>
          {mockData.transactions.map((tx) => (
            <div key={tx.id} className={`${styles.transactionItem} glass`}>
              <div className={styles.txIconWrapper}>
                {tx.icon === 'leaf' ? <Leaf size={18} /> : <Recycle size={18} />}
              </div>
              <div className={styles.txDetails}>
                <p className={styles.txType}>{tx.type === 'Organic/Wet Waste' ? `5kg Organic Waste Approved` : `Deposited ${tx.kg}kg ${tx.type}`}</p>
                <p className={styles.txDate}>{tx.date}</p>
              </div>
              <div className={styles.txAmount}>+{tx.tokens} $KLIN</div>
            </div>
          ))}
        </div>
      </div>

      {/* Remove the old floating FAB since we have the actionRow buttons now */}
      
      {showDisposalFlow && (
        <DisposalFlow 
          onClose={() => setShowDisposalFlow(false)} 
          onSuccess={handleDisposalSuccess} 
        />
      )}

      {showQRCodeModal && (
        <QRCodeModal 
          onClose={() => setShowQRCodeModal(false)}
          walletId={isWalletConnected ? "8x...A2" : "+234 810 XXX 1234"}
        />
      )}
    </div>
  );
}
