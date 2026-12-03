import Sidebar from "@/src/components/dashobard/Sidebar";

export default function VaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh bg-[#f5f7f8]">

        <div className="">
            <Sidebar></Sidebar>
        </div>

      <main className="min-w-0 flex-1 px-4 py-8 md:px-8">
        <div className="mx-auto ">{children}</div>
      </main>

      
    </div>
  );
}