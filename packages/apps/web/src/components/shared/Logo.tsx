const MARK_PATH =
  "M40.1123 31.998C40.089 31.9593 31.5176 17.7498 21.0029 17.3047L20.5 17.2939C9.77031 17.2943 0.933033 31.9229 0.887695 31.998V0C0.935283 0.0788915 9.77169 14.7038 20.5 14.7041L21.0029 14.6934C31.5037 14.2489 40.0665 0.0760116 40.1123 0V31.998Z";

function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 41 32" fill="none" aria-hidden="true" focusable="false">
      <path d={MARK_PATH} fill="currentColor" />
    </svg>
  );
}

export function BrandLogo() {
  return (
    <span className="brand-logo" aria-label="isplay docs">
      <LogoMark className="brand-logo__mark" />
      <span className="brand-logo__text" aria-hidden="true">
        <span className="brand-logo__letter brand-logo__letter--i">i</span>
        <span className="brand-logo__letter brand-logo__letter--s">s</span>
        <span className="brand-logo__letter brand-logo__letter--p">p</span>
        <span className="brand-logo__letter brand-logo__letter--l">l</span>
        <span className="brand-logo__letter brand-logo__letter--a">a</span>
        <span className="brand-logo__letter brand-logo__letter--y">y</span>
      </span>
    </span>
  );
}
