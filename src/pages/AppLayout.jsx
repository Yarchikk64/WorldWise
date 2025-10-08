import SideBar from "../components/SideBar";
import styles from "./AppLayout.module.css";
import Map from "../components/Map";

function AppLayout() {
  return (
    <div className={styles.app} style={{ display: "flex" }}>
      <SideBar />
      <Map />
      <div style={{ flex: 1 }}>
        {/* Справа можно оставить пусто или добавить карту */}
      </div>
    </div>
  );
}

export default AppLayout;
