import React from 'react';
import './QuotePage.css';

const QuotePage = () => {
  const quotes = [
    { text: "It's amazing how pervasive food is. Every second commercial is for food. Every second TV episode takes place around a meal. In the city, you can't go ten feet without seeing or smelling a restaurant. There are 20 foot high hamburgers up on billboards. I am acutely aware of food, and its omnipresence is astounding.", author: "Adam Scott" },
    { text: "Eat breakfast like a king, lunch like a prince, and dinner like a pauper.", author: "Adelle Davis" },
    { text: "We are indeed much more than what we eat, but what we eat can nevertheless help us to be much more than what we are.", author: "Adelle Davis" },
    { text: "Nothing will benefit human health and increase the chances for survival of life on Earth as much as the evolution to a vegetarian diet.", author: "Albert Einstein" },
    { text: "Eating is always a decision, nobody forces your hand to pick up food and put it into your mouth.", author: "Alice May Brock" },
    { text: "Fat is a barrier, a bellicose statement to others that, to some, justifies hostility in kind. Fat is not merely viewed as another type of tissue, but as a diagnostic sign, a personal statement, and a measure of personality.", author: "Anthelme Brillat-Savarin" },
    { text: "The only way fat people can gain some acceptance and forgiveness for their crime of overeating is to at least try, or look like they are trying, to lose weight.", author: "Calvin Trillin" },
    { text: "Tomatoes and oregano make it Italian; wine and tarragon make it French. Sour cream makes it Russian; lemon and cinnamon make it Greek. Soy sauce makes it Chinese; garlic makes it good.", author: "Calvin Trillin" },
    { text: "Tell me what you eat, and I will tell you what you are.", author: "Anthelme Brillat-Savarin" },
    { text: "Health food makes me sick.", author: "Cyra McFadden" },
    { text: "The most remarkable thing about my mother is that for thirty years she served the family nothing but leftovers. The original meal has never been found.", author: "Calvin Trillin" },
    { text: "I no longer prepare food or drink with more than one ingredient.", author: "Cyra McFadden" },
    { text: "Eating is really one of your indoor sports. You play three times a day, and it's well worth while to make the game as pleasant as possible.", author: "Eike von Repkow" },
    { text: "My ability to tolerate shame, to compartmentalize it, to swallow it, increased right along with my belt size. it came with the territory of being heavy.", author: "Epictetus" },
    { text: "The people who can most successfully lose weight and maintain a healthy life style are foodies.", author: "Fran Lebowitz" },
    { text: "He who comes first, eats first. [Familiar as: First come first served.]", author: "G. K. Chesterton" },
    { text: "Bear in mind that you should conduct yourself in life as at a feast.", author: "Epictetus" },
    { text: "Preach not to others what they should eat, but eat as becomes you, and be silent.", author: "Epictetus" },
    { text: "I have never cared much for fish - it floats in the belly as much as in the pond.", author: "George Dennison Prentice" },
    { text: "If the divine creator has taken pains to give us delicious and exquisite things to eat, the least we can do is prepare them well and serve them with ceremony.", author: "George Bernard Shaw" },
    { text: "Food is an important part of a balanced diet.", author: "Fran Lebowitz" },
    { text: "My favourite animal is steak.", author: "Fran Lebowitz" },
    { text: "Music with dinner is an insult both to the cook and the violinist.", author: "G. K. Chesterton" },
    { text: "We don't get fat because we overeat; we overeat because we're getting fat.", author: "Geoffrey Neighor" },
    { text: "Good food ends with good talk.", author: "Geoffrey Neighor" },
    { text: "There is no love sincerer than the love of food.", author: "George Bernard Shaw" },
    { text: "What some call health if purchased by perpetual anxiety about diet, isn't much better than tedious disease.", author: "George Bernard Shaw" },
    { text: "It's important to begin a search on a full stomach.", author: "Henry Bromel" },
    { text: "If more of us valued food and cheer and song above hoarded gold, it would be a merrier world.", author: "J. R. R. Tolkien" }
  ];

  return (
    <div className="quote-container">
      {quotes.map((item, index) => (
        <div key={index} className="quote-card">
          <p className="quote-text">{item.text}</p>
          <span className="quote-author">{item.author}</span>
        </div>
      ))}
    </div>
  );
};

export default QuotePage;