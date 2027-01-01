"use client";

import { useState } from "react";
import { MemoCard } from "./MemoCard";
import { AddMemo } from "./AddMemo";
import { MemoEditor } from "./MemoEditor";
export function MemoContent() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>();
  console.log(selectedIndex);
  return (
    <div>
      <div className="mx-4 my-2 flex justify-center rounded-[5px] bg-[#FDEDED] p-2">
        <h1 className="text-[24px] font-bold text-[#FFA6B5]">
          Selasa, 20 Mei 2026
        </h1>
      </div>
      {/* Memo Cards */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-4 md:grid-cols-3">
        <MemoCard onClick={() => setSelectedIndex(1)} />
        <MemoCard />
        <MemoCard />
        <AddMemo />
      </div>
      {selectedIndex && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#ffffff3d] backdrop-blur-xs`}
          onClick={() => setSelectedIndex(null)}
        >
          <MemoEditor />
        </div>
      )}
    </div>
  );
}
