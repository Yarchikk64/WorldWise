import Logo from "./Logo";
import AppNav from "./AppNav";
import styles from "./SideBar.module.css";
import { Outlet } from "react-router-dom";

function SideBar() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />

      {/* Здесь будут рендериться CityList / CountryList */}
      <Outlet />

      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} WorldWise Inc.</p>
      </footer>
    </div>
  );
}

export default SideBar;
