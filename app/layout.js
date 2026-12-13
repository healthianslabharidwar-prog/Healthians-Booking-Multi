import "./globals.css";

export const metadata = {
  title: "ब्लड टेस्ट बुकिंग | Healthians Lab Haridwar",
  description: "हरिद्वार में घर बैठे ब्लड टेस्ट बुक करें",
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0f766e" };

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
