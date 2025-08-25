import Danger from "@/assets/icons/Danger";
import User from "@/assets/icons/User";
import XIcon from "@/assets/icons/XIcon";
import type { SVG } from "@/types";

export type IconName = "user" | "x" | "danger";

interface IIconProps extends SVG {
  name: IconName;
  onClick?: () => void;
}

export default function Icon({ name, ...props }: IIconProps) {
  switch (name) {
    case "x":
      return <XIcon {...props} />;
    case "user":
      return <User {...props} />;
    case "danger":
      return <Danger {...props} />;
    default:
      return null;
  }
}
