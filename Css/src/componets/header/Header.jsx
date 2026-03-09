import React from 'react'
import styles from './Header.d'

const Header = () => {
  return (
    <div className={styles.header}>
        <h3 className={styles.logo}>Sheryians</h3>
        <button className={styles.btn}>Login</button>
    </div>
  )
}

export default Header