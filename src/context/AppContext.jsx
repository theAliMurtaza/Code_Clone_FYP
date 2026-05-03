import { createContext, useContext, useState } from 'react';
import { mockProjects, mockClonePairs } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user] = useState({ name: 'Ali Murtaza', email: 'alimurtaza9468369@gmail.com', plan: 'Pro' });
  const [projects, setProjects] = useState(mockProjects);
  const [clonePairs] = useState(mockClonePairs);
  const [activeProject, setActiveProject] = useState(null);
  const [threshold, setThreshold] = useState(0.80);
  const [notifications, setNotifications] = useState([
    { id: 1, msg: 'Banking API analysis is 62% complete', type: 'info', time: '2m ago' },
    { id: 2, msg: 'E-Commerce Backend analysis completed', type: 'success', time: '1h ago' },
  ]);

  const deleteProject = (id) => setProjects(p => p.filter(x => x.id !== id));

  const addNotification = (msg, type = 'info') => {
    const n = { id: Date.now(), msg, type, time: 'just now' };
    setNotifications(prev => [n, ...prev.slice(0, 9)]);
  };

  return (
    <AppContext.Provider value={{
      user, projects, setProjects, clonePairs,
      activeProject, setActiveProject,
      threshold, setThreshold,
      notifications, addNotification,
      deleteProject,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
