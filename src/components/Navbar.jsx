import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  IconMap, IconChart, IconHome, IconHeart,
  IconPin, IconChevronDown, IconLogout, IconPlus,
} from './Icons';
import Logo from './Logo';
import { useApp } from '../context/AppContext';
import { CITIES, getCity } from '../utils/cities';

const links = [
  { to: '/',        label: 'Home',    Icon: IconHome,  end: true },
  { to: '/mission', label: 'Why',     Icon: IconHeart },
  { to: '/map',     label: 'Live Map',Icon: IconMap   },
  { to: '/impact',  label: 'Impact',  Icon: IconChart },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const { user, city, setCity, logout } = useApp();
  const [cityOpen, setCityOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const current = getCity(city);

  return (
    <nav className="sticky top-0 z-[1000] bg-ink-900 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-3">

        {/* Logo */}
        <Logo dark />

        {/* Center nav */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(({ to, label, Icon, end }) => {
            const active = end ? pathname === to : pathname.startsWith(to);
            return (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active ? 'text-white bg-white/10' : 'text-stone-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </NavLink>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* City switcher */}
          <div className="relative">
            <button
              onClick={() => { setCityOpen((o) => !o); setUserOpen(false); }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-stone-200 bg-white/5 hover:bg-white/10 transition-colors"
            >
              <IconPin className="w-4 h-4 text-brand-400" />
              <span className="hidden sm:inline">{current.name}</span>
              <IconChevronDown className={`w-3.5 h-3.5 transition-transform ${cityOpen ? 'rotate-180' : ''}`} />
            </button>
            {cityOpen && (
              <>
                <div className="fixed inset-0 z-[1000]" onClick={() => setCityOpen(false)} />
                <div className="absolute right-0 mt-2 w-52 z-[1001] bg-white rounded-xl shadow-xl border border-stone-200 p-1.5 animate-slide-up">
                  <p className="px-3 py-2 text-[10px] font-bold text-stone-400 uppercase tracking-wide">Choose your city</p>
                  {CITIES.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => { setCity(c.id); setCityOpen(false); }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                        c.id === city ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-stone-600 hover:bg-stone-50'
                      }`}
                    >
                      <span>{c.name}, {c.state}</span>
                      {c.id === city && <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Donate CTA */}
          <Link
            to="/donor"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-500 text-white text-sm font-semibold hover:bg-brand-400 transition-colors shadow-lg shadow-brand-900/30"
          >
            <IconPlus className="w-4 h-4" />
            Donate
          </Link>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => { setUserOpen((o) => !o); setCityOpen(false); }}
              className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <span className="w-7 h-7 rounded-full bg-brand-500 flex items-center justify-center text-white text-xs font-black shrink-0">
                {(user?.name || '?').slice(0, 2).toUpperCase()}
              </span>
              <IconChevronDown className={`w-3.5 h-3.5 text-stone-300 transition-transform ${userOpen ? 'rotate-180' : ''}`} />
            </button>
            {userOpen && (
              <>
                <div className="fixed inset-0 z-[1000]" onClick={() => setUserOpen(false)} />
                <div className="absolute right-0 mt-2 w-60 z-[1001] bg-white rounded-xl shadow-xl border border-stone-200 p-1.5 animate-slide-up">
                  <div className="px-3 py-2.5">
                    <p className="text-sm font-bold text-stone-900 truncate">{user?.name}</p>
                    <p className="text-xs text-stone-400 truncate">{user?.email}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 rounded-md bg-brand-50 text-brand-700 text-[10px] font-bold uppercase tracking-wide">
                      {user?.role === 'shelter' ? 'Shelter' : 'Donor'}
                    </span>
                  </div>
                  <div className="h-px bg-stone-100 my-1" />
                  <Link to="/donor" onClick={() => setUserOpen(false)} className="md:hidden block px-3 py-2 rounded-lg text-sm text-stone-600 hover:bg-stone-50">Donate Food</Link>
                  <Link to="/shelter" onClick={() => setUserOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-stone-600 hover:bg-stone-50">Shelter Portal</Link>
                  <button
                    onClick={() => { setUserOpen(false); logout(); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 font-medium"
                  >
                    <IconLogout className="w-4 h-4" /> Sign out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile nav row */}
      <div className="md:hidden border-t border-white/5 px-2 flex items-center justify-around">
        {links.map(({ to, label, Icon, end }) => {
          const active = end ? pathname === to : pathname.startsWith(to);
          return (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium transition-colors ${
                active ? 'text-brand-400' : 'text-stone-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
