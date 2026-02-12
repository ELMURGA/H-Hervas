import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import {
    CalendarCheck, Users, LayoutGrid, LogOut, Plus, Trash2,
    XCircle, Clock, ChevronLeft, RefreshCw, Filter, Wifi,
    ToggleLeft, ToggleRight, Phone, Mail, User, Hash
} from 'lucide-react';
import logoWebp from '../../assets/logo.webp';

// ==========================================
// PANEL DE ADMINISTRACIÓN
// ==========================================
const AdminPanel = () => {
    const { signOut } = useAuth();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [reservas, setReservas] = useState([]);
    const [mesas, setMesas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [realtimeConnected, setRealtimeConnected] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    // Filtros
    const [dateFilter, setDateFilter] = useState(new Date().toISOString().split('T')[0]);
    const [statusFilter, setStatusFilter] = useState('todas');

    // Formulario nueva mesa
    const [newMesa, setNewMesa] = useState({ nombre: '', capacidad: '' });

    // ---- DATA FETCHING ----
    const fetchReservas = async () => {
        const { data, error } = await supabase
            .from('reservas')
            .select('*, mesas(nombre, capacidad)')
            .order('fecha', { ascending: true })
            .order('hora', { ascending: true });

        if (error) {
            console.error('Error cargando reservas:', error);
        } else {
            setReservas(data || []);
        }
    };

    const fetchMesas = async () => {
        const { data, error } = await supabase
            .from('mesas')
            .select('*')
            .order('nombre', { ascending: true });

        if (error) {
            console.error('Error cargando mesas:', error);
        } else {
            setMesas(data || []);
        }
    };

    const handleRefresh = async () => {
        setRefreshing(true);
        await Promise.all([fetchReservas(), fetchMesas()]);
        setTimeout(() => setRefreshing(false), 600);
    };

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            await Promise.all([fetchReservas(), fetchMesas()]);
            setLoading(false);
        };
        loadData();
    }, []);

    // ---- REALTIME ----
    useEffect(() => {
        if (!supabase) return;

        const channel = supabase
            .channel('admin-reservas-realtime')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'reservas' }, (payload) => {
                console.log('Realtime: cambio en reservas', payload);
                fetchReservas();
            })
            .subscribe((status, err) => {
                console.log('Realtime status:', status, err || '');
                setRealtimeConnected(status === 'SUBSCRIBED');
            });

        return () => { supabase.removeChannel(channel); };
    }, []);

    // ---- ACCIONES RESERVAS ----
    const cancelarReserva = async (id) => {
        if (!confirm('¿Estás seguro de cancelar esta reserva?')) return;
        const { error } = await supabase
            .from('reservas')
            .update({ estado: 'cancelada' })
            .eq('id', id);
        if (!error) fetchReservas();
    };

    const eliminarReserva = async (id) => {
        if (!confirm('¿Eliminar esta reserva permanentemente?')) return;
        const { error } = await supabase
            .from('reservas')
            .delete()
            .eq('id', id);
        if (!error) fetchReservas();
    };

    // ---- ACCIONES MESAS ----
    const addMesa = async (e) => {
        e.preventDefault();
        if (!newMesa.nombre.trim() || !newMesa.capacidad) return;
        const { error } = await supabase
            .from('mesas')
            .insert({ nombre: newMesa.nombre.trim(), capacidad: parseInt(newMesa.capacidad) });
        if (!error) {
            setNewMesa({ nombre: '', capacidad: '' });
            fetchMesas();
        }
    };

    const toggleMesa = async (id, currentActive) => {
        await supabase.from('mesas').update({ activa: !currentActive }).eq('id', id);
        fetchMesas();
    };

    const deleteMesa = async (id) => {
        const hasActive = reservas.some(r => r.mesa_id === id && r.estado === 'confirmada' && r.fecha >= new Date().toISOString().split('T')[0]);
        if (hasActive) {
            alert('No se puede eliminar: tiene reservas activas futuras.');
            return;
        }
        if (!confirm('¿Eliminar esta mesa?')) return;
        await supabase.from('mesas').delete().eq('id', id);
        fetchMesas();
    };

    // ---- STATS ----
    const today = new Date().toISOString().split('T')[0];
    const todayReservas = reservas.filter(r => r.fecha === today && r.estado === 'confirmada');
    const todayPersonas = todayReservas.reduce((sum, r) => sum + r.personas, 0);
    const todayMesasOcupadas = new Set(todayReservas.map(r => r.mesa_id)).size;
    const mesasActivas = mesas.filter(m => m.activa).length;
    const futureReservas = reservas.filter(r => r.fecha >= today && r.estado === 'confirmada');

    // ---- FILTRADO ----
    const filteredReservas = reservas.filter(r => {
        if (dateFilter && r.fecha !== dateFilter) return false;
        if (statusFilter !== 'todas' && r.estado !== statusFilter) return false;
        return true;
    });

    // ---- TABS ----
    const tabs = [
        { id: 'dashboard', label: 'Dashboard', icon: <LayoutGrid size={18} /> },
        { id: 'reservas', label: 'Reservas', icon: <CalendarCheck size={18} /> },
        { id: 'mesas', label: 'Mesas', icon: <Hash size={18} /> },
    ];

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <div className="w-10 h-10 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-slate-500">Cargando panel...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
                <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img src={logoWebp} alt="Hermanos Hervás" className="w-9 h-9 rounded-lg object-contain" />
                        <div>
                            <h1 className="font-serif font-bold text-lg text-slate-800 leading-none">Panel Admin</h1>
                            <span className="text-xs text-slate-500">Hnos. Hervás</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        {/* Realtime indicator */}
                        <div className="flex items-center gap-1.5" title={realtimeConnected ? 'Conectado en tiempo real' : 'Desconectado'}>
                            <Wifi size={14} className={realtimeConnected ? 'text-green-500' : 'text-red-400'} />
                            <span className="text-xs text-slate-500 hidden sm:inline">{realtimeConnected ? 'En vivo' : 'Offline'}</span>
                        </div>
                        <button
                            onClick={handleRefresh}
                            className="p-2 text-slate-500 hover:text-amber-600 hover:bg-slate-100 rounded-lg transition-all"
                            title="Refrescar datos"
                            disabled={refreshing}
                        >
                            <RefreshCw size={18} className={refreshing ? 'animate-spin' : ''} />
                        </button>
                        <Link to="/" className="p-2 text-slate-500 hover:text-amber-600 hover:bg-slate-100 rounded-lg transition-all hidden sm:block" title="Ir a la web">
                            <ChevronLeft size={18} />
                        </Link>
                        <button
                            onClick={signOut}
                            className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-all text-sm font-semibold"
                        >
                            <LogOut size={16} />
                            <span className="hidden sm:inline">Salir</span>
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="container mx-auto px-4 flex gap-1 overflow-x-auto">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${activeTab === tab.id
                                ? 'border-amber-600 text-amber-700'
                                : 'border-transparent text-slate-500 hover:text-slate-800'
                                }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </header>

            <main className="container mx-auto px-4 py-6">
                {/* ==================== DASHBOARD ==================== */}
                {activeTab === 'dashboard' && (
                    <div>
                        {/* Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                            <StatCard label="Reservas hoy" value={todayReservas.length} icon={<CalendarCheck size={22} />} color="amber" />
                            <StatCard label="Personas hoy" value={todayPersonas} icon={<Users size={22} />} color="blue" />
                            <StatCard label="Mesas ocupadas" value={`${todayMesasOcupadas}/${mesasActivas}`} icon={<LayoutGrid size={22} />} color="green" />
                            <StatCard label="Reservas futuras" value={futureReservas.length} icon={<Clock size={22} />} color="purple" />
                        </div>

                        {/* Today's reservations */}
                        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                            <div className="px-6 py-4 border-b border-slate-100">
                                <h2 className="font-bold text-slate-800">Reservas de hoy — {new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
                            </div>

                            {todayReservas.length === 0 ? (
                                <div className="p-8 text-center text-slate-400">
                                    <CalendarCheck size={40} className="mx-auto mb-3 opacity-30" />
                                    <p>No hay reservas para hoy</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-slate-100">
                                    {todayReservas.map(r => (
                                        <div key={r.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50">
                                            <div className="flex items-center gap-4">
                                                <div className="text-center bg-amber-50 rounded-xl px-3 py-2 min-w-[60px]">
                                                    <span className="text-lg font-bold text-amber-700">{r.hora?.slice(0, 5)}</span>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-800">{r.nombre_cliente}</p>
                                                    <p className="text-sm text-slate-500">{r.personas} personas · {r.mesas?.nombre || '—'}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {r.telefono && (
                                                    <a href={`tel:${r.telefono}`} className="p-2 text-slate-400 hover:text-green-600 rounded-lg hover:bg-green-50 transition-all">
                                                        <Phone size={16} />
                                                    </a>
                                                )}
                                                <button onClick={() => cancelarReserva(r.id)} className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-all">
                                                    <XCircle size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* ==================== RESERVAS ==================== */}
                {activeTab === 'reservas' && (
                    <div>
                        {/* Filters */}
                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            <div className="flex items-center gap-2">
                                <Filter size={16} className="text-slate-400" />
                                <input
                                    type="date"
                                    value={dateFilter}
                                    onChange={(e) => setDateFilter(e.target.value)}
                                    className="px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-800 focus:border-amber-500 outline-none"
                                />
                            </div>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-800 focus:border-amber-500 outline-none"
                            >
                                <option value="todas">Todas</option>
                                <option value="confirmada">Confirmadas</option>
                                <option value="cancelada">Canceladas</option>
                            </select>
                            <button
                                onClick={() => { setDateFilter(''); setStatusFilter('todas'); }}
                                className="text-xs text-amber-600 hover:text-amber-700 font-semibold"
                            >
                                Limpiar filtros
                            </button>
                            <span className="text-xs text-slate-400 ml-auto">{filteredReservas.length} reserva(s)</span>
                        </div>

                        {/* Table */}
                        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="bg-slate-50 border-b border-slate-200">
                                            <th className="px-4 py-3 text-left font-bold text-slate-600">Fecha</th>
                                            <th className="px-4 py-3 text-left font-bold text-slate-600">Hora</th>
                                            <th className="px-4 py-3 text-left font-bold text-slate-600">Nombre</th>
                                            <th className="px-4 py-3 text-left font-bold text-slate-600 hidden md:table-cell">Teléfono</th>
                                            <th className="px-4 py-3 text-left font-bold text-slate-600 hidden lg:table-cell">Email</th>
                                            <th className="px-4 py-3 text-center font-bold text-slate-600">Pers.</th>
                                            <th className="px-4 py-3 text-left font-bold text-slate-600">Mesa</th>
                                            <th className="px-4 py-3 text-center font-bold text-slate-600">Estado</th>
                                            <th className="px-4 py-3 text-center font-bold text-slate-600">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {filteredReservas.length === 0 ? (
                                            <tr>
                                                <td colSpan="9" className="px-4 py-12 text-center text-slate-400">
                                                    No hay reservas con estos filtros
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredReservas.map(r => (
                                                <tr key={r.id} className={`hover:bg-slate-50 ${r.estado === 'cancelada' ? 'opacity-50' : ''}`}>
                                                    <td className="px-4 py-3 whitespace-nowrap text-slate-800">
                                                        {new Date(r.fecha + 'T12:00:00').toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                                                    </td>
                                                    <td className="px-4 py-3 font-semibold text-slate-800">{r.hora?.slice(0, 5)}</td>
                                                    <td className="px-4 py-3 font-semibold text-slate-800">{r.nombre_cliente}</td>
                                                    <td className="px-4 py-3 text-slate-500 hidden md:table-cell">
                                                        <a href={`tel:${r.telefono}`} className="hover:text-amber-600">{r.telefono}</a>
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-500 hidden lg:table-cell">{r.email || '—'}</td>
                                                    <td className="px-4 py-3 text-center font-bold text-slate-800">{r.personas}</td>
                                                    <td className="px-4 py-3 text-slate-600">{r.mesas?.nombre || '—'}</td>
                                                    <td className="px-4 py-3 text-center">
                                                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${r.estado === 'confirmada'
                                                            ? 'bg-green-100 text-green-700'
                                                            : 'bg-red-100 text-red-700'
                                                            }`}>
                                                            {r.estado === 'confirmada' ? 'Confirmada' : 'Cancelada'}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-center">
                                                        <div className="flex items-center justify-center gap-1">
                                                            {r.estado === 'confirmada' && (
                                                                <button
                                                                    onClick={() => cancelarReserva(r.id)}
                                                                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                                    title="Cancelar reserva"
                                                                >
                                                                    <XCircle size={16} />
                                                                </button>
                                                            )}
                                                            <button
                                                                onClick={() => eliminarReserva(r.id)}
                                                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                                title="Eliminar reserva"
                                                            >
                                                                <Trash2 size={14} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* ==================== MESAS ==================== */}
                {activeTab === 'mesas' && (
                    <div>
                        {/* Add table form */}
                        <form onSubmit={addMesa} className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
                            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <Plus size={18} className="text-amber-600" />
                                Añadir Nueva Mesa
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                <input
                                    type="text"
                                    value={newMesa.nombre}
                                    onChange={(e) => setNewMesa(prev => ({ ...prev, nombre: e.target.value }))}
                                    placeholder="Nombre (ej: Mesa 11)"
                                    className="flex-1 min-w-[180px] px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:border-amber-500 outline-none placeholder:text-slate-400"
                                />
                                <input
                                    type="number"
                                    min="1"
                                    max="50"
                                    value={newMesa.capacidad}
                                    onChange={(e) => setNewMesa(prev => ({ ...prev, capacidad: e.target.value }))}
                                    placeholder="Capacidad"
                                    className="w-32 px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:border-amber-500 outline-none placeholder:text-slate-400"
                                />
                                <button
                                    type="submit"
                                    className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm rounded-xl transition-all flex items-center gap-2"
                                >
                                    <Plus size={16} />
                                    Añadir
                                </button>
                            </div>
                        </form>

                        {/* Tables list */}
                        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                                <h3 className="font-bold text-slate-800">Mesas del restaurante</h3>
                                <span className="text-xs text-slate-400">{mesasActivas} activas de {mesas.length}</span>
                            </div>
                            <div className="divide-y divide-slate-100">
                                {mesas.length === 0 ? (
                                    <div className="p-8 text-center text-slate-400">
                                        <Hash size={40} className="mx-auto mb-3 opacity-30" />
                                        <p>No hay mesas configuradas</p>
                                        <p className="text-xs mt-1">Añade mesas para que el sistema de reservas funcione</p>
                                    </div>
                                ) : (
                                    mesas.map(mesa => {
                                        const mesaReservasHoy = todayReservas.filter(r => r.mesa_id === mesa.id).length;
                                        return (
                                            <div key={mesa.id} className={`px-6 py-4 flex items-center justify-between ${!mesa.activa ? 'opacity-50 bg-slate-50' : ''}`}>
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${mesa.activa ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-500'}`}>
                                                        {mesa.capacidad}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-800">{mesa.nombre}</p>
                                                        <p className="text-xs text-slate-500">
                                                            Capacidad: {mesa.capacidad} personas
                                                            {mesaReservasHoy > 0 && (
                                                                <span className="ml-2 text-amber-600">· {mesaReservasHoy} reserva(s) hoy</span>
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => toggleMesa(mesa.id, mesa.activa)}
                                                        className={`p-2 rounded-lg transition-all ${mesa.activa ? 'text-green-600 hover:bg-green-50' : 'text-slate-400 hover:bg-slate-100'}`}
                                                        title={mesa.activa ? 'Desactivar mesa' : 'Activar mesa'}
                                                    >
                                                        {mesa.activa ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
                                                    </button>
                                                    <button
                                                        onClick={() => deleteMesa(mesa.id)}
                                                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                        title="Eliminar mesa"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

// ==========================================
// COMPONENTE: STAT CARD
// ==========================================
const COLORS = {
    amber: 'bg-amber-50 text-amber-600',
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
};

const StatCard = ({ label, value, icon, color }) => (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</span>
            <div className={`p-2 rounded-xl ${COLORS[color]}`}>{icon}</div>
        </div>
        <p className="text-3xl font-bold text-slate-800">{value}</p>
    </div>
);

export default AdminPanel;
