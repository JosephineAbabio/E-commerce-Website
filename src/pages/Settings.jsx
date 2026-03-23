import { motion } from 'framer-motion'
import { User, Bell, Lock, Globe } from 'lucide-react'

const Settings = () => {
  const settingGroups = [
    {
      title: 'Account',
      icon: User,
      items: [
        { label: 'Email', value: 'user@example.com' },
        { label: 'Phone', value: '+1 (555) 123-4567' },
        { label: 'Location', value: 'United States' },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { label: 'Order Updates', enabled: true },
        { label: 'New Arrivals', enabled: false },
        { label: 'Promotions', enabled: true },
      ],
    },
    {
      title: 'Security',
      icon: Lock,
      items: [
        { label: 'Password', action: 'Change' },
        { label: 'Two-Factor Auth', action: 'Enable' },
        { label: 'Active Sessions', action: 'Manage' },
      ],
    },
    {
      title: 'Preferences',
      icon: Globe,
      items: [
        { label: 'Language', value: 'English' },
        { label: 'Currency', value: 'USD' },
        { label: 'Theme', value: 'Light' },
      ],
    },
  ]

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent mb-2">
          Settings
        </h1>
        <p className="text-slate-600">Manage your account and preferences</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
        className="space-y-6"
      >
        {settingGroups.map((group, idx) => {
          const Icon = group.icon
          return (
            <motion.div
              key={idx}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="card p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-r from-brand-100 to-accent-100 rounded-lg">
                  <Icon className="text-brand-600" size={24} />
                </div>
                <h2 className="text-2xl font-bold">{group.title}</h2>
              </div>

              <div className="space-y-4">
                {group.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="flex items-center justify-between py-3 border-b border-slate-200 last:border-0"
                  >
                    <span className="font-medium text-slate-700">{item.label}</span>
                    {item.value && (
                      <span className="text-slate-600">{item.value}</span>
                    )}
                    {typeof item.enabled === 'boolean' && (
                      <button className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                        item.enabled ? 'bg-brand-600' : 'bg-slate-300'
                      }`}>
                        <span
                          className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                            item.enabled ? 'translate-x-7' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    )}
                    {item.action && (
                      <button className="text-brand-600 font-semibold hover:text-brand-700">
                        {item.action}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 p-6 bg-red-50 border border-red-200 rounded-lg"
      >
        <h3 className="font-bold text-red-900 mb-2">Danger Zone</h3>
        <p className="text-red-700 mb-4">Permanently delete your account and all data</p>
        <button className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700">
          Delete Account
        </button>
      </motion.div>
    </div>
  )
}

export default Settings
