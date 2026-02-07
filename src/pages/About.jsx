import React from 'react';
import { useNavigate } from 'react-router-dom';
import Aboutimg from '../img/pic.png';

export default function About() {
  const navigate = useNavigate();
  return (
    <div className="about-page">
      <div className="promo-block">
        <div>
          <p className="promo-block__description">Наше приложение помогает организовать задачи, следить за прогрессом и достигать целей каждый день — легко, удобно и без лишнего хаоса.</p>
          <button className="promo-block__cta-btn" onClick={() => navigate('/')}>перейти к задачам</button>
        </div>
        <div className="promo-block__media">
          <img className="promo-block__img" src={Aboutimg} alt="about" />
        </div>
      </div>

      <div className="values-section">
        <h2 className="values-section__title">Наши ценности</h2>
        <div className="features-grid">
          {[
            {n: '01.', t: 'Просто и эффективно', d: 'Наше приложение объединяет удобство и мощный функционал.'},
            {n: '02.', t: 'Умный трекинг', d: 'Система отслеживания помогает видеть прогресс каждый день.'},
            {n: '03.', t: 'Современный дизайн', d: 'Интерфейс, который идеально смотрится на любом устройстве.'},
            {n: '04.', t: 'Персональные настройки', d: 'Гибкие категории под ваши индивидуальные нужды.'}
          ].map(v => (
            <div key={v.n} className="feature-card">
              <div className="feature-card__number">{v.n}</div>
              <div className="feature-card__title">{v.t}</div>
              <p className="feature-card__text">{v.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}