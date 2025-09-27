"use client"
import Footer from "../footer";
import TopBar from "../topBar";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
export default function Home1(){
    const [hovered, setHovered] = useState(false);
    const [showText, setShowText] = useState(false);

    
    return (
        <>
        <TopBar/>
        <Footer/>
        <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(true)}
        style={{ fontSize: "50px", fontWeight: "bold" }}
        >
        KEVIN JAMES
      </h1>
      {hovered && <p style={{fontSize:'40px'}}
      onMouseEnter={() => setShowText(true)}
        onMouseLeave={() => setShowText(false)}
      >I am an AI & Web Developer</p>}
      {showText && <p style={{fontSize:'40px'}}>My vision is to continuously grow as a skilled AI and web developer, creating innovative and impactful digital solutions. I aim to contribute to open-source projects that benefit the community while staying updated with emerging technologies and trends. My goal is to develop user-friendly and accessible web applications, solving real-world problems through AI and automation. I strive to collaborate effectively in diverse and dynamic teams, mentor aspiring developers, and build a personal brand recognized for quality and creativity. Ultimately, I am committed to lifelong learning and professional excellence in everything I pursue.</p>}
    </div>
    <Image src="/image.png" alt="Picture of the author" width={450} height={450} style={{borderRadius:"100%", display: "block", marginLeft: "auto", marginRight: "auto", marginTop: "50px",marginBottom:'100px'}}/>
    <Link href="/about" className="nav" style={{display: "block", textAlign: "center", marginBottom: "100px", fontSize: "30px"}}>Click here to know more about me ----??</Link>
    <h1 style={{textAlign:'center' , marginBottom:'400px'}}>OR</h1>
    <div
  className="navBar2"
  style={{
    width: '300px',
    margin: '0 auto',
    marginTop: '-300px',
    marginBottom: '200px',
    borderRadius: '20px',
    textAlign: 'center',
    padding: '10px',
    backgroundColor: '#6e8efb',
    cursor: 'pointer'
  }}
>
  <a
    href="/Kevin_James_Resume.pdf"
    download="KEVIN_RESUME.pdf"
    className="nav"
    style={{ fontSize: '20px', color: 'white', textDecoration: 'none' }}
  >
    DOWNLOAD MY RESUME !!
  </a>
</div>



    
          </>
  );
}
