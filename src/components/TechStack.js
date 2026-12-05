import { FaReact, FaVuejs, FaNodeJs, FaPython, FaJsSquare, FaCss3Alt, FaCode } from 'react-icons/fa'
import { SiExpress, SiPostgresql, SiMysql, SiMongodb, SiSqlite, SiDjango } from 'react-icons/si'

const logos = {
  React: FaReact, Vue: FaVuejs, 'Node.js': FaNodeJs, JavaScript: FaJsSquare,
  CSS: FaCss3Alt, Express: SiExpress, PostgreSQL: SiPostgresql, MySQL: SiMysql,
  MongoDB: SiMongodb, SQLite: SiSqlite, Django: SiDjango, Python: FaPython,
}

export default function TechStack({ technologies }) {
  return <ul className="stack-icons" aria-label="Tecnologías">
    {technologies.map(name => {
      const Icon = logos[name] || FaCode
      return <li key={name}><Icon aria-hidden="true" />{name}</li>
    })}
  </ul>
}
