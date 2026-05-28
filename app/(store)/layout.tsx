export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <main className="lg:flex lg:h-screen lg:overflow-y-hidden">
        <div className="md:flex-1 md:h-screen md:overflow-y-scrol"></div>
      </main>
    </>
  );
}
