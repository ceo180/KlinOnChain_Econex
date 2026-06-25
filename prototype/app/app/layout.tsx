import BottomNav from "../../components/BottomNav";
import styles from "./layout.module.css";
import { ReactNode } from "react";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.appWrapper}>
      <div className={styles.phoneBezel}>
        <div className={styles.notch}></div>
        <main className={styles.mainContent}>
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
