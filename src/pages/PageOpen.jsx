import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function PageOpen({ tasks }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find(t => t.id === Number(id));
  if (!task) return <div className="task-page">Задача не найдена</div>;

  return (
    <div className="task-page">
      <button className="task-page__back-btn" onClick={() => navigate(-1)}>
        ‹ Назад
      </button>

      <div className="task-details__header">
        <h1 className="task-header__title">№{task.id} {task.title}</h1>
        <div className={`task-badge task-badge--${task.priority}`}>
          {task.priority.toUpperCase()}
        </div>
      </div>

      <p className="task-details__description">
        {task.description}
      </p>
    </div>
  );
}