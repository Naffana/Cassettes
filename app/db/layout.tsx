import Sidebar from "../ui/sidebar";


export default function DBLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
    <div className="flex h-screen flex-col justify-start">
      <div className="mx-5 mb-20 2xl:mb-30">
        <Sidebar/>
      </div>
      <div className="p-6">{children}</div>
    </div>
    
    </>
  );
}