import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import arrowIcon from '../img/filled.svg';

export default function TaskManager({ tasks, setTasks, deleteTask }) {
  const [form, setForm] = useState({ title: '', desc: '', priority: '' });
  const [showFilters, setShowFilters] = useState(false);
  const [currentFilter, setCurrentFilter] = useState('Все');

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'High') return task.priority === 'high';
    if (currentFilter === 'Middle') return task.priority === 'middle';
    if (currentFilter === 'Normal') return task.priority === 'normal';
    return true;
  });

  const addTask = () => {
    if (!form.title || !form.desc || !form.priority) return;
    const newTask = {
      id: Date.now(),
      title: form.title,
      description: form.desc,
      priority: form.priority
    };
    setTasks([...tasks, newTask]);
    setForm({ title: '', desc: '', priority: '' });
  };

  return (
    <div className="task-manager">
      <div className="task-header-row">
        <h1 className="task-header__title">Задачи</h1>

        <div className="filter-wrapper">
          <button
            className="filter-trigger"
            onClick={() => setShowFilters(!showFilters)}
          >
            Фильтры
            <img src={arrowIcon} alt="arrow" />
          </button>

          {showFilters && (
            <div className="filter-dropdown">
              <div className="filter-item" onClick={() => { setCurrentFilter('Все'); setShowFilters(false); }}>Все</div>
              <hr className="filter-divider" />
              <div className="filter-item" onClick={() => { setCurrentFilter('High'); setShowFilters(false); }}>High</div>
              <hr className="filter-divider" />
              <div className="filter-item" onClick={() => { setCurrentFilter('Middle'); setShowFilters(false); }}>Middle</div>
              <hr className="filter-divider" />
              <div className="filter-item" onClick={() => { setCurrentFilter('Normal'); setShowFilters(false); }}>Normal</div>
            </div>
          )}
        </div>
      </div>

      <div className="task-list">
        {filteredTasks.map(task => (
          <div key={task.id} className="task-item">
            <div className="task-item__badge-row">
              <span className={`task-badge task-badge--${task.priority}`}>
                {task.priority}
              </span>
            </div>

            <h3 className="task-item__title">№{task.id} {task.title}</h3>
            <p className="task-item__description">{task.description}</p>

            <div className="task-item__actions">
              <Link to={`/open/${task.id}`} className="action-btn">Открыть</Link>
              <Link to={`/edit/${task.id}`} className="action-btn">Изменить</Link>
              <button className="action-btn" onClick={() => deleteTask(task.id)}>Удалить</button>
            </div>
          </div>
        ))}
      </div>

  
      <div className="task-form">
        <h2 style={{ color: '#0475ff', marginBottom: '20px' }}>Форма добавления</h2>

        <div className="task-form__fields" style={{ display: 'flex', gap: '20px' }}>
          <div className="form-control">
            <input
              className="input-field"
              placeholder="Название"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
            />
            {!form.title && <span className="error-message">*Укажите название</span>}
          </div>

          <div className="form-control">
            <input
              className="input-field"
              placeholder="Описание"
              value={form.desc}
              onChange={e => setForm({ ...form, desc: e.target.value })}
            />
            {!form.desc && <span className="error-message">*Укажите описание</span>}
          </div>

          <div className="form-control">
            <div className="priority-selector__group" style={{ border: '1px solid black', borderRadius: '30px', padding: '5px 10px' }}>
              <button
                className="priority-normal"
                onClick={() => setForm({ ...form, priority: 'normal' })}
                style={{ backgroundColor: form.priority === 'normal' ? '#00d333' : '#ccc' }}
              >
                Normal
              </button>
              <button
                className="priority-middle"
                onClick={() => setForm({ ...form, priority: 'middle' })}
                style={{ backgroundColor: form.priority === 'middle' ? '#ffc107' : '#ccc', color: form.priority === 'middle' ? '#000' : '#fff' }}
              >
                Middle
              </button>
              <button
                className="priority-high"
                onClick={() => setForm({ ...form, priority: 'high' })}
                style={{ backgroundColor: form.priority === 'high' ? '#ff0000' : '#ccc' }}
              >
                High
              </button>
            </div>
            {!form.priority && <span className="error-message">*Укажите приоритет</span>}
          </div>
        </div>

        <div className="task-form__footer">
          <button
            className="btn-submit"
            onClick={addTask}
            disabled={!form.title || !form.desc || !form.priority}
          >
            Создать задачу
          </button>
        </div>
      </div>
    </div>
  );
}