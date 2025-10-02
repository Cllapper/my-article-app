import React from 'react';
import Article from './Article';
import articleImage from './assets/react.svg';

function App() {
  const articleData = {
    title: 'Знайомство з React і Vite',
    author: 'Іван Франко',
    text: 'Це посібник для початківців з використання React і Vite для створення сучасних веб-додатків.',
    date: '1 жовтня 2025'
  };

  const customFontStyles = {
    fontFamily: 'Georgia, serif',
    color: '#555',
    fontSize: '18px'
  };

  const customBackgroundStyles = {
    title: '#f0f0f0',
    text: '#fafafa'
  };

  const articleLayout = {
    imagePosition: 'right',
    titleAlignment: 'center'
  };

  return (
    <div className="App">
      <Article
        title={articleData.title}
        author={articleData.author}
        text={articleData.text}
        date={articleData.date}
        fontStyles={customFontStyles}
        backgroundStyles={customBackgroundStyles}
        image={articleImage}
        layout={articleLayout}
      />
    </div>
  );
}

export default App;

