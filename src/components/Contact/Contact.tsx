"use client"

import Link from "next/link"
import { FaArrowUp } from "react-icons/fa6"
import { FiMail, FiSend } from "react-icons/fi"
import { LuGithub } from "react-icons/lu"
import { SlSocialLinkedin } from "react-icons/sl"
import { TbCopy } from "react-icons/tb"
import styles from "./Contact.module.sass"
import { useState } from "react"

function Contact() {
  const email = "rafaelottdev@gmail.com"
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 1500)
    } catch (error) {
      console.error("Erro ao copiar:", error)
    }
  }

  return (
    <section id="contato" className={styles.contact}>
      <div className={styles.contact__container}>
        <div className={styles["contact__title-container"]}>
          <h2>Contato</h2>
          <h3>Vamos Conversar</h3>
        </div>

        <div className={styles.contact__content}>
          <div className={styles["contact__links-container"]}>
            <ul className={styles["contact__links-list"]}>
              <li className={styles["contact__links-item"]}>
                <button
                  type="button"
                  className={styles["contact__email-button"]}
                  onClick={handleCopy}
                >
                  <div className={styles["contact__icon-title-container"]}>
                    <div className={styles["contact__link-icon"]}>
                      <FiMail />
                    </div>

                    <div className={styles["contact__link-title"]}>
                      <span>Email</span>

                      <span>{copied ? "Copiado, é só colar!" : email}</span>
                    </div>
                  </div>

                  <div className={styles["contact__navigation-icon"]}>
                    <TbCopy />
                  </div>
                </button>
              </li>

              <li className={styles["contact__links-item"]}>
                <Link
                  href="https://github.com/rafaelottdev"
                  target="_blank"
                  className={styles["contact__github-link"]}
                >
                  <div className={styles["contact__icon-title-container"]}>
                    <div className={styles["contact__link-icon"]}>
                      <LuGithub />
                    </div>

                    <div className={styles["contact__link-title"]}>
                      <span>Github</span>

                      <span>github.com/rafaelottdev</span>
                    </div>
                  </div>

                  <div className={styles["contact__navigation-icon"]}>
                    <FaArrowUp />
                  </div>
                </Link>
              </li>

              <li className={styles["contact__links-item"]}>
                <Link
                  href="https://www.linkedin.com/in/rafael-ott-8435572b1/"
                  target="_blank"
                  className={styles["contact__linkedin-link"]}
                >
                  <div className={styles["contact__icon-title-container"]}>
                    <div className={styles["contact__link-icon"]}>
                      <SlSocialLinkedin />
                    </div>

                    <div className={styles["contact__link-title"]}>
                      <span>Linkedin</span>

                      <span>linkedin.com/rafael-ott</span>
                    </div>
                  </div>

                  <div className={styles["contact__navigation-icon"]}>
                    <FaArrowUp />
                  </div>
                </Link>
              </li>
            </ul>

            <div className={styles["contact__available-container"]}>
              <div></div>

              <span>Disponível</span>
            </div>
          </div>

          <div className={styles["contact__form-container"]}>
            <form className={styles.contact__form}>
              <div className={styles["contact__name-container"]}>
                <label htmlFor="">Nome</label>
                <input type="text" placeholder="Seu nome" />
              </div>

              <div className={styles["contact__email-container"]}>
                <label htmlFor="">Email</label>
                <input type="email" placeholder="seu@gmail.com" />
              </div>

              <div className={styles["contact__message-container"]}>
                <label htmlFor="">Mensagem</label>
                <textarea placeholder="Escreva sua mensagem"></textarea>
              </div>

              <div className={styles["contact__send-container"]}>
                <span>Respondo por email</span>

                <button
                  type="submit"
                  className={styles["contact__send-button"]}
                >
                  <span>Enviar</span>

                  <FiSend />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
