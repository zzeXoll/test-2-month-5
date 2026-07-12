import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Безопасный запрос ко всему списку для поиска нужного ID (совместимо со всеми версиями json-server)
    axios.get('http://localhost:3001/tasks')
      .then(res => {
        const foundTask = res.data.find(t => String(t.id) === String(id));
        setTask(foundTask);
        setLoading(false);
      })
      .catch(err => {
        console.error("Ошибка бэкенда при получении задачи:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Загрузка данных из db.json...</div>;
  }

  if (!task) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h3>Задание №{id} не найдено в базе данных!</h3>
        <button className="back-btn" onClick={() => navigate('/')} style={{ marginTop: '15px' }}>◀ Вернуться назад</button>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <button className="back-btn" onClick={() => navigate('/')}>◀ Назад к списку</button>
      
      <div className="detail-card">
        <div className="detail-header">
          <h2>№{task.id} {task.title}</h2>
          <span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
        </div>
        
        <p className="detail-desc">{task.description}</p>
        
        <div className="detail-footer" style={{ display: 'flex', gap: '10px', marginTop: '20px', borderTop: '1px solid #e2e8f0', paddingTop: '15px' }}>
          <button style={{ background: '#ef4444', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>Удалить задание 🗑️</button>
          <button style={{ background: '#f59e0b', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>Редактировать ✏️</button>
        </div>
      </div>
    </div>
  );
}

export default TaskDetail; // Проверяем строгий экспорт
