import Link from "next/link";
export default function Home() {
  return (
    <>
      <div className="container">
        <h1 className="kevin">KEVIN JAMES - Portfolio</h1>
        <br></br>
      </div>
      <Link href="/home" className="next_1">
        Dive Deep 🧑‍🎓🧑‍🎓
      </Link>
    </>
  );
}
