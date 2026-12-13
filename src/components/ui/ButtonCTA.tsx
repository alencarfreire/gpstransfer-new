import React from "react";

const WHATSAPP_NUMBER = "5573998344769";
const DEFAULT_WHATSAPP_MESSAGE =
  "Olá, vim pelo site, gostaria de agendar um transfer privativo...";

export interface ButtonCTAProps {
  text: string;
  href?: string;
  ctaLocation?: string;
  destination?: string;
  message?: string;
}

export function buildWhatsAppHref(message?: string, destination?: string) {
  const finalMessage =
    message ??
    (destination
      ? `Olá, vim pelo site e gostaria de um orçamento de transfer privativo para ${destination}.`
      : DEFAULT_WHATSAPP_MESSAGE);

  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    finalMessage
  )}`;
}

export default function ButtonCTA({
  text,
  href,
  ctaLocation,
  destination,
  message,
}: ButtonCTAProps) {
  const resolvedHref = href ?? buildWhatsAppHref(message, destination);

  return (
    <div className="flex flex-col max-lg:items-center gap-2">
      <div className="flex">
        <a
          href={resolvedHref}
          className="animate-pulse-colors bg-green-600 text-white px-[18px] py-[14px] rounded-full font-semibold text-button-1 flex items-center gap-4 cursor-pointer group border-4 border-green-900 whitespace-nowrap"
          target="_blank"
          rel="noopener noreferrer"
          data-cta-channel="whatsapp"
          data-cta-location={ctaLocation}
          data-destination={destination}
        >
          {text}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="group-hover:translate-x-1 transition-all duration-300"
            aria-hidden="true"
          >
            <path
              d="M16 19C16 18.258 16.733 17.15 17.475 16.22C18.429 15.02 19.569 13.973 20.876 13.174C21.856 12.575 23.044 12 24 12M24 12C23.044 12 21.855 11.425 20.876 10.826C19.569 10.026 18.429 8.979 17.475 7.781C16.733 6.85 16 5.74 16 5M24 12H0"
              stroke="white"
            />
          </svg>
        </a>
      </div>
      <p className="text-[10px]">
        Você será encaminhado(a) para o nosso{" "}
        <span className="font-bold text-green-700">WhatsApp</span>.
      </p>
    </div>
  );
}
