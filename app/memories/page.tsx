import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MemoContent } from "@/components/MemoContent";
export default function MemoPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#FFFF]">
        {/* Per Tanggal */}
        <MemoContent />
      </main>
      <Footer />
    </>
  );
}
