// Centralized semantic theme tokens for Tailwind CSS v4
// Uses CSS custom properties defined on the root element based on data-theme="light" | "dark"

export const themeTokens = `
  [--canvas:#F8FAF9]
  [--surface:#FFFFFF]
  [--surface-secondary:#F0F3F1]
  [--surface-hover:#E8EDE9]
  [--border:#DCE3DE]
  [--border-strong:#C5CFC8]
  [--foreground:#142019]
  [--secondary:#47564D]
  [--muted:#637168]
  [--accent:#087A55]
  [--accent-hover:#066344]
  [--accent-foreground:#FFFFFF]
  [--accent-surface:#E5F4EC]
  [--focus:#087A55]

  data-[theme=dark]:[--canvas:#101312]
  data-[theme=dark]:[--surface:#181D1B]
  data-[theme=dark]:[--surface-secondary:#202723]
  data-[theme=dark]:[--surface-hover:#29322D]
  data-[theme=dark]:[--border:#303A34]
  data-[theme=dark]:[--border-strong:#46534B]
  data-[theme=dark]:[--foreground:#F1F5F2]
  data-[theme=dark]:[--secondary:#B5C0B9]
  data-[theme=dark]:[--muted:#8E9D93]
  data-[theme=dark]:[--accent:#85C9A7]
  data-[theme=dark]:[--accent-hover:#A0DCBD]
  data-[theme=dark]:[--accent-foreground:#101312]
  data-[theme=dark]:[--accent-surface:#1B3528]
  data-[theme=dark]:[--focus:#85C9A7]
`;
