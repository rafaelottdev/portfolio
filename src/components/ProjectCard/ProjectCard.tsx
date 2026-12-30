import Image from "next/image"
import Link from "next/link"
import { TbExternalLinkFilled } from "react-icons/tb"
import { IoLogoGithub } from "react-icons/io5"
import styles from "./ProjectCard.module.sass"

interface techListProp {
  id: number
  techName: string
}

interface ProjectCardProp {
  name: string
  image: string
  desc: string
  techList: techListProp[]
  githubLink: string
  siteLink: string
}

function ProjectCard({
  name,
  image,
  desc,
  techList,
  githubLink,
  siteLink,
}: ProjectCardProp) {
  return (
    <div className={styles["project-card"]}>
      <div className={styles["project-card__img-wrapper"]}>
        <Image src={image} alt="" width={200} height={100} />
      </div>

      <div className={styles["project-card__content"]}>
        <h4 className={styles["project-card__title"]}>{name}</h4>

        <p className={styles["project-card__description"]}>{desc}</p>

        <ul className={styles["project-card__tech-list"]}>
          {techList.map((tech: techListProp) => (
            <li key={tech.id}>{tech.techName}</li>
          ))}
        </ul>
      </div>

      <div className={styles["project-card__link-wrapper"]}>
        <Link
          href={githubLink}
          target="_blank"
          className={styles["project-card__link"]}
        >
          <IoLogoGithub />

          <span>Ver código</span>
        </Link>

        <Link
          href={siteLink}
          target="_blank"
          className={styles["project-card__link"]}
        >
          <TbExternalLinkFilled />

          <span>Acessar site</span>
        </Link>
      </div>
    </div>
  )
}

export default ProjectCard
