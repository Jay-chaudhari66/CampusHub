import { NavLink } from 'react-router-dom'

function NavItem({
  to,
  icon: Icon,
  label,
  end = false,
  badge = 0,
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          'group flex min-h-10 items-center gap-3 rounded-xl px-3',
          'text-sm font-medium transition-all duration-200',
          isActive
            ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
            : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-white',
        ].join(' ')
      }
    >
      <Icon
        size={18}
        strokeWidth={1.8}
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      />

      <span className="min-w-0 flex-1">
        {label}
      </span>

      {badge > 0 && (
        <span className="flex min-w-5 items-center justify-center rounded-full bg-indigo-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white shadow-sm shadow-indigo-500/20">
          {badge > 99 ? '99+' : badge}
        </span>
      )}
    </NavLink>
  )
}

export default NavItem