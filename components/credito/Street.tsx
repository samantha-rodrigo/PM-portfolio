// The Lima street behind the start screen and the quiz. Each question moves
// the combi one stop along, by sliding the hills and shops behind it.
import type { ReactNode } from "react";
import { CombiArt } from "./Combi";
import styles from "./credito.module.css";

export default function Street({ stop, shout, tall, children }: { stop: number; shout?: string; tall?: boolean; children?: ReactNode }) {
  return (
    <div className={`${styles.street} ${tall ? styles.streetTall : ""}`} style={{ "--stop": stop } as React.CSSProperties}>
      <div aria-hidden="true">
        <span className={styles.sun} />
        <span className={styles.hills} />
        <span className={styles.shops} />
        <span className={styles.road} />
        <div key={stop} className={styles.ride}>
          {shout && <p className={styles.shout}>{shout}</p>}
          <svg viewBox="0 -4 260 142">
            <CombiArt />
          </svg>
        </div>
      </div>
      {children}
    </div>
  );
}
