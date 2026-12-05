import Link from "next/link";
import styles from "./page.module.css";

const n: number = "a";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="เมนูหลัก" data-testid="navbar">
          <Link href="/" className={styles.brand}>
            ระบบลงทะเบียนกิจกรรม
          </Link>
          <ul className={styles.navLinks}>
            <li>
              <a href="#events">รายการกิจกรรม</a>
            </li>
          </ul>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <h1>ระบบลงทะเบียนกิจกรรมที่มีที่นั่งจำกัด</h1>
          <p>
            ลงทะเบียนเข้าร่วม workshop และการบรรยายพิเศษได้ในที่เดียว
            หากที่นั่งเต็มจะได้เข้าคิวสำรอง และเมื่อมีผู้ยกเลิก
            ผู้ที่อยู่ในคิวสำรองลำดับแรกจะได้ที่นั่งแทนโดยอัตโนมัติ
          </p>
          <a href="#events" className={styles.cta} data-testid="cta-button">
            ดูรายการกิจกรรม
          </a>
        </section>

        <section
          id="events"
          className={styles.feature}
          aria-labelledby="events-heading"
        >
          <h2 id="events-heading">รายการกิจกรรม</h2>
          {/* Placeholder: replaced by the event list (docs/features/01-events) */}
          <div className={styles.placeholder}>
            <p>ยังไม่มีกิจกรรมให้แสดง</p>
            <p>ส่วนนี้จะแสดงชื่อกิจกรรม เวลาเริ่ม และจำนวนที่นั่งคงเหลือ</p>
          </div>
        </section>
      </main>
    </div>
  );
}
