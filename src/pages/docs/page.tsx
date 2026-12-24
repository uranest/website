import Ura from "ura";
import intro from "./[section]/[page]/page.js";

export default {
  page: () => intro.page({ section: "start", page: "intro" }),
  title: "Introduction",
};
