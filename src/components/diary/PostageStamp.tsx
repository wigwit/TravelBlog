type PostageStampProps = {
  children: React.ReactNode;
  className?: string;
};

/** 邮票 — date / postmark style label */
export function PostageStamp({ children, className = "" }: PostageStampProps) {
  return (
    <span className={`postage-stamp ${className}`.trim()}>
      <span className="postage-stamp__edge" aria-hidden />
      <span className="postage-stamp__body">{children}</span>
    </span>
  );
}
