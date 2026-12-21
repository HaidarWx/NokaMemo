"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsImage } from "react-icons/bs";
import { BiSolidHome, BiLogoInstagramAlt } from "react-icons/bi";
import { FaBook, FaTasks, FaInfoCircle, FaGithubSquare } from "react-icons/fa";
import { MdOutlineHistoryEdu, MdLogin } from "react-icons/md";
export function Footer() {
  return (
    <>
      <footer>
        <div className="flex flex-col gap-10 bg-[#FFA6B5] p-10 md:flex md:flex-row md:justify-around md:gap-0 md:p-15">
          {/* Left */}
          <div className="flex flex-col gap-3 md:w-100">
            {/* Icon */}
            <div className="flex cursor-pointer items-center">
              <div className="relative inline-block">
                <Image
                  src="/images/madoka-icon.gif"
                  width={64}
                  height={64}
                  unoptimized
                  className="absolute -top-4 -left-11 hidden size-14 object-contain object-center md:flex md:size-16"
                  alt="Madoka Icon"
                />
                <h1 className="text-[26px] leading-none font-bold text-white md:text-[36px]">
                  NokaMemo
                  <Image
                    src="/images/flower.png"
                    width={64}
                    height={64}
                    className="absolute -top-1 -right-3 size-5 object-contain object-center"
                    alt="Flower"
                  />
                </h1>
              </div>
            </div>
            {/* Info */}
            {/* Info */}
            <p className="text-left text-[16px] text-white">
              <b>NokaMemo</b> adalah website yang dapat menyimpan semacam diary,
              memo, kalender pribadi dan hal hal lainnya yang bersifat pribadi.
            </p>
            {/* Social Media */}
            <div className="flex gap-1">
              <div className="flex items-center gap-1">
                <BiLogoInstagramAlt className="text-[30px] text-white" />
                <span className="text-[14px] font-medium text-white">
                  @hidarz
                </span>
              </div>
              <a
                href="https://github.com/HaidarWx"
                className="flex items-center gap-1"
              >
                <FaGithubSquare className="text-[30px] text-white" />
                <span className="text-[14px] font-medium text-white">
                  HaidarWx
                </span>
              </a>
            </div>
          </div>
          {/* Right */}
          <div className="flex items-center justify-center md:justify-around">
            <Image
              src="/images/LS.png"
              alt="Ls"
              width={100}
              height={119}
              className="size-24 object-contain object-center md:size-42"
            />
            <Image
              src="/images/x.png"
              alt="x"
              width={33}
              height={66}
              className="size-16 object-contain object-center md:size-16"
            />
            <Image
              src="/images/SP.png"
              alt="Sp"
              width={100}
              height={119}
              className="size-24 object-contain object-center md:size-42"
            />
          </div>
        </div>
      </footer>
    </>
  );
}
