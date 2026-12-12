import { Clock, Globe, MapPin, MessageCircle, Phone } from "lucide-react";
import { T } from "@/shared/i18n/T";
import { CONTACT_INFO } from "./mock";
import styles from "./ContactChannels.module.css";

/** Direct contact channels, shared by /contact (HS-CON-01) and landing LS-13 so both always show the same details. */
export function ContactChannels({ titleAs: H = "h2", title = "Kênh liên hệ trực tiếp" }: { titleAs?: "h2" | "h3"; title?: string }) {
  const c = CONTACT_INFO;
  return (
    <div className={styles.box}>
      <H className={styles.title}><T>{title}</T></H>
      <ul className={styles.list}>
        <li>
          <Phone size={18} aria-hidden="true" />
          <span><T>Hotline/Zalo:</T> <a href={c.phoneHref} className={styles.link}>{c.phoneDisplay}</a></span>
        </li>
        <li>
          <MessageCircle size={18} aria-hidden="true" />
          <a href={c.zaloUrl} target="_blank" rel="noopener noreferrer" className={styles.link}><T>Nhắn tin qua Zalo</T></a>
        </li>
        <li>
          <Globe size={18} aria-hidden="true" />
          <a href={c.facebookUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>English with Ms. Thu</a>
        </li>
        <li>
          <MapPin size={18} aria-hidden="true" />
          <span><T>Học trực tiếp tại</T> <T>{c.address}</T></span>
        </li>
        <li>
          <Clock size={18} aria-hidden="true" />
          <span><T>{c.workingHours}</T></span>
        </li>
      </ul>
    </div>
  );
}
