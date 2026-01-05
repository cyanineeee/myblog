// 负责修改路由
import { NavLink } from 'react-router-dom'
import styles from "./Navigation.module.css"
import { type NavItem } from '@/types/navigationType'


// default 对应的 import 可以自定义名字
export default function Navigation(props: { navigationList: NavItem[] }) {

    return (
<nav className={styles.nav}>
  <ul className={styles.list}>
    {props.navigationList.map((item, index) => (
      <li key={item.name} className={styles.item}>
        <NavLink
          to={item.path}
          className={({ isActive }) =>
            isActive ? styles.active : styles.link
          }
        >
          {item.name}
        </NavLink>

        {index !== props.navigationList.length - 1 && (
          <span className={styles.divider}>|</span>
        )}
      </li>
    ))}
  </ul>
</nav>

    )
}