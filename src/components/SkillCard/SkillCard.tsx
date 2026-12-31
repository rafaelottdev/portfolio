import type { ReactNode } from "react"
import styles from "./SkillCard.module.sass"

interface techListProp {
  id: number
  tech: string
}

interface SkillCardProp {
  icon: ReactNode
  category: string
  studying: boolean
  techList: techListProp[]
}

function SkillCard({ icon, category, studying, techList }: SkillCardProp) {
  return (
    <div className={styles["skill-card"]}>
      <div className={styles["skill-card__icon-container"]}>{icon}</div>

      <div className={styles["skill-card__content"]}>
        <div className={styles["skill-card__header"]}>
          <h4 className={styles["skill-card__title"]}>{category}</h4>

          {studying && (
            <div className={styles["skill-card__studying"]}>
              <div></div>
              <span>Estudando</span>
              <div></div>
            </div>
          )}
        </div>

        <ul className={styles["skill-card__tech-list"]}>
          {techList.map((item) => (
            <li key={item.id}>{item.tech}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SkillCard
