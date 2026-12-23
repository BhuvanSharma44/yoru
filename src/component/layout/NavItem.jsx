import { Link } from "react-router-dom";

export default function NavItem({ number = "", href, children }) {
  return (
    <li>
      <Link to={href} className="hover:text-yoru-accent transition-colors">
        {number && <span className="text-yoru-text-muted mr-1">{number}.</span>}
        {children}
      </Link>
    </li>
  );
}
