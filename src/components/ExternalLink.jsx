function ExternalLink({ href, children, className }) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noreferrer"
    >
      {children}
      <span className="visually-hidden"> opens in a new tab</span>
    </a>
  );
}

export default ExternalLink;
