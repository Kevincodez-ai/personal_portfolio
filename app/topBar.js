import Link from "next/link"
export default function TopBar(){
    return(<>
        <div className="navBar">
        <Link href="/home" className="nav">HOME</Link>
        <Link href="/about" className="nav">ABOUT</Link>
        <Link href="/projects" className="nav">PROJECTS</Link>
        <Link href="/contact" className="nav">CONTACT</Link>
        </div>
        
    </>)
}