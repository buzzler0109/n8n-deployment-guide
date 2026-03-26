import React from 'react';
import { motion } from 'framer-motion';
import { Server, Cloud, Cpu, Terminal, Home, CheckCircle } from 'lucide-react';

const solutions = [
  {
    icon: <Cloud size={20} />,
    name: 'n8n Cloud (Офіційний)',
    cost: '$20–$50+',
    limits: '2,500–10,000 запусків',
    complexity: 'Мінімальна (SaaS)',
    target: 'Для тих, хто не хоче займатися серверами'
  },
  {
    icon: <Server size={20} />,
    name: 'Elestio',
    cost: '$15–$25',
    limits: 'Безліміт',
    complexity: 'Низька (керований VPS)',
    target: 'Оптимальний баланс для малого бізнесу'
  },
  {
    icon: <Terminal size={20} />,
    name: 'Hetzner / DigitalOcean',
    cost: '$5–$15',
    limits: 'Безліміт',
    complexity: 'Висока (VPS + Docker)',
    target: 'Якщо бюджет — головний пріоритет'
  },
  {
    icon: <Cpu size={20} />,
    name: 'Railway / Render',
    cost: '$5–$15+',
    limits: 'Безліміт (pay-per-usage)',
    complexity: 'Середня (PaaS)',
    target: 'Для швидких тестів і легких задач'
  },
  {
    icon: <Home size={20} />,
    name: 'Local NAS (Synology)',
    cost: '$0 / міс',
    limits: 'Безліміт',
    complexity: 'Середня (локальний сервер)',
    target: 'Якщо дані не можна виносити з офісу'
  }
];

function App() {
  return (
    <div className="container">
      <motion.h1 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Варіанти деплою <br /> <span style={{ color: "white" }}>n8n</span> для бізнесу
      </motion.h1>

      <motion.div 
        className="table-wrapper"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <table>
          <thead>
            <tr>
              <th>Рішення</th>
              <th>Вартість/міс</th>
              <th>Ліміти запусків</th>
              <th>Складність</th>
              <th>Кому підходить</th>
            </tr>
          </thead>
          <tbody>
            {solutions.map((s, i) => (
              <motion.tr 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ color: 'var(--orange)' }}>{s.icon}</span>
                    <strong>{s.name}</strong>
                  </div>
                </td>
                <td><span className="badge">{s.cost}</span></td>
                <td>{s.limits}</td>
                <td>{s.complexity}</td>
                <td style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>{s.target}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      <div className="conclusions">
        <motion.div className="card" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <h3>n8n Cloud</h3>
          <p>Найпростіший варіант, але ліміт запусків критичний для проєктів з інтенсивним трафіком. Вартість швидко зростає до $100+/міс.</p>
        </motion.div>
        <motion.div className="card" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
          <h3>Elestio</h3>
          <p>Керований хостинг із фіксованою ціною. Платформа автоматично робить бекапи та оновлення. Системний адміністратор не потрібен.</p>
        </motion.div>
        <motion.div className="card" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <h3>VPS (Hetzner)</h3>
          <p>Найдешевше рішення, але вимагає ручного налаштування безпеки, SSL та моніторингу. Економія $10/міс може коштувати годин техпідтримки.</p>
        </motion.div>
      </div>

      <motion.div 
        className="recommendation"
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        <CheckCircle size={48} style={{ marginBottom: '1rem' }} />
        <h2>РЕКОМЕНДАЦІЯ</h2>
        <p>Для малого бізнесу оптимальним вибором є <strong>Elestio</strong> — фіксована вартість, необмежені запуски та мінімальне обслуговування.</p>
      </motion.div>
    </div>
  );
}

export default App;
