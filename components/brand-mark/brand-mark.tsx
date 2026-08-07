import type { ReactElement } from "react";

type BrandMarkProps = {
  line1: string;
  line2: string;
  className?: string;
  line1Id?: string;
  line2Id?: string;
};

export const BrandMark = ({
  line1,
  line2,
  className = "",
  line1Id,
  line2Id,
}: BrandMarkProps): ReactElement => (
  <span className={`brand-mark ${className}`.trim()}>
    <span className="brand-schorr" id={line1Id}>
      {line1}
    </span>
    <span className="brand-shine" id={line2Id}>
      {line2}
    </span>
  </span>
);
