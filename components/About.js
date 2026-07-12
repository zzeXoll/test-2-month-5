import React from 'react';
import { useNavigate } from 'react-router-dom';
// Импортируем ваш SVG-файл как обычную картинку
import heroIllustration from './image/kartinka.svg';

function About() {
  const navigate = useNavigate();
  return (
    <div className="about-page">
      <div className="hero-section">
        <div className="hero-text">
          <p>Наше приложение помогает организовать задачи, следить за прогрессом и достигать целей каждый день — легко, удобно и без лишнего хаоса.</p>
          <button className="go-tasks-btn" onClick={() => navigate('/')}>Перейти к задачам</button>
        </div>
        
        {}
        <div className="hero-image-mock">
          <img src={heroIllustration} alt="Планирование задач" style={{ width: '100%', height: 'auto' }} />
        </div>
      </div>
      
      <div className="values-section">
        <h2>Наши ценности</h2>
        <p className="subtitle">Коротко и ясно о том, что делает наше приложение удобным и незаменимым.</p>
        <div className="values-grid">
          <div className="value-item"><h3>01. Просто и эффективно</h3><p>Удобство и мощный функционал.</p></div>
          <div className="value-item"><h3>02. Умный трекинг</h3><p>Система отслеживания прогресса.</p></div>
          <div className="value-item"><h3>03. Современный дизайн</h3><p>Интерфейс приятно смотрится.</p></div>
          <div className="value-item"><h3>04. Персональные настройки</h3><p>Гибкие категории и напоминания.</p></div>
        </div>
      </div>
    </div>
  );
}

export default About;
