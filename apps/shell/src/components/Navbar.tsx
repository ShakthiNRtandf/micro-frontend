import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>Micro App</h2>

      <div style={styles.links}>
        <NavLink to="/" style={styles.link}>
          Home
        </NavLink>

        <NavLink to="/carts" style={styles.link}>
          Carts
        </NavLink>

        <NavLink to="/products" style={styles.link}>
          Products
        </NavLink>
      </div>
    </nav>
  );
}

const styles: Record<string, React.CSSProperties> = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    backgroundColor: '#222',
    color: 'white',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  logo: {
    margin: 0,
  },
  links: {
    display: 'flex',
    gap: '25px',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
  },
};