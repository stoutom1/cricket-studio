import Link from "next/link";
import styles from "./home-training-video.module.css";

const videoUrl = "/tutorials/cric4all-training-v3.mp4";

export default function HomeTrainingVideo() {
  return (
    <section id="training-video" className={`c4-editorial-section ${styles.section}`} aria-labelledby="training-video-heading">
      <p className="c4-eyebrow">New to Cric4All?</p>
      <h2 id="training-video-heading">How to use Cric4All — video tutorial</h2>
      <p className={styles.intro}>Learn how to register, sign in, create leagues and matches, score ball by ball, share live scorecards and explore player statistics using real Cric4All screens.</p>
      <div className={styles.layout}>
        <div className={styles.player}>
          <video controls playsInline preload="none" width={1920} height={1080}
            poster="/tutorials/cric4all-training-poster.jpg" aria-label="Cric4All complete user training video, with on-screen English instructions">
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support embedded video. <a href={videoUrl}>Open the MP4 tutorial.</a>
          </video>
          <p className={styles.caption}>6 min 44 sec · Full HD · English on-screen instructions · No audio</p>
        </div>
        <div className={styles.details}>
          <h3>What you’ll learn</h3>
          <ul>
            <li>Registration, login and dashboard</li>
            <li>Leagues, teams, players and permissions</li>
            <li>Match creation and live scoring</li>
            <li>Scorecards, commentary and spectator sharing</li>
            <li>Statistics, awards and league operations</li>
          </ul>
          <p className={styles.free}>Free to watch — no login required.</p>
          <div className={styles.links}>
            <a href={videoUrl} target="_blank" rel="noopener noreferrer">Open video in new tab ↗</a>
            <Link href="/help">Read the Help Guide →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
