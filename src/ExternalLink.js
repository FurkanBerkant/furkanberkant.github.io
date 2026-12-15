import React from "react";
import {Icon} from "./PortfolioUI";
const ExternalLink = ({href, children, className = "", id, onClick}) => (
  <a
    id={id}
    className={className}
    href={href}
    target="_blank"
    rel="noreferrer noopener"
    onClick={onClick}
  >
    <span>{children}</span>
    <Icon name="arrow" size={16} />
  </a>
);
export default ExternalLink;
