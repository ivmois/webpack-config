import { Link, Outlet } from "react-router-dom";
import styles from "./App.module.scss";
import png from "@/assets/png.png";
import Svg from "@/assets/svg.svg";

export function App() {
  if (__PLATFORM__ === "desktop") {
    return (
      <div>
        <h1>PLATFORM={__PLATFORM__}</h1>
        <img width={"70px"} src={png} alt="" />
        <Svg color={"red"} width={"50px"} height={"50px"} fill="red" />
        <div className={styles.color}>Hello</div>
        <Link to={"/about"}>About</Link>
        <br />
        <Link to={"/shop"}>Shop</Link>
        <Outlet />
      </div>
    );
  }
  if (__PLATFORM__ === "mobile") {
    return (
      <div>
        <h1>PLATFORM={__PLATFORM__}</h1>
        <Link to={"/shop"}>Shop</Link>
        <Outlet />
      </div>
    );
  }
}
