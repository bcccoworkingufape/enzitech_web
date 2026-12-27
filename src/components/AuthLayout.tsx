import type { ReactNode } from 'react';
import { AnimatedLogo } from './AnimatedLogo';
import { PartnerLogos } from './PartnerLogos';

export function AuthLayout({
  title,
  description,
  steps,
  children,
  footer,
}: {
  title: string;
  description?: ReactNode;
  steps?: [number, number];
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <div className="auth-brand">
          <AnimatedLogo className="auth-logo" />
        </div>
        <PartnerLogos />
      </aside>
      <main className="auth-main">
        <div className="auth-form">
          <div className="auth-form-head">
            <span className="auth-mobile-logo">
              <AnimatedLogo />
            </span>
            <h1>{title}</h1>
            {description && <p>{description}</p>}
            {steps && (
              <div className="auth-steps" aria-label={`Etapa ${steps[0]} de ${steps[1]}`}>
                {Array.from({ length: steps[1] }, (_, i) => (
                  <span key={i} className={i < steps[0] ? 'on' : ''} />
                ))}
              </div>
            )}
          </div>
          {children}
          {footer && <div className="auth-footer">{footer}</div>}
        </div>
        <small className="auth-version">© {new Date().getFullYear()} Enzitech · v{__APP_VERSION__}</small>
      </main>
    </div>
  );
}
