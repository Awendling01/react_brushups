import { memo } from 'react';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

function Header({ title, subtitle }: HeaderProps) {
  return (
    <header style={{ marginBottom: 16 }}>
      <h1 style={{ margin: 0 }}>{title}</h1>
      {subtitle ? <p style={{ margin: "6px 0 0" }}>{subtitle}</p> : null}
      <hr style={{ marginTop: 12 }} />
    </header>
  );
}

export default memo(Header);