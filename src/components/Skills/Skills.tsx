import { FaDatabase, FaServer } from "react-icons/fa"
import { IoFlask } from "react-icons/io5"
import { LuAppWindow } from "react-icons/lu"
import SkillCard from "../SkillCard/SkillCard"
import styles from "./Skills.module.sass"

function Skills() {
  const skills = [
    {
      id: 1,
      icon: <LuAppWindow />,
      category: "Front-End",
      studying: false,
      techName: [
        {
          id: 1,
          tech: "HTML",
        },
        {
          id: 2,
          tech: "CSS",
        },
        {
          id: 3,
          tech: "JavaScript",
        },
        {
          id: 4,
          tech: "TypeScript",
        },
        {
          id: 5,
          tech: "React",
        },
        {
          id: 6,
          tech: "Vue.js",
        },
        {
          id: 7,
          tech: "Bootstrap",
        },
        {
          id: 8,
          tech: "Sass",
        },
        {
          id: 9,
          tech: "Next.js",
        },
      ],
    },
    {
      id: 2,
      icon: <FaServer />,
      category: "Back-End",
      studying: true,
      techName: [
        {
          id: 1,
          tech: "Java",
        },
      ],
    },
    {
      id: 3,
      icon: <FaDatabase />,
      category: "Banco de Dados",
      studying: false,
      techName: [
        {
          id: 1,
          tech: "Neon",
        },
        {
          id: 2,
          tech: "Supabase",
        },
        {
          id: 3,
          tech: "PostgreSQL",
        },
      ],
    },
    {
      id: 4,
      icon: <IoFlask />,
      category: "Testes",
      studying: false,
      techName: [
        {
          id: 1,
          tech: "Vitest",
        },
        {
          id: 2,
          tech: "Playwright",
        },
        {
          id: 3,
          tech: "MSW",
        },
        {
          id: 4,
          tech: "Postman",
        },
      ],
    },
  ]

  return (
    <section id="habilidades" className={styles.skills}>
      <div className={styles.skills__container}>
        <div className={styles["skills__title-container"]}>
          <h2>Habilidades</h2>
          <h3>Principais</h3>
        </div>

        <ul className={styles["skills__category-list"]}>
          {skills.map((category) => (
            <li key={category.id}>
              <SkillCard
                icon={category.icon}
                category={category.category}
                studying={category.studying}
                techList={category.techName}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Skills
