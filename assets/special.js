// src/pages/Specialization.jsx
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Specialization = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init();
  }, []);

  const specializations = [
    { id: 1, src: "https://inodaya.in/assets/ofc16-V51JUgaJ.jpeg", link: "#" },
    { id: 2, src: "https://inodaya.in/assets/selfie2-C7Mr48fn.jpeg", link: "#" },
    { id: 3, src: "https://inodaya.in/assets/ofc1-DUadA__c.jpeg", link: "#" },
    { id: 4, src: "https://inodaya.in/assets/ofc2-hJA1IDn3.jpeg", link: "#" },
    { id: 5, src: "https://inodaya.in/assets/ofc3-BrqqgiT_.jpeg", link: "#" },
    { id: 6, src: "https://inodaya.in/assets/ofc4-wyg-K1Tj.jpeg", link: "#" },
    { id: 7, src: "https://inodaya.in/assets/ofc5-DK2dDhJm.jpeg", link: "#" },
    { id: 8, src: "https://inodaya.in/assets/ofc6-DyIqNgrk.jpeg", link: "#" },
    { id: 9, src: "https://inodaya.in/assets/ofc7-DFtGBMYC.jpeg", link: "#" },
    { id: 10, src: "https://inodaya.in/assets/ofc8-ZnPUytEa.jpeg", link: "#" },
    { id: 11, src: "https://inodaya.in/assets/ofc9-COZ48ZqF.jpeg", link: "#" },
    { id: 12, src: "https://inodaya.in/assets/ofc10-Dd8oG4FL.jpeg", link: "#" },
    { id: 13, src: "https://inodaya.in/assets/ofc11-B8XbaZL9.jpeg", link: "#" },
    { id: 14, src: "https://inodaya.in/assets/ofc12-BGcbKJAs.jpeg", link: "#" },
    { id: 15, src: "https://inodaya.in/assets/ofc13-CwzvNazI.jpeg", link: "#" },
    { id: 16, src: "https://inodaya.in/assets/ofc14-Cv-jnlY9.jpeg", link: "#" },
    { id: 17, src: "https://inodaya.in/assets/ofc15-DM5wt7d8.jpeg", link: "#" },
    { id: 18, src: "https://inodaya.in/assets/ofc16-V51JUgaJ.jpeg", link: "#" },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-12 lg:px-5 flex flex-col items-start gap-10 xl:gap-14">
        
        {/* Title Section */}
        <div className="flex flex-col gap-5" data-aos="fade-up">
          <div className="space-y-4">
            <span className="rounded-lg bg-blue-100 dark:bg-gray-900 px-4 py-2 text-xl font-semibold tracking-wide text-blue-600 dark:text-gray-100">
              Specialization
            </span>
            <h1 className="text-3xl font-semibold text-blue-600 dark:text-gray-200 md:text-4xl xl:text-5xl leading-relaxed text-center">
              Explore Our Expertise: Tailored Specializations for You
            </h1>
          </div>
          <p className="text-gray-700 dark:text-gray-300 text-base">
            Our specialized services are designed to address unique requirements across diverse fields, ensuring innovation and excellence.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-16 sm:items-stretch">
          {specializations.map((item) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block transform transition hover:scale-105"
              data-aos="zoom-in"
            >
              <img
                src={item.src}
                alt={`Specialization ${item.id}`}
                className="rounded-xl shadow-lg w-full h-64 object-cover"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialization;
