"use client";
import { mockData } from '../../../services/mockData';
import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import styles from './page.module.css';
import { ReactNode } from 'react';

export default function Leaderboard() {
  const getTrendIcon = (trend: string): ReactNode => {
    switch(trend) {
      case 'up': return <TrendingUp size={16} color="var(--color-primary-light)" />;
      case 'down': return <TrendingDown size={16} color="#ef4444" />;
      default: return <Minus size={16} color="var(--color-text-muted)" />;
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerIcon}>
          <Trophy size={32} color="#0f172a" />
        </div>
        <h1 className={styles.title}>Lagos Leaderboard</h1>
        <p className={styles.subtitle}>Top neighborhoods recycling this month</p>
      </header>

      <div className={styles.list}>
        {mockData.leaderboard.map((item, index) => (
          <div key={item.neighborhood} className={`${styles.row} ${index < 3 ? styles.topRow : 'glass'}`}>
            <div className={styles.rankBadge}>
              {item.rank}
            </div>
            <div className={styles.details}>
              <h3 className={styles.neighborhood}>{item.neighborhood}</h3>
              <p className={styles.tons}>{item.tons} Tons Recycled</p>
            </div>
            <div className={styles.trend}>
              {getTrendIcon(item.trend)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
