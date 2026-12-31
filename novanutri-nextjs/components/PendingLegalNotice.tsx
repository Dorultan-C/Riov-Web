"use client";

import { useEffect, useState } from "react";
import { effectiveDateHasArrived } from "@/content/legal-dates";

export default function PendingLegalNotice({ html }: { html: string }) {
  const [visible, setVisible] = useState(() => !effectiveDateHasArrived());

  useEffect(() => {
    setVisible(!effectiveDateHasArrived());
  }, []);

  if (!visible) return null;
  return (
    <div
      className="text-body mb-8 [&_a]:text-accent [&_a]:underline"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
