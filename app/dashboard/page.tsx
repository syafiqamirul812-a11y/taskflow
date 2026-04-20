'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  created_at: string;
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) { router.push('/login'); return; }
      setUser(data.user);
      fetchTasks(data.user.id);
    });
  }, []);

  async function fetchTasks(userId: string) {
    const { data } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (data) setTasks(data);
    setLoading(false);
  }

  async function addTask() {
    if (!newTask.trim()) return;
    setAdding(true);
    await supabase.from('tasks').insert({
      user_id: user.id,
      title: newTask,
      completed: false,
    });
    setNewTask('');
    await fetchTasks(user.id);
    setAdding(false);
  }

  async function toggleTask(task: Task) {
    await supabase.from('tasks').update({ completed: !task.completed }).eq('id', task.id);
    fetchTasks(user.id);
  }

  async function deleteTask(id: string) {
    await supabase.from('tasks').delete().eq('id', id);
    fetchTasks(user.id);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/');
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const activeCount = tasks.filter(t => !t.completed).length;
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen bg-[#f5f4f0] text-[#1a1a1a] flex">

      {/* ---- SIDEBAR ---- */}
      <aside className="w-64 bg-[#1a1a1a] text-white flex flex-col min-h-screen fixed left-0 top-0 bottom-0">

        {/* Logo */}
        <div className="px-6 py-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#f5c842] rounded-lg flex items-center justify-center text-black font-black text-sm">
              T
            </div>
            <span className="font-black text-lg tracking-tight">TaskFlow</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-6 flex flex-col gap-1">
          {[
            { icon: '▦', label: 'Dashboard', active: true },
            { icon: '○', label: 'Active', count: activeCount },
            { icon: '✓', label: 'Completed', count: completedCount },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setFilter(item.label.toLowerCase() === 'dashboard' ? 'all' : item.label.toLowerCase())}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                (item.active && filter === 'all') || filter === item.label.toLowerCase()
                  ? 'bg-[#f5c842] text-black'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </div>
              {item.count !== undefined && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  filter === item.label.toLowerCase() ? 'bg-black/20' : 'bg-white/10'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* User */}
        <div className="px-4 py-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 transition cursor-pointer">
            <div className="w-8 h-8 bg-[#f5c842] rounded-lg flex items-center justify-center text-black font-black text-sm">
              {user?.email?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{user?.email?.split('@')[0]}</p>
              <p className="text-xs text-gray-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full mt-2 px-3 py-2 text-xs text-gray-500 hover:text-red-400 transition text-left rounded-xl hover:bg-white/5"
          >
            Sign out →
          </button>
        </div>
      </aside>

      {/* ---- MAIN CONTENT ---- */}
      <main className="flex-1 ml-64 min-h-screen">

        {/* Top Bar */}
        <header className="bg-[#f5f4f0] sticky top-0 z-10 px-10 py-5 flex items-center justify-between border-b border-black/5">
          <div>
            <h1 className="text-xl font-black">{greeting()}, {user?.email?.split('@')[0]} 👋</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {activeCount === 0 ? "You're all caught up! 🎉" : `You have ${activeCount} task${activeCount !== 1 ? 's' : ''} to complete`}
            </p>
          </div>
          <Link
            href="/profile"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-black/10 hover:border-black/20 rounded-xl text-sm font-medium transition shadow-sm"
          >
            👤 Profile
          </Link>
        </header>

        <div className="px-10 py-8 max-w-3xl">

          {/* Progress Card */}
          {tasks.length > 0 && (
            <div className="bg-[#1a1a1a] text-white rounded-3xl p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-400">Overall Progress</p>
                  <p className="text-3xl font-black mt-1">{progress}%</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-400">{completedCount} of {tasks.length} done</p>
                  <p className="text-xs text-gray-600 mt-1">{activeCount} remaining</p>
                </div>
              </div>
              {/* Progress Bar */}
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#f5c842] rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Total Tasks', value: tasks.length, bg: 'bg-white', border: 'border-black/5' },
              { label: 'In Progress', value: activeCount, bg: 'bg-[#f5c842]', border: 'border-transparent' },
              { label: 'Completed', value: completedCount, bg: 'bg-white', border: 'border-black/5' },
            ].map((stat) => (
              <div key={stat.label} className={`${stat.bg} border ${stat.border} rounded-2xl p-5 shadow-sm`}>
                <p className="text-3xl font-black mb-1">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Add Task */}
          <div className="bg-white border border-black/5 rounded-2xl p-2 flex gap-2 mb-6 shadow-sm">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
              placeholder="What needs to be done?"
              className="flex-1 bg-transparent px-4 py-3 text-sm focus:outline-none placeholder-gray-400"
            />
            <button
              onClick={addTask}
              disabled={adding}
              className="px-6 py-3 bg-[#1a1a1a] hover:bg-black text-white rounded-xl text-sm font-bold transition disabled:opacity-50"
            >
              {adding ? '...' : '+ Add Task'}
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-2 mb-6">
            {[
              { id: 'all', label: `All (${tasks.length})` },
              { id: 'active', label: `Active (${activeCount})` },
              { id: 'completed', label: `Done (${completedCount})` },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  filter === f.id
                    ? 'bg-[#1a1a1a] text-white'
                    : 'bg-white border border-black/5 text-gray-500 hover:text-black'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex justify-center my-12">
              <div className="w-8 h-8 border-4 border-black/10 border-t-black rounded-full animate-spin"></div>
            </div>
          )}

          {/* Empty State */}
          {!loading && filteredTasks.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-black/5">
              <div className="text-5xl mb-4">
                {filter === 'completed' ? '🏆' : '✨'}
              </div>
              <p className="font-bold text-gray-800 mb-1">
                {filter === 'completed' ? 'No completed tasks yet' : 'Nothing here yet'}
              </p>
              <p className="text-sm text-gray-400">
                {filter === 'completed' ? 'Complete a task to see it here' : 'Add a task above to get started'}
              </p>
            </div>
          )}

          {/* Task List */}
          <div className="flex flex-col gap-2">
            {filteredTasks.map((task, index) => (
              <div
                key={task.id}
                className={`group flex items-center gap-4 bg-white border rounded-2xl px-5 py-4 transition-all duration-200 hover:shadow-md ${
                  task.completed ? 'border-black/3 opacity-50' : 'border-black/5 hover:border-black/10'
                }`}
                style={{ animationDelay: `${index * 30}ms` }}
              >
                {/* Checkbox */}
                <button
                  onClick={() => toggleTask(task)}
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                    task.completed
                      ? 'bg-[#1a1a1a] border-[#1a1a1a]'
                      : 'border-gray-300 hover:border-[#f5c842]'
                  }`}
                >
                  {task.completed && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>

                {/* Task Title */}
                <span className={`flex-1 text-sm font-medium ${
                  task.completed ? 'line-through text-gray-400' : 'text-gray-800'
                }`}>
                  {task.title}
                </span>

                {/* Date */}
                <span className="text-xs text-gray-300 hidden group-hover:block">
                  {new Date(task.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>

                {/* Delete */}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="w-7 h-7 rounded-lg bg-red-50 text-red-400 hover:bg-red-100 flex items-center justify-center text-xs transition opacity-0 group-hover:opacity-100"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Clear Completed */}
          {completedCount > 0 && (
            <button
              onClick={async () => {
                const completed = tasks.filter(t => t.completed);
                for (const task of completed) {
                  await supabase.from('tasks').delete().eq('id', task.id);
                }
                fetchTasks(user.id);
              }}
              className="mt-4 w-full py-3 border border-red-200 hover:bg-red-50 text-red-400 rounded-2xl text-sm font-medium transition"
            >
              Clear {completedCount} completed task{completedCount !== 1 ? 's' : ''}
            </button>
          )}
        </div>
      </main>
    </div>
  );
}