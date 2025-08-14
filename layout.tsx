export const metadata = {
  title: "Debate Club",
  description: "AI-powered debates with Pro, Con, and a fair Moderator",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style>{`
          :root { color-scheme: light; }
          body { font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Inter, Arial; background:#fafafa; color:#111827; }
          .bg-white { background: #fff; }
          .text-neutral-900 { color: #111827; }
          .text-neutral-700 { color: #374151; }
          .text-neutral-600 { color: #4b5563; }
          .rounded-xl { border-radius: 0.75rem; }
          .rounded-lg { border-radius: 0.5rem; }
          .border { border: 1px solid #e5e7eb; }
          .shadow-sm { box-shadow: 0 1px 2px rgba(0,0,0,0.05); }
          .p-4 { padding: 1rem; } .p-6{ padding:1.5rem; }
          .px-3{ padding-left:.75rem; padding-right:.75rem; }
          .px-4{ padding-left:1rem; padding-right:1rem; }
          .py-2{ padding-top:.5rem; padding-bottom:.5rem; }
          .h-40{ height:10rem; } .h-36{ height:9rem; } .h-24{ height:6rem; }
          .w-full{ width:100%; } .w-24{ width:6rem; } .w-32{ width:8rem; }
          .mt-1{ margin-top:.25rem; } .mt-3{ margin-top:.75rem; } .mb-1{ margin-bottom:.25rem; } .mb-2{ margin-bottom:.5rem; }
          .mx-auto{ margin-left:auto; margin-right:auto; }
          .space-y-6 > * + * { margin-top: 1.5rem; }
          .space-y-3 > * + * { margin-top: .75rem; }
          .grid { display:grid; } .gap-4 { gap:1rem; }
          .list-disc { list-style: disc; } .list-decimal { list-style: decimal; }
          .pl-5 { padding-left: 1.25rem; }
          .text-xs{ font-size:.75rem; } .text-sm{ font-size:.875rem; } .text-lg{ font-size:1.125rem; } .text-2xl{ font-size:1.5rem; } .text-3xl{ font-size:1.875rem; }
          .font-medium{ font-weight:500; } .font-semibold{ font-weight:600; } .font-bold{ font-weight:700; }
          .min-h-screen{ min-height: 100vh; }
          .max-w-3xl{ max-width: 48rem; }
          .inline-block{ display:inline-block; }
          .rounded-xl.border input, .rounded-xl.border textarea, input.border, textarea.border, select.border { outline: none; }
          .bg-black{ background:#111827; } .text-white{ color:#fff; } .border-neutral-300{ border-color:#d1d5db; }
          .hover\:bg-neutral-100:hover { background:#f5f5f5; }
          .disabled\:opacity-50:disabled { opacity:.5; }
        `}</style>
      </head>
      <body className="min-h-screen">
        <div className="max-w-3xl mx-auto p-6">{children}</div>
      </body>
    </html>
  );
}
