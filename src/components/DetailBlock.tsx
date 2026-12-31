type DetailBlockProps = {
  number: string;
  title: string;
  text: string;
};

export function DetailBlock({ number, title, text }: DetailBlockProps) {
  return (
    <div className="detail-block">
      <span>
        {number} / {title.toUpperCase()}
      </span>
      <p>{text}</p>
    </div>
  );
}
