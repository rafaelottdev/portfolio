import Link from "next/link"
import { FiFolder, FiHome, FiMail, FiTool, FiUser } from "react-icons/fi"
import styles from "./Header.module.sass"

function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.header__nav}>
        <ul className={styles.header__list}>
          <li className={styles.header__item}>
            <Link
              href="#inicio"
              className={`${styles.header__link} ${styles.header__home}`}
            >
              <FiHome />

              <span>Início</span>
            </Link>
          </li>

          <li className={styles.header__item}>
            <Link
              href="#sobre"
              className={`${styles.header__link} ${styles.header__about}`}
            >
              <FiUser />

              <span>Sobre</span>
            </Link>
          </li>

          <li className={styles.header__item}>
            <Link
              href="#projetos"
              className={`${styles.header__link} ${styles.header__projects}`}
            >
              <FiFolder />

              <span>Projetos</span>
            </Link>
          </li>

          <li className={styles.header__item}>
            <Link
              href="#habilidades"
              className={`${styles.header__link} ${styles.header__skills}`}
            >
              <FiTool />

              <span>Habilidades</span>
            </Link>
          </li>

          <li className={styles.header__item}>
            <Link
              href="#contato"
              className={`${styles.header__link} ${styles.header__contact}`}
            >
              <FiMail />

              <span>Contato</span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
