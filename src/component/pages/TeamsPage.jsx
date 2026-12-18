import React from "react";
import { useTranslation } from "react-i18next";
import PageTransition from "../PageTransition";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import ProjectsList from "../ProjectsList";
import manik from "../../assets/manik.jpeg";
import kushal from "../../assets/kushal.JPG";
import prabigya from "../../assets/prabigya.jpg";
import nischal from "../../assets/nischal.png";
import saroj from "../../assets/saroj.jpg";
import sisam from "../../assets/SisamUpadhyay.jpg";
import sadikshya from "../../assets/sadikshya.jpg";
import dipesh from "../../assets/dipesh.jpg";
import diwana from "../../assets/diwana.jpg";
import badal from "../../assets/Badal.jpg";

export const teamMembers = [
  {
    id: 1,
    name: "Saroj Sharma",
    image: saroj,
    roleKey: "jmanager",
    testimonialKey: "t1",
    projects: ["Calendar", "Trytec", "QuickFind", "La Entrega", "EMS", "Shift App", "Seiko-EC", "Seinxera Website", "Shift-AI"]
  },
  {
    id: 2,
    name: "Sisam Upadhyay",
    image: sisam,
    roleKey: "jmanager",
    testimonialKey: "t2",
    projects: ["SlackBot", "QuickFind AI Integration", "EMS", "Seiko-EC", "LiteLLM Deployment","Seinxera Website",]
  },
  {
    id: 3,
    name: "Kushal Pandey",
    image: kushal,
    roleKey: "ai",
    testimonialKey: "t3",
    projects: ["Robo AI Voice Chat", "Robo Reception AI Assistant", "Building Navigation", "LiteLLM Deployment", "Shift-AI", "Annotation App","CAD Application"]
  },
  {
    id: 4,
    name: "Nischal Shrestha",
    image: nischal,
    roleKey: "wdev",
    testimonialKey: "t4",
    projects: ["Trytec"]
  },
  {
    id: 5,
    name: "Prabigya Poudel",
    image: prabigya,
    roleKey: "UI",
    testimonialKey: "t5",
    projects: ["EMS","Seiko-EC","QuickFind"]
  },
  {
    id: 6,
    name: "Manik Shrestha",
    image: manik,
    roleKey: "UI",
    testimonialKey: "t6",
    projects: ["EMS","Seiko-EC"]
  },
  {
    id: 7,
    name: "Sadikshya Dhakal",
    image: sadikshya,
    roleKey: "jmanager",
    testimonialKey: "t7",
    projects: ["EMS"]
  },
  {
    id: 8,
    name: "Dipesh Shrestha",
    image: dipesh,
    roleKey: "UI",
    testimonialKey: "t8",
    projects: ["Seiko-EC", "Trytec", "Seinxera Website","EMS"]
  },
  {
    id: 9,
    name: "Diwana Tamang",
    image: diwana,
    roleKey: "annotator",
    testimonialKey: "t9",
    projects: ["Polygon annotation", "Bounding Box annotation", "video editing"]
  },
  {
    id: 10,
    name: "Er. Badal Aryal",
    image: badal,
    roleKey: "ai",
    testimonialKey: "t10",
    projects: ["Annotation App", "SlackBot","CAD Application"]
  },
];

const TeamsPage = () => {
  const { t } = useTranslation();

  return (
    <PageTransition>
      <div className="min-h-auto bg-white py-8 sm:py-12 px-4">
        <div className="max-w-full text-center">
          <div className="w-11/12 mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              {t("teams.title")}
            </h1>
            <p className="text-base sm:text-lg md:text-xl px-2 sm:px-4 text-center text-gray-600 mb-10 sm:mb-12">
              {t("teams.subtitle")}
            </p>
          </div>
          <div className="relative w-11/12 mx-auto px-0 sm:px-8 lg:px-12">
            <button
              type="button"
              aria-label="Previous slide"
              className="team-swiper-prev group absolute left-1 sm:left-0 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-lg backdrop-blur transition duration-200 hover:border-blue-200 hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 sm:h-6 sm:w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="team-swiper-next group absolute right-1 sm:right-0 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-lg backdrop-blur transition duration-200 hover:border-blue-200 hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 sm:h-6 sm:w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <Swiper
              modules={[Pagination, Autoplay, Navigation]}
              spaceBetween={24}
              slidesPerView={1}
              pagination={{ clickable: true }}
              navigation={{ prevEl: ".team-swiper-prev", nextEl: ".team-swiper-next" }}
              grabCursor={true}
              autoplay={{
                delay: 5000,
                pauseOnMouseEnter: true,
                disableOnInteraction: false,
              }}
              breakpoints={{
                0: { slidesPerView: 1, spaceBetween: 20 },
                640: { slidesPerView: 1, spaceBetween: 24 },
                768: { slidesPerView: 2, spaceBetween: 24 },
                1024: { slidesPerView: 2, spaceBetween: 28 },
                1440: { slidesPerView: 3, spaceBetween: 30 }
              }}
              className="w-full bg-white testimonial-swiper"
            >
              {teamMembers.map((member) => (
                <SwiperSlide key={member.id} className="py-10 !h-auto flex">
                  <div className="relative bg-gray-100 border mt-4 border-gray-200 rounded-2xl shadow-sm p-5 sm:p-8 flex flex-col items-center w-full h-full
                                  min-h-105 sm:min-h-115 md:min-h-125 lg:min-h-130">
                    {/* Floating Avatar */}
                    <div className="absolute -top-12 sm:-top-15 left-1/2 transform -translate-x-1/2">
                      <img
                        width={1000}
                        height={1000}
                        src={member.image}
                        alt={member.name}
                        className="w-24 h-24 sm:w-28 sm:h-28 md:w-35 md:h-35 rounded-full object-cover border-4 border-white shadow-lg"
                      />
                    </div>

                    {/* Identity */}
                    <div className="mt-10 sm:mt-12 text-center shrink-0">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                        {member.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-blue-900 font-medium">
                        {t(`teams.roles.${member.roleKey}`)}
                      </p>
                    </div>

                    <hr className="w-full border-gray-300 my-4 sm:mb-6 shrink-0" />

                    {/* Testimonial Text */}
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-justify hyphens-auto min-h-[13rem] sm:min-h-[11rem] md:min-h-[12rem] lg:min-h-[13rem] xl:min-h-[11rem]">
                      {t(`teams.testimonials.${member.testimonialKey}`)}
                    </p>

                    {/* Involved Projects */}
                    <ProjectsList projects={member.projects} t={t} memberId={member.id} className="pt-4 sm:pt-5" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      <style>
        {`
          .testimonial-swiper .swiper-wrapper {
            align-items: stretch;
          }
          .testimonial-swiper .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            background: #93c5fd;
            opacity: 1;
            transition: all 0.2s ease;
          }
          .testimonial-swiper .swiper-pagination-bullet-active {
            width: 24px;
            border-radius: 9999px;
            background: #2563eb;
          }
          .team-swiper-prev.swiper-button-disabled,
          .team-swiper-next.swiper-button-disabled {
            opacity: 0.45;
            cursor: not-allowed;
            pointer-events: none;
          }
        `}
      </style>
    </PageTransition>
  );
};

export default TeamsPage;