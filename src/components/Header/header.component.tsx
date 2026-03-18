import React from "react";
import Link from "next/link";
import Image from "next/image";
import TodoDialog from "../TodoDialog/todoDialog.component";

const Header = () => {
  return (
    <header className="flex">
      <nav className="w-full">
        <div className="">
          <div className="flex items-center justify-between ">
            <div className="flex items-center gap-3">
              <span className="text-white text-xl font-bold">
                Grid Designer
              </span>
              <span className="text-white scale-y-150">|</span>
              <TodoDialog />
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="http://github.com/NaveenPantra/bento-box-grid-ux"
                target="__blank"
                className="cursor-pointer"
              >
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-medium transition-all cursor-pointer flex items-center gap-2">
                  <Image
                    src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/github-white-icon.png"
                    alt="GitHub"
                    width={20}
                    height={20}
                    className="inline-block"
                  />
                  Source
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
