export const Header = ({
  left,
  center,
  right,
}: {
  left?: React.ReactNode;
  center?: React.ReactNode;
  right?: React.ReactNode;
}) => (
  <div>
    <div className="mg-flex mg-flex-row mg-justify-between mg-items-center mg-px-4 mg-py-2 mg-w-full">
      <div className="mg-flex-1 mg-text-left">{left}</div>
      <div className="mg-flex-1 mg-text-center">{center}</div>
      <div className="mg-flex-1 mg-flex mg-justify-end">{right}</div>
    </div>
    <div className="mg-border-double mg-border-2 mg-border-black"></div>
  </div>
);
