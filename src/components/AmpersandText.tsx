import { Fragment } from "react";

interface AmpersandTextProps {
  text: string;
}

function AmpersandText({ text }: AmpersandTextProps) {
  return (
    <>
      {text.split("&").map((part, index) => (
        <Fragment key={index}>
          {index > 0 && <span className="font-sans">&amp;</span>}
          {part}
        </Fragment>
      ))}
    </>
  );
}

export default AmpersandText;
