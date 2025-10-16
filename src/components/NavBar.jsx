

import {Link} from 'react-router-dom'
import styles from '../estilos/NavBar.module.css'

function NavBar(){
    
    return(
        <nav >
            <ul className={styles.menu}>
                <li className={styles.menuItem}><Link to="/inicio">Inicio</Link></li>
                <li className={styles.menuItem}><Link to="/ofertas">Ofertas</Link></li>
            </ul>
        </nav>

    )
}

export default NavBar