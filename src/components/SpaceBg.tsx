import Ura from "ura";
import { bootSpaceBg } from "@/services/space-bg.js";

export default function SpaceBg() {
  return (
    <div className="space-bg" aria-hidden="true">
      <canvas className="space-bg-canvas"></canvas>
      <exec call={() => bootSpaceBg()} />
    </div>
  );
}
