import styles from "./Navbar.module.css"

function Navbar(props) {
  const { cartCount } = props;
    return (
      <>
        <div className={styles.nav}>
          <div className={styles.title}>Movie App</div>
          <div className={styles.cartIconContainer}>
            <img
              className={styles.cartIcon}
              src="https://cdn-icons-png.flaticon.com/128/726/726496.png"
              alt="Cart icon"
            />
            <span className={styles.cartCount} color="yellow" show={true}>
              {cartCount}
            </span>
          </div>
        </div>
      </>
    );
  }


export default Navbar;