import React, { useState } from "react";
import Plus from "../assets/plus.svg";
import ButtonCTA from "./ui/ButtonCTA";
import { faqData } from "../data/faq";

interface OptimizedImage {
  src: string;
  width: number;
  height: number;
}

interface FAQProps {
  faqImage: OptimizedImage;
}

export default function FAQ({ faqImage }: FAQProps) {
  const [expandedItems, setExpandedItems] = useState<number[]>([0]);

  const toggleItem = (index: number) => {
    setExpandedItems((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <section
      className="mx-auto max-w-[1440px] px-[100px] max-md:px-[20px] flex flex-col items-center mb-20 gap-10 scroll-mt-10"
      id="faq"
    >
      <h2 className="text-title-2 text-center font-bold max-w-[600px] max-md:text-mobile-title-1">
        Ficou com dúvidas? Veja as perguntas frequentes...
      </h2>
      <div className="flex justify-between items-center max-2xl:gap-[100px] gap-[148px] flex-wrap max-md:gap-10 max-xl:justify-center">
        <div className="max-md:w-[300px] w-[400px] max-h-[803px]">
          <img
            src={faqImage.src}
            alt="Dúvidas frequentes sobre transfer privativo em Porto Seguro"
            width={faqImage.width}
            height={faqImage.height}
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
        <div className="max-md:max-w-[400px] max-w-[589px] w-full">
          {faqData.map((item, index) => {
            const isExpanded = expandedItems.includes(index);
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={index} className="border-b-[1px] border-[#EEE]">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    className="w-full p-3 flex justify-between items-center gap-4 text-left cursor-pointer"
                    onClick={() => toggleItem(index)}
                  >
                    <span className="text-subtitle-2 max-w-[487px] font-medium">
                      {item.question}
                    </span>
                    <img
                      src={Plus.src}
                      alt=""
                      aria-hidden="true"
                      className={`w-[24px] h-[24px] shrink-0 transition-transform duration-300 ${
                        isExpanded ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`text-text-1 text-[#454444] overflow-hidden transition-all duration-300 ${
                    isExpanded
                      ? "max-h-[500px] opacity-100 p-3"
                      : "max-h-0 opacity-0 px-3 py-0"
                  }`}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-10 flex justify-center">
        <ButtonCTA text="Agendar Privativo" ctaLocation="faq" />
      </div>
    </section>
  );
}
