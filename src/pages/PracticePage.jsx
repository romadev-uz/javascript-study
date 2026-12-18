/* ================================================================
   JS Start — PracticePage.jsx
   ================================================================ */

import { useState, useEffect } from 'react';
import * as taskService from '../services/taskService.js';
import { useProgress } from '../hooks/useProgress.js';
import PracticeCard from '../components/practice/PracticeCard.jsx';
import FloatingSymbols from '../components/common/FloatingSymbols.jsx';
import './PracticePage.css';

export default function PracticePage() {
  const [tasks, setTasks] = useState([]);
  const { progress } = useProgress();

  useEffect(() => {
    setTasks(taskService.getPublished());
  }, []);

  const completedIds = progress?.completedTasks || [];

  return (
    <main className="practice-page relative">
      <FloatingSymbols calm={true} />
      
      <div className="container relative z-10">
        <header className="page-header text-center mb-3 anim-fade-up">
          <h1 className="text-3xl mb-1">Amaliyot Maydoni</h1>
          <p className="text-muted">Kodni faqat yozibgina o'rganish mumkin.</p>
        </header>

        <div className="practice-list anim-fade-up anim-delay-1">
          {tasks.length === 0 ? (
            <div className="text-center text-muted">Hozircha amaliy vazifalar yo'q.</div>
          ) : (
            tasks.map(task => (
              <PracticeCard 
                key={task.id} 
                task={task} 
                isCompleted={completedIds.includes(task.id)} 
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
}
