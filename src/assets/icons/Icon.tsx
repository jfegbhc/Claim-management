import Danger from "@/assets/icons/Danger";
import { Eye } from "@/assets/icons/Eye";
import User from "@/assets/icons/User";
import XIcon from "@/assets/icons/XIcon";
import type { SVG } from "@/types";

export type IconName = "user" | "x" | "danger" | "eye";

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
    case "eye":
      return <Eye {...props} />;
    default:
      return null;
  }
}
