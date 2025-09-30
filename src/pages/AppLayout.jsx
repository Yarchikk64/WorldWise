import SideBar from "../components/SideBar";
import styles from "./AppLayout.module.css";

function AppLayout() {
  return (
    <div className={styles.app} style={{ display: "flex" }}>
      <SideBar />
      <div style={{ flex: 1 }}>
        {/* Справа можно оставить пусто или добавить карту */}
      </div>
    </div>
  );
}

export default AppLayout;
