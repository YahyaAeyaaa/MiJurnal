import React from "react";

export const highlightMiJurnal = (text) => {
  if (!text) return text;
  const parts = text.split(/(Mi\s?Jurnal)/gi);

  return parts.map((part, i) => {
    if (part.toLowerCase().replace(/\s/g, "") === "mijurnal") {
      if (part.includes(" ")) {
        const [mi, jurnal] = part.split(/\s+/);
        return (
          <span key={i} className="font-bold">
            <span className="text-primary-red">{mi}</span>{" "}
            <span className="text-primary-orange">{jurnal}</span>
          </span>
        );
      } else {
        const mi = part.slice(0, 2);
        const jurnal = part.slice(2);
        return (
          <span key={i} className="font-bold">
            <span className="text-primary-red">{mi}</span>
            <span className="text-primary-orange">{jurnal}</span>
          </span>
        );
      }
    }
    return part;
  });
};
