import Image from "next/image";
import mark from "../../../public/brand/mark.png";

/** Globe and arrows with the name set as text. The full logo is too tall for a menu bar. */
export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <Image src={mark} alt="" sizes="56px" className="h-10 w-auto" loading="eager" />
      <span className="font-head leading-none text-foam">
        <span className="block text-[1.0625rem] font-semibold tracking-[-0.02em]">Atlantic Alliances</span>
        <span className="mt-1 block text-[0.75rem] text-foam/85">Cooperation (Pvt) Ltd</span>
      </span>
    </span>
  );
}
