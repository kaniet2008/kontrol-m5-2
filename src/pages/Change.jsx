import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import deleteIcon from '../img/корзина.png';
import saveIcon from '../img/карандаш.png';

export default function Change({ tasks, updateTask, deleteTask }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentTask, setCurrentTask] = useState(null);

  useEffect(() => {
    const found = tasks.find(t => t.id === Number(id));
    setCurrentTask(found ? { ...found } : null);
  }, [id, tasks]);

  if (!currentTask) return <div className="task-page">Задача не найдена</div>;

  return (
    <div className="task-page">
      <button className="task-page__back-btn" onClick={() => navigate(-1)}>
        ‹ Назад
      </button>

      <div className="edit-card">
        <input
          className="edit-title-input"
          value={currentTask.title}
          onChange={e => setCurrentTask({ ...currentTask, title: e.target.value })}
        />

        <textarea
          className="edit-description-textarea"
          value={currentTask.description}
          onChange={e => setCurrentTask({ ...currentTask, description: e.target.value })}
        />

        <div className="edit-card__footer">
          <button className="icon-btn-plain" onClick={() => {
            deleteTask(currentTask.id);
            navigate('/');
          }}>
            <img src={deleteIcon} alt="Удалить" width="24" />
          </button>

          <button className="icon-btn-plain" onClick={() => {
            updateTask(currentTask);
            navigate('/');
          }}>
            <img src={saveIcon} alt="Сохранить" width="24" />
          </button>
        </div>
      </div>
    </div>
  );
}