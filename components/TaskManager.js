import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';

const API_URL = 'http://localhost:3001/tasks';

// Схема валидации Yup
const TaskSchema = Yup.object().shape({
  title: Yup.string().required('*Укажите название'),
  description: Yup.string().required('*Укажите описание'),
  priority: Yup.string().required('*Укажите приоритет')
});

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('Все');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error("Ошибка загрузки данных из db.json", err);
    }
  };

  const handleCreateTask = async (values, { resetForm }) => {
    try {
      const res = await axios.post(API_URL, { ...values, id: String(Date.now()) });
      setTasks([...tasks, res.data]);
      resetForm();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Активные') return task.priority !== 'Completed'; // логика условная
    if (filter === 'Выполненные') return task.priority === 'Completed';
    return true;
  });

  return (
    <div className="task-manager-page">
      <div className="title-row">
        <h2>Список задач</h2>
        <div className="dropdown-container">
          <button className="btn-filter" onClick={() => setIsFilterOpen(!isFilterOpen)}>
            Фильтры <span>▼</span>
          </button>
          {isFilterOpen && (
            <div className="dropdown-menu">
              {['Все', 'Активные', 'Выполненные'].map(type => (
                <button key={type} onClick={() => { setFilter(type); setIsFilterOpen(false); }}>{type}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="tasks-grid">
        {filteredTasks.map(task => (
          <div key={task.id} className="task-card">
            <span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
            <h3>№{task.id} {task.title}</h3>
            <p>{task.description}</p>
            <div className="card-actions">
              <button onClick={() => navigate(`/task/${task.id}`)}>Открыть</button>
              <button>Изменить</button>
              <button onClick={() => handleDeleteTask(task.id)}>Удалить</button>
            </div>
          </div>
        ))}
      </div>

      <div className="form-section">
        <h3>Форма добавления</h3>
        <Formik
          initialValues={{ title: '', description: '', priority: '' }}
          validationSchema={TaskSchema}
          onSubmit={handleCreateTask}
        >
          {({ values, setFieldValue }) => (
            <Form className="task-form">
              <div className="form-group">
                <Field name="title" placeholder="Название" className="input-field" />
                <ErrorMessage name="title" component="div" className="error-msg" />
              </div>

              <div className="form-group">
                <Field name="description" placeholder="Описание" className="input-field" />
                <ErrorMessage name="description" component="div" className="error-msg" />
              </div>

              <div className="form-group">
                <div className="priority-selector">
                  <span>Приоритет:</span>
                  {['Normal', 'Middle', 'High'].map(p => (
                    <button
                      key={p}
                      type="button"
                      className={`p-btn ${p.toLowerCase()} ${values.priority === p ? 'active' : ''}`}
                      onClick={() => setFieldValue('priority', p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <ErrorMessage name="priority" component="div" className="error-msg" />
              </div>

              <button type="submit" className="submit-btn">Создать задачу</button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
