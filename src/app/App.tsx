import React, { useEffect, useRef, useState } from "react";

import dataInformation from "../features/home/services/dataInformation";

import Education from "../pages/education/Education";
import HomeHeader from "../pages/home/HomeHeader";
import Services from "../pages/services/Services";
import Reference from "../pages/reference/Reference";
//const apiWhatsapp = import.meta.env.VITE_API_API_WHATSAPP;

type LanguageType = typeof dataInformation.english;
type DataInformationType = typeof dataInformation;

import "../styles/App.css";
import "../styles/index.css";
import Loading from "../pages/loading/Loading";
import Certifications from "../pages/certification/Certifications";
import ServicesTwo from "../pages/services/ServicesTwo";
import { trackPageVisit } from "../services/visitTracker";

function App(): JSX.Element {
  const [languageDb, setLanguageDb] =
    useState<DataInformationType>(dataInformation);
  const [language, setLanguage] = useState<LanguageType>(
    dataInformation.english
  );

  const [loading, setloading] = useState(true);

  let selections = document.querySelectorAll("section");
  let navLinks = document.querySelectorAll("header nav a");

  const hasTrackedVisit = useRef(false);

  // const apiWhatsapp = process.env.VITE_API_API_WHATSAPP;

  window.onscroll = () => {
    selections.forEach((sec) => {
      let top = window.scrollY;
      let offset = sec.offsetTop - 150;
      let height = sec.offsetHeight;
      let id = sec.getAttribute("id");

      if (top >= offset && top < offset + height) {
        navLinks.forEach((links) => {
          const activeLink = document.querySelector(
            "header nav a [href*=" + id + "]"
          );
          if (activeLink) {
            activeLink.classList.add("active");
          }
        });
      }
    });
  };

  useEffect(() => {
    setLanguageDb(dataInformation);
    setLanguage(dataInformation.english);

    if (!hasTrackedVisit.current) {
      hasTrackedVisit.current = true;
      void trackPageVisit();
    }

    const timer = setTimeout(() => {
      setloading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  function redirectPageWhatsapp(event: { preventDefault: () => void }) {
    event.preventDefault();
    window.open("https://wa.me/59160012206", "_blank");
    // window.open("https://wa.link/ucwfpv", "_blank");
  }

  function redirectPageLinkedin(event: { preventDefault: () => void }) {
    event.preventDefault();
    window.open(
      "https://www.linkedin.com/in/yesid-alejandro-sacaca-carrasco-656831155/",
      "_blank"
    );
  }
  function redirectPageGitHub(event: { preventDefault: () => void }) {
    event.preventDefault();
    window.open("https://github.com/kennyesid/kennyesid", "_blank");
  }
  function changelenguage(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const ln =
      language.navbar.home == "Inicio"
        ? languageDb.english
        : languageDb.spanish;
    setLanguage(ln);
  }

  function downloadCV(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const cvFile =
      language.language === "Español"
        ? "/cv/CV-YASC.pdf"
        : "/cv/CV-YASC-EN.pdf";

    const link = document.createElement("a");
    link.href = cvFile;
    link.download = language.language === "Español"
      ? "CV-YASC.pdf"
      : "CV-YASC-EN.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  if (loading) {
    return <Loading />;
  } else {
    return (
      <>
        <header className="header">
          <a onClick={(e) => changelenguage(e)} className="logo">
            th4or
            <span className="logoExtencion">.dev</span>
            <a>.{language.language}</a>
            <img src="icon-touch.svg" alt="touch icon" />
            <span
              style={{
                fontSize: "12px",
                fontWeight: "bold",
                position: "absolute",
              }}
            >
              {language.click}
            </span>
          </a>

          <a
            onClick={(e) => downloadCV(e)}
            className="download-cv"
            title={language.downloadCV}
          >
            {/* <i className="bx bx-download"></i> */}
            {language.downloadCV}
          </a>

          <nav className="navbar">
            <a href="#home">{language.navbar.home}</a>
            <a href="#job">{language.navbar.job}</a>
            <a href="#services">{language.navbar.service}</a>
            <a href="#reference">{language.navbar.reference}</a>
          </nav>
        </header>
        <section className="home" id="home">
          <HomeHeader
            language={language}
            redirectPageWhatsapp={redirectPageWhatsapp}
            redirectPageLinkedin={redirectPageLinkedin}
            redirectPageGitHub={redirectPageGitHub}
          />
        </section>
        <section className="education" id="job">
          <Education language={language} />
        </section>
        <section className="services" id="services">
          {/* <Services language={language} /> */}
          <ServicesTwo language={language} />
        </section>
        <section className="certifications" id="certifications">
          <Certifications language={language} />
        </section>
        <section className="testimonials" id="reference">
          <Reference language={language} />
        </section>
      </>
    );
  }
}

export default App;
