import "./globals.css";

export const metadata = {
  title: "Hasnain Tahir — MERN Stack Developer",
  description:
    "Portfolio of Hasnain Tahir, a MERN stack developer building fast, animated web experiences with React, Next.js, Node.js, Express and MongoDB.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
