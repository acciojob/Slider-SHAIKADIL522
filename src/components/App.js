
import React, { useState, useEffect } from "react";
import "./../styles/App.css";

const reviews = [
  {
    id: 1,
    image:
      "https://res.cloudinary.com/diqqf3eq2/image/upload/v1595959131/person-2_ipcjws.jpg",
    name: "maria ferguson",
    title: "office manager",
    quote:
      "Fingerstache umami squid, kinfolk subway tile selvage tumblr man braid viral kombucha gentrify fanny pack raclette pok pok mustache.",
  },
  {
    id: 2,
    image:
      "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883417/person-3_ipa0mj.jpg",
    name: "john doe",
    title: "regular guy",
    quote:
      "Gastropub sustainable tousled prism occupy. Viral XOXO roof party brunch actually, chambray listicle microdosing put a bird on it paleo subway tile squid umami.",
  },
  {
    id: 3,
    image:
      "https://res.cloudinary.com/diqqf3eq2/image/upload/v1595959121/person-1_aufeoq.jpg",
    name: "peter smith",
    title: "product designer",
    quote:
      "Drinking vinegar polaroid street art echo park, actually semiotics next level butcher master cleanse hammock flexitarian ethical paleo.",
  },
  {
    id: 4,
    image:
      "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883334/person-1_rfzshl.jpg",
    name: "susan andersen",
    title: "the boss",
    quote:
      "Marfa af yr 3 wolf moon kogi, readymade distillery asymmetrical seitan kale chips fingerstache cloud bread mustache twee messenger bag. ",
  },
];

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Move to next review
  const nextReview = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % reviews.length
    );
  };

  // Move to previous review
  const prevReview = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + reviews.length) % reviews.length
    );
  };

  // Automatic slider every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextReview();
    }, 3000);

    // Cleanup interval
    return () => clearInterval(interval);
  }, []);

  const currentReview = reviews[currentIndex];

  return (
    <div>
      <h1 id="review-heading">Reviews</h1>

      <div id="review-container">

        <img
          id={`person-${currentIndex}-image`}
          src={currentReview.image}
          alt={currentReview.name}
        />

        <h2 id={`person-${currentIndex}`}>
          {currentReview.name}
        </h2>

        <h4>{currentReview.title}</h4>

        <p>{currentReview.quote}</p>

        <div>
          <button
            className="prev"
            onClick={prevReview}
          >
            Previous
          </button>

          <button
            className="next"
            onClick={nextReview}
          >
            Next
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;

