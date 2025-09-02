import Link from "next/link";
import InputSearch from "./InputSearch";

const Navbar = () => {
  return (
    <header className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600">
      <div className=" flex flex-col md:flex-row md:items-center md:justify-between p-4 gap-2">
        <Link href="/" className="font-sans font-bold text-cyan-400 text-3xl ">
          LAB ANIME
        </Link>
        <InputSearch />
      </div>
    </header>
  );
};

export default Navbar;
