"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Trophy, Wallet, Settings } from 'lucide-react';
import styles from './BottomNav.module.css';

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', path: '/app', icon: Home },
    { name: 'Leaderboard', path: '/app/leaderboard', icon: Trophy },
    { name: 'Wallet', path: '#', icon: Wallet },
    { name: 'Profile', path: '#', icon: Settings },
  ];

  return (
    <nav className={styles.bottomNavContainer}>
      <div className={styles.bottomNav}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;
          return (
            <Link key={item.name} href={item.path} className={`${styles.navItem} ${isActive ? styles.active : ''}`}>
              <Icon size={24} className={styles.icon} />
              <span className={styles.label}>{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
