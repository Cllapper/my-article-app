import React from 'react';

const Article = ({
  title,
  author,
  text,
  date,
  fontStyles,
  backgroundStyles,
  image,
  layout
}) => {
  const articleStyle = {
    fontFamily: fontStyles.fontFamily || 'sans-serif',
    color: fontStyles.color || '#333',
    fontSize: fontStyles.fontSize || '16px',
    display: 'flex',
    flexDirection: layout.imagePosition === 'right' ? 'row-reverse' : 'row',
    alignItems: 'flex-start',
    gap: '20px'
  };

  const contentStyle = {
    flex: 1
  };

  const titleStyle = {
    backgroundColor: backgroundStyles.title || 'transparent',
    textAlign: layout.titleAlignment || 'left'
  };

  const authorStyle = {
    backgroundColor: backgroundStyles.author || 'transparent'
  };

  const textStyle = {
    backgroundColor: backgroundStyles.text || 'transparent'
  };

  const dateStyle = {
    backgroundColor: backgroundStyles.date || 'transparent'
  };

  const imageStyle = {
    flex: '0 0 200px',
    maxWidth: '200px'
  };

  return (
    <article style={articleStyle}>
      {image && <img src={image} alt={title} style={imageStyle} />}
      <div style={contentStyle}>
        <h2 style={titleStyle}>{title}</h2>
        <p style={authorStyle}><strong>Автор:</strong> {author}</p>
        <p style={textStyle}>{text}</p>
        <p style={dateStyle}><em>Дата публікації: {date}</em></p>
      </div>
    </article>
  );
};

export default Article;
