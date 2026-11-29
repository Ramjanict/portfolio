"use client";

import Slider from "react-slick";
import TestimonialCard from "./testimonial/TestimonialCard";

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Dr. Ogedengbe E.O.B.",
    role: "CFD,ENERGHX",
    avatar: "https://energhx.com/images/includes/member1.jpg",
    quote:
      "Hiring Md Ramjan Ali for web development was the best decision we made! Their clean code and intuitive designs significantly improved user experience. Definitely our go-to developer from now on!",
  },
  {
    id: 2,
    name: "Franchys",
    role: "Client, Franchys",
    avatar:
      "https://res.cloudinary.com/sbvsovqw/image/upload/v1791298138/profiles/bzlaog5e4astcpkuepoz.png",
    quote:
      "Md Ramjan Ali is a skilled full-stack developer who transformed our outdated website into a modern, responsive, and user-friendly experience. Great communication, attention to detail, and excellent work. Highly recommended!",
  },
  {
    id: 3,
    name: "Dr.yousif.sharaf",
    role: "Project Owner,zyura",
    avatar:
      "https://static.medsynapse.app/resources/hcps/images/345/196707a1-be25-4d54-969c-076e8b5b5b03_25.jpg",
    quote:
      "Md Ramjan Ali delivered excellent work with great professionalism and technical expertise. His dedication and problem-solving skills made the entire development process smooth and efficient. Truly recommended!",
  },
  {
    id: 4,
    name: "Jagbasrai",
    role: "Client, GoAutomateMD",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLAXTGAIUpu4ED7LwiHj_M-qBioP5BRDQ7zTrHPom-3A&s=10",
    quote:
      "Ramjan was great to work with. He understood what I needed, delivered on time, and made the whole process easy. Would definitely work with him again!",
  },
  {
    id: 5,
    name: "Areese",
    role: "Client, GetDontForget ",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPEUczER_pmHflOVAthU7BNc4YxGXl1y6T8icahkSTlw&s",
    quote:
      "Ramjan did a great job bringing our app idea to life. He was easy to work with, understood our needs, and delivered exactly what we were looking for. Really happy with the result!",
  },
];

export default function TestimonialsSlider() {
  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "0px",
    slidesToShow: 3,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
    dots: true,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          centerMode: true,
          centerPadding: "0px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: false,
        },
      },
    ],
  };

  return (
    <div className="w-full py-4 pb-8">
      <Slider {...settings}>
        {TESTIMONIALS.map((item) => (
          <div key={item.id} className="h-full py-2">
            <TestimonialCard item={item} />
          </div>
        ))}
      </Slider>
    </div>
  );
}
