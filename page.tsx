"use client";

import { useState } from "react";
import { Plus, BookOpen, FolderOpen, Archive, CheckCircle, Clock, Star } from "lucide-react";

interface Task {
  id: string;
  title: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
  category: string;
}

interface Note {
  id: string;
  type: "insight" | "task" | "record" | "link";
  content: string;
  timestamp: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"daily" | "projects" | "areas" | "resources" | "tasks">("daily");
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "完成知识管理系统开发", priority: "high", completed: false, category: "project" },
    { id: "2", title: "部署到 Vercel", priority: "high", completed: false, category: "project" },
    { id: "3", title: "学习 PARA 方法", priority: "medium", completed: true, category: "learning" },
  ]);
  const [notes, setNotes] = useState<Note[]>([
    { id: "1", type: "insight", content: "PARA 方法对知识管理很有效", timestamp: "2025-03-13 10:30" },
    { id: "2", type: "record", content: "决定使用 Next.js 和 Tailwind CSS", timestamp: "2025-03-13 11:00" },
  ]);
  const [newNote, setNewNote] = useState("");
  const [newTask, setNewTask] = useState("");

  const priorityColors = {
    high: "bg-red-100 text-red-800 border-red-300",
    medium: "bg-yellow-100 text-yellow-800 border-yellow-300",
    low: "bg-green-100 text-green-800 border-green-300",
  };

  const noteIcons = {
    insight: <Star className="w-4 h-4 text-yellow-500" />,
    task: <CheckCircle className="w-4 h-4 text-blue-500" />,
    record: <BookOpen className="w-4 h-4 text-purple-500" />,
    link: <FolderOpen className="w-4 h-4 text-green-500" />,
  };

  const addNote = (type: Note["type"]) => {
    if (!newNote.trim()) return;

    const note: Note = {
      id: Date.now().toString(),
      type,
      content: newNote,
      timestamp: new Date().toLocaleString("zh-CN"),
    };

    setNotes([note, ...notes]);
    setNewNote("");
  };

  const addTask = () => {
    if (!newTask.trim()) return;

    const task: Task = {
      id: Date.now().toString(),
      title: newTask,
      priority: "medium",
      completed: false,
      category: "general",
    };

    setTasks([task, ...tasks]);
    setNewTask("");
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                📚 知识管理系统
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                基于 Thiago Forte PARA 方法
              </p>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
              <Clock className="w-4 h-4" />
              <span>{new Date().toLocaleDateString("zh-CN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto py-2">
            {[
              { id: "daily" as const, label: "每日笔记", icon: BookOpen },
              { id: "tasks" as const, label: "任务管理", icon: CheckCircle },
              { id: "projects" as const, label: "项目", icon: FolderOpen },
              { id: "areas" as const, label: "领域", icon: BookOpen },
              { id: "resources" as const, label: "资源", icon: Archive },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "daily" && (
          <div className="space-y-6">
            {/* Add Note Section */}
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                记录信息
              </h2>
              <div className="space-y-4">
                <textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="输入要记录的内容..."
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                  rows={3}
                />
                <div className="flex flex-wrap gap-2">
                  {[
                    { type: "insight" as const, label: "💡 洞察" },
                    { type: "task" as const, label: "✅ 任务" },
                    { type: "record" as const, label: "📝 记录" },
                    { type: "link" as const, label: "🔗 链接" },
                  ].map((item) => (
                    <button
                      key={item.type}
                      onClick={() => addNote(item.type)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Notes List */}
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                今日笔记
              </h2>
              <div className="space-y-4">
                {notes.map((note) => (
                  <div
                    key={note.id}
                    className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="mt-1">{noteIcons[note.type]}</div>
                        <div className="flex-1">
                          <p className="text-slate-900 dark:text-white">{note.content}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{note.timestamp}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {notes.length === 0 && (
                  <p className="text-center text-slate-500 dark:text-slate-400 py-8">
                    还没有记录,开始添加第一条笔记吧!
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "tasks" && (
          <div className="space-y-6">
            {/* Add Task Section */}
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                添加新任务
              </h2>
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addTask()}
                  placeholder="输入任务名称..."
                  className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                />
                <button
                  onClick={addTask}
                  className="flex items-center space-x-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>添加</span>
                </button>
              </div>
            </div>

            {/* Eisenhower Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: "🔴 紧急重要", priority: "high", description: "立即执行" },
                { title: "⭐ 重要不紧急", priority: "medium", description: "计划安排" },
                { title: "⏰ 紧急不重要", priority: "low", description: "委派他人" },
                { title: "📦 不紧急不重要", priority: "low", description: "消除归档" },
              ].map((quadrant) => (
                <div
                  key={quadrant.title}
                  className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-4 border border-slate-200 dark:border-slate-700"
                >
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                    {quadrant.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                    {quadrant.description}
                  </p>
                  <div className="space-y-2">
                    {tasks
                      .filter((task) => !task.completed)
                      .slice(0, 2)
                      .map((task) => (
                        <div
                          key={task.id}
                          className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => toggleTask(task.id)}
                              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                                task.completed
                                  ? "bg-green-500 border-green-500"
                                  : "border-slate-300 dark:border-slate-600"
                              }`}
                            >
                              {task.completed && <CheckCircle className="w-3 h-3 text-white" />}
                            </button>
                            <span
                              className={`text-sm ${
                                task.completed
                                  ? "line-through text-slate-400"
                                  : "text-slate-900 dark:text-white"
                              }`}
                            >
                              {task.title}
                            </span>
                          </div>
                          <span
                            className={`text-xs px-2 py-1 rounded-full border ${priorityColors[task.priority]}`}
                          >
                            {task.priority}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            {/* All Tasks */}
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                所有任务 ({tasks.filter((t) => !t.completed).length} 进行中 / {tasks.filter((t) => t.completed).length} 已完成)
              </h2>
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600"
                  >
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                          task.completed
                            ? "bg-green-500 border-green-500"
                            : "border-slate-300 dark:border-slate-600"
                        }`}
                      >
                        {task.completed && <CheckCircle className="w-4 h-4 text-white" />}
                      </button>
                      <div className="flex-1">
                        <p
                          className={`${
                            task.completed
                              ? "line-through text-slate-400"
                              : "text-slate-900 dark:text-white"
                          }`}
                        >
                          {task.title}
                        </p>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{task.category}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span
                        className={`text-xs px-2 py-1 rounded-full border ${priorityColors[task.priority]}`}
                      >
                        {task.priority}
                      </span>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              🎯 项目
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              短期努力,有明确的开始和结束日期
            </p>
            <div className="space-y-4">
              {["知识管理系统开发", "部署到 Vercel", "学习 PARA 方法"].map((project, i) => (
                <div
                  key={i}
                  className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-600 transition-colors cursor-pointer"
                >
                  <h3 className="font-medium text-slate-900 dark:text-white">{project}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    项目 {i + 1} - 进行中
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "areas" && (
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              📊 领域
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              长期责任,需要持续维护
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {["健康", "职业发展", "学习", "财务", "人际关系", "家庭"].map((area, i) => (
                <div
                  key={i}
                  className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-600 transition-colors cursor-pointer"
                >
                  <h3 className="font-medium text-slate-900 dark:text-white">{area}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">持续维护</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "resources" && (
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              📚 资源
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              持续感兴趣的主题和资料
            </p>
            <div className="space-y-4">
              {["PARA 方法文档", "AI 视频生成工具", "知识管理最佳实践", "Next.js 文档"].map((resource, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-600 transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <Archive className="w-5 h-5 text-blue-500" />
                    <span className="font-medium text-slate-900 dark:text-white">{resource}</span>
                  </div>
                  <span className="text-sm text-slate-500 dark:text-slate-400">资源 {i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-slate-600 dark:text-slate-400">
            基于 Thiago Forte PARA 方法构建 | 知识管理系统 v1.0.0
          </p>
        </div>
      </footer>
    </div>
  );
}
