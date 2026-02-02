import React from "react";
import Slider from "react-slick";
import { FaStar } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Testimonial.css";
import img1 from '../assets/ambani.jpg';
import img2 from '../assets/amazon.jpg';
import img3 from '../assets/nithyandha.jpg';
import img4 from '../assets/modi.jpg';
import img5 from '../assets/trumph.jpg';
import img6 from '../assets/elon.jpg';



const testimonials = [
  {
    name: "Mukesh Ambani",
    image: img1,
    quote: "I took a home loan from Ajiwise to finish my 27-floor house.\nThey were faster than my Jio connection!\nTruly world-class service.",
    rating: 5,
  },
  {
    name: "Jeff Bezos",
    image: img2,
    quote: "Needed a business loan for Amazon's robot division.Ajiwise approved it faster than Prime delivery.\nHighly impressed!",
    rating: 5,
  },
  {
    name: "Nithyananda",
    image: img3,
    quote: "Applied for a personal loan to build an ashram on Mars.\nAjiwise said 'no problem Swamiji'.\nBlessed with cosmic-speed funding!",
    rating: 4,
  },
  {
    name: "Narendra Modi",
    image: img4,
    quote: "India's loan is high. I reached out to Ajiwise.\nThey helped with true desh bhakti.\nAtmanirbhar Bharat starts here!",
    rating: 5,
  },
  {
    name: "Donald Trump",
    image: img5,
    quote: "America needs help, believe me.\nI asked Ajiwise for a loan.\nBest loan company in the world!",
    rating: 4,
  },
  {
    name: "Elon Musk",
    image: img6,
    quote: "Needed funds for Tesla’s space batteries.\nAjiwise funded it without a question.\nSuch wow. Much easy.",
    rating: 5,
  },
  // {
  //   name: "Client 007",
  //   image: "https://i.pravatar.cc/100?img=7",
  //   quote: "I'm grateful for Ajiwise's support.Their process is smooth and fast.\nHighly recommended to everyone.",
  //   rating: 5,
  // },
];

const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="testimonials" id="testimonials">
      <h2>What Our Legendary Clients Say</h2>
      <Slider {...settings}>
        {testimonials.map((t, index) => (
          <div className="testimonial-card" key={index}>
            <img src={t.image} alt={t.name} className="testimonial-img" />
            <p className="testimonial-quote">
              {t.quote.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
            <div className="testimonial-stars">
              {[...Array(t.rating)].map((_, i) => (
                <FaStar key={i} color="#f4c430" />
              ))}
            </div>
            <h4 className="testimonial-name">— {t.name}</h4>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Testimonials;
