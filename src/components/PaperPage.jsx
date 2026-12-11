export default function PaperPage({ children, footer }) {
  return (
    <div className="desk">
      <div className="page paper-page">
        <div className="calendar-sheet">
          <div className="calendar-rings" aria-hidden="true">
            <span /><span /><span /><span /><span />
          </div>
          {children}
        </div>
        {footer && <footer className="footer">{footer}</footer>}
      </div>
    </div>
  );
}
