import Image from "next/image";

interface WhatsAppIconProps {
  className?: string;
}

export function WhatsAppIcon({ className = "h-4 w-4" }: WhatsAppIconProps) {
  return (
    <Image
      src="/images/whatsapp-icon.png"
      alt=""
      aria-hidden="true"
      width={24}
      height={24}
      unoptimized
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
