import Ura, { navigate } from "ura";

export default function Link(props, children) {
  const href = props.href;
  const external = href.startsWith("http") || href.startsWith("#") || href.includes("#");
  return (
    <a
      href={href}
      className={props.className}
      aria-current={props.current}
      aria-label={props.label}
      title={props.label}
      onclick={(event) => {
        if (external || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(href);
      }}
    >
      {children}
    </a>
  );
}
