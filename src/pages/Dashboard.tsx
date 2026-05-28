import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard, Code2, ShieldCheck, Zap, Cloud, GitBranch,
  TestTube2, LogOut, Settings, Bell, ArrowRight, TrendingUp, CheckCircle2,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const quickLinks = [
  { icon: Code2, label: 'Development', color: 'from-cyan-500 to-blue-600', desc: 'Start a new dev project' },
  { icon: Zap, label: 'Performance Test', color: 'from-yellow-500 to-orange-500', desc: 'Run load tests' },
  { icon: ShieldCheck, label: 'Security Audit', color: 'from-purple-500 to-pink-600', desc: 'Scan for vulnerabilities' },
  { icon: TestTube2, label: 'Automation', color: 'from-pink-500 to-rose-600', desc: 'Configure test suites' },
  { icon: Cloud, label: 'Cloud Setup', color: 'from-sky-500 to-indigo-600', desc: 'Deploy infrastructure' },
  { icon: GitBranch, label: 'CI/CD Pipeline', color: 'from-lime-500 to-green-600', desc: 'Manage workflows' },
]

const recentActivity = [
  { action: 'Performance test completed', project: 'E-Commerce API', time: '2 min ago', status: 'success' },
  { action: 'Security scan scheduled', project: 'Auth Service', time: '1 hr ago', status: 'pending' },
  { action: 'Automation suite deployed', project: 'Payment Gateway', time: '3 hr ago', status: 'success' },
  { action: 'Cloud migration started', project: 'Legacy Backend', time: '1 day ago', status: 'success' },
]

export default function Dashboard() {
  const { currentUser, logout } = useAuth()

  const firstName = currentUser?.displayName?.split(' ')[0] || 'there'

  return (
    <div className="min-h-screen bg-navy-900">
      {/* Sidebar + main layout */}
      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="fixed left-0 top-0 h-full w-64 glass border-r border-white/5 z-40 hidden lg:flex flex-col"
        >
          {/* Logo */}
          <div className="p-6 border-b border-white/5">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="ODSA Global"
                className="h-28 w-auto"
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
            </Link>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-4 space-y-1">
            <div className="px-3 py-2 text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Main</div>
            {[
              { icon: LayoutDashboard, label: 'Dashboard', active: true },
              { icon: Code2, label: 'Projects' },
              { icon: TestTube2, label: 'Test Suites' },
              { icon: Zap, label: 'Performance' },
              { icon: ShieldCheck, label: 'Security' },
              { icon: Cloud, label: 'Cloud' },
              { icon: GitBranch, label: 'Pipelines' },
            ].map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  item.active
                    ? 'bg-brand-indigo/20 text-white border border-brand-indigo/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Bottom */}
          <div className="p-4 border-t border-white/5 space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
              <Settings size={16} />
              Settings
            </button>
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </motion.aside>

        {/* Main content */}
        <main className="flex-1 lg:ml-64 min-h-screen">
          {/* Top bar */}
          <div className="sticky top-0 z-30 glass border-b border-white/5 px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-white">Dashboard</h1>
              <p className="text-xs text-slate-500">Welcome back, {firstName} 👋</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="w-9 h-9 glass-card rounded-xl flex items-center justify-center text-slate-400 hover:text-white border border-white/8 transition-colors relative">
                <Bell size={15} />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-brand-cyan" />
              </button>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center text-xs font-bold text-white">
                {currentUser?.displayName?.[0]?.toUpperCase() || currentUser?.email?.[0]?.toUpperCase() || 'U'}
              </div>
            </div>
          </div>

          <div className="p-6 space-y-8">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {[
                { label: 'Active Projects', value: '12', change: '+2', icon: Code2, color: 'text-brand-cyan' },
                { label: 'Tests Passed', value: '1,247', change: '+48', icon: CheckCircle2, color: 'text-lime-400' },
                { label: 'Uptime', value: '99.9%', change: '0.0%', icon: TrendingUp, color: 'text-brand-purple' },
                { label: 'Issues Found', value: '3', change: '-7', icon: ShieldCheck, color: 'text-orange-400' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-slate-500 font-medium">{stat.label}</span>
                    <stat.icon size={15} className={stat.color} />
                  </div>
                  <div className="text-2xl font-black text-white mb-1">{stat.value}</div>
                  <div className={`text-xs font-medium ${stat.change.startsWith('+') ? 'text-lime-400' : stat.change.startsWith('-') && stat.label === 'Issues Found' ? 'text-lime-400' : 'text-slate-500'}`}>
                    {stat.change} this week
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Quick actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-base font-bold text-white mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {quickLinks.map((item, i) => (
                  <motion.button
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.06 }}
                    whileHover={{ y: -4, transition: { duration: 0.15 } }}
                    className="glass-card rounded-2xl p-4 text-center hover:bg-white/[0.07] transition-colors group"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                      <item.icon size={18} className="text-white" />
                    </div>
                    <div className="text-xs font-semibold text-white mb-0.5">{item.label}</div>
                    <div className="text-xs text-slate-500">{item.desc}</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-white">Recent Activity</h2>
                <button className="flex items-center gap-1 text-xs text-brand-cyan hover:text-cyan-300 transition-colors">
                  View all <ArrowRight size={12} />
                </button>
              </div>
              <div className="glass-card rounded-2xl overflow-hidden">
                {recentActivity.map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-4 px-5 py-4 ${i < recentActivity.length - 1 ? 'border-b border-white/5' : ''} hover:bg-white/[0.03] transition-colors`}
                  >
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${item.status === 'success' ? 'bg-lime-400' : 'bg-yellow-400'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white truncate">{item.action}</div>
                      <div className="text-xs text-slate-500">{item.project}</div>
                    </div>
                    <div className="text-xs text-slate-600 flex-shrink-0">{item.time}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTA for getting started */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="rounded-2xl overflow-hidden relative"
              style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(6,182,212,0.1))' }}
            >
              <div className="absolute inset-0 border border-white/10 rounded-2xl" />
              <div className="relative px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-white mb-1">Ready to launch your first test?</h3>
                  <p className="text-sm text-slate-400">Set up your test suite in under 5 minutes with our guided wizard.</p>
                </div>
                <button className="btn-primary text-sm flex-shrink-0">
                  Get Started <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
