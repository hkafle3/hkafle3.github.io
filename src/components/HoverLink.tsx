// Text that rolls up to a copy of itself on hover.
const HoverLink = ({ text }: { text: string }) => (
  <span className="hover-link">
    <span className="hover-in">
      {text}
      <span aria-hidden="true">{text}</span>
    </span>
  </span>
);

export default HoverLink;
