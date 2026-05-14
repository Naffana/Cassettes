import Header from "../ui/header";

export default function CassettesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-row justify-between mx-5 items-center h-screen">
    <div className="w-[25%] ">
      <Header/>
    </div>
    <div className="w-[75%] ml-5">{children}</div>
    </div>
  );
}