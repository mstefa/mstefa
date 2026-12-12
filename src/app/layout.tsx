export const metadata = {
  title:
    "Matías Stefanutti | Senior Software Engineer — AI Agents, MCP & Process Automation",
  description:
    "Matías Stefanutti — Backend Software Engineer building Go and TypeScript systems, MCP integrations, and practical AI automations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
        <link rel="shortcut icon" href="./favicon.ico" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
