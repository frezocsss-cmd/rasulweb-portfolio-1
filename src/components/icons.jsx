import {
  FaTelegram,
  FaInstagram,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaRocket,
} from "react-icons/fa6";
import { SiTailwindcss } from "react-icons/si";
import { TbApi } from "react-icons/tb";
import {
  LuArrowUpRight,
  LuArrowRight,
  LuArrowLeft,
  LuCheck,
  LuMenu,
  LuX,
  LuSun,
  LuMoon,
  LuChevronDown,
  LuGlobe,
  LuSparkles,
  LuLayoutTemplate,
  LuBuilding2,
  LuShoppingBag,
  LuCrown,
  LuRefreshCw,
  LuCodeXml,
  LuBot,
  LuLayoutDashboard,
  LuDatabase,
  LuPlug,
  LuSettings,
  LuCopy,
  LuPhone,
  LuMonitorSmartphone,
  LuPlus,
} from "react-icons/lu";

export const ArrowUpRight = ({ className = "w-4 h-4" }) => <LuArrowUpRight className={className} aria-hidden="true" />;
export const ArrowRight = ({ className = "w-4 h-4" }) => <LuArrowRight className={className} aria-hidden="true" />;
export const ArrowLeft = ({ className = "w-4 h-4" }) => <LuArrowLeft className={className} aria-hidden="true" />;
export const Check = ({ className = "w-4 h-4" }) => <LuCheck className={className} aria-hidden="true" />;
export const Menu = ({ className = "w-6 h-6" }) => <LuMenu className={className} aria-hidden="true" />;
export const Close = ({ className = "w-6 h-6" }) => <LuX className={className} aria-hidden="true" />;
export const Sun = ({ className = "w-5 h-5" }) => <LuSun className={className} aria-hidden="true" />;
export const Moon = ({ className = "w-5 h-5" }) => <LuMoon className={className} aria-hidden="true" />;
export const ChevronDown = ({ className = "w-4 h-4" }) => <LuChevronDown className={className} aria-hidden="true" />;
export const Globe = ({ className = "w-5 h-5" }) => <LuGlobe className={className} aria-hidden="true" />;
export const Sparkle = ({ className = "w-4 h-4" }) => <LuSparkles className={className} aria-hidden="true" />;
export const Telegram = ({ className = "w-5 h-5" }) => <FaTelegram className={className} aria-hidden="true" />;
export const Instagram = ({ className = "w-5 h-5" }) => <FaInstagram className={className} aria-hidden="true" />;
export const GitHub = ({ className = "w-5 h-5" }) => <FaGithub className={className} aria-hidden="true" />;
export const Copy = ({ className = "w-4 h-4" }) => <LuCopy className={className} aria-hidden="true" />;
export const Phone = ({ className = "w-4 h-4" }) => <LuPhone className={className} aria-hidden="true" />;
export const Plus = ({ className = "w-4 h-4" }) => <LuPlus className={className} aria-hidden="true" />;

const serviceIcons = {
  landing: LuLayoutTemplate,
  business: LuBuilding2,
  shop: LuShoppingBag,
  premium: LuCrown,
  redesign: LuRefreshCw,
  custom: LuCodeXml,
  telegram: LuBot,
  admin: LuLayoutDashboard,
  database: LuDatabase,
  api: LuPlug,
  automation: LuSettings,
};

export const ServiceIcon = ({ name, className = "w-6 h-6" }) => {
  const Icon = serviceIcons[name];
  return Icon ? <Icon className={className} aria-hidden="true" /> : null;
};

const techIcons = {
  HTML5: [FaHtml5, "#e34f26"],
  CSS3: [FaCss3Alt, "#2965f1"],
  JavaScript: [FaJs, "#f7df1e"],
  React: [FaReact, "#61dafb"],
  "Tailwind CSS": [SiTailwindcss, "#38bdf8"],
  "REST APIs": [TbApi, "#4fa9ae"],
  "Git & GitHub": [FaGitAlt, "#f05032"],
  "Responsive Design": [LuMonitorSmartphone, "#ff5c8a"],
  Deployment: [FaRocket, "#6b1f2e"],
};

export const TechIcon = ({ name, className = "w-6 h-6" }) => {
  const entry = techIcons[name];
  if (!entry) return null;
  const [Icon, color] = entry;
  return <Icon className={className} style={{ color }} aria-hidden="true" />;
};
