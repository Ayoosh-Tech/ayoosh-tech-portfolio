import * as Fa6 from 'react-icons/fa6';
import { ArrowUpRight } from 'lucide-react';

const iconMap = {
  GitHub: Fa6.FaGithub,
  LinkedIn: Fa6.FaLinkedinIn,
  X: Fa6.FaXTwitter,
};

export default function SocialIcon({ label, size = 16 }) {
  const Icon = iconMap[label];
  if (!Icon) return <ArrowUpRight size={size} aria-hidden="true" />;
  return <Icon size={size} aria-hidden="true" />;
}
