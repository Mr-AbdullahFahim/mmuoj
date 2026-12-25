import type { SVGProps } from "react";

function Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props} />
  );
}
export const DownloadIcon = () => <Icon><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 20h16" /></Icon>;
export const BikeIcon = () => <Icon><circle cx="5.5" cy="17" r="3.5" /><circle cx="18.5" cy="17" r="3.5" /><path d="M5.5 17 9 9h7l2.500 8M9 9l4 8h-7.500M14 6h3l-1 3" /></Icon>;
export const CheckIcon = () => <Icon><path d="m4 12.500 5 5L20 6.500" /></Icon>;
export const MailIcon = () => <Icon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icon>;
export const UpIcon = () => <Icon><path d="M12 19V5m-6 6 6-6 6 6" /></Icon>;
