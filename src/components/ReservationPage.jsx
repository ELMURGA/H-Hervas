import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Clock, Users, User, Phone, Mail, MessageSquare, ChevronLeft, CheckCircle, AlertCircle, Loader2, XCircle, UtensilsCrossed } from 'lucide-react';
import { crearReserva, enviarEmailConfirmacion } from '../lib/reservations';
import logoWebp from '../assets/logo.webp';

const TIME_SLOTS = [
    '13:00', '13:30', '14:00', '14:30', '15:00',
    '20:30', '21:00', '21:30', '22:00', '22:30'
];

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const ReservationPage = ({ lang, currentT }) => {
    const t = currentT.reservations;
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        date: '',
        time: '',
        guests: '',
        notes: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const [assignedTable, setAssignedTable] = useState('');
    const [noAvailability, setNoAvailability] = useState(false);
    const [submitError, setSubmitError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const today = new Date();
    const minDate = today.toISOString().split('T')[0];
    const maxDate = new Date(today.getTime() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
        if (noAvailability) setNoAvailability(false);
        if (submitError) setSubmitError(false);
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = t.errors.name;
        if (!formData.phone.trim()) newErrors.phone = t.errors.phone;
        if (!formData.date) newErrors.date = t.errors.date;
        if (!formData.time) newErrors.time = t.errors.time;
        if (!formData.guests) newErrors.guests = t.errors.guests;

        if (formData.date) {
            const selectedDay = new Date(formData.date + 'T12:00:00').getDay();
            if (selectedDay === 1) {
                newErrors.date = t.errors.monday;
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setIsLoading(true);
        setNoAvailability(false);
        setSubmitError(false);

        try {
            const result = await crearReserva({
                nombre: formData.name,
                email: formData.email || null,
                telefono: formData.phone,
                fecha: formData.date,
                hora: formData.time,
                personas: parseInt(formData.guests),
            });

            if (result.success) {
                setAssignedTable(result.mesa_nombre);
                setSubmitted(true);

                // Enviar email de confirmación (no bloquea si falla)
                if (formData.email) {
                    enviarEmailConfirmacion({
                        nombre: formData.name,
                        email: formData.email,
                        fecha: new Date(formData.date).toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
                        hora: formData.time,
                        personas: formData.guests,
                        mesa: result.mesa_nombre,
                    });
                }
            } else {
                setNoAvailability(true);
            }
        } catch (err) {
            console.error('Error al crear reserva:', err);
            setSubmitError(true);
        } finally {
            setIsLoading(false);
        }
    };

    const resetForm = () => {
        setSubmitted(false);
        setAssignedTable('');
        setNoAvailability(false);
        setSubmitError(false);
        setFormData({ name: '', phone: '', email: '', date: '', time: '', guests: '', notes: '' });
    };

    // Pantalla de éxito
    if (submitted) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
                <div className="max-w-md w-full text-center">
                    <div className="bg-white rounded-3xl shadow-xl p-10 border border-slate-100">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle size={40} className="text-green-600" />
                        </div>
                        <h2 className="text-3xl font-serif font-bold text-slate-800 mb-2">{t.success.title}</h2>

                        {/* Detalles de la reserva */}
                        <div className="bg-slate-50 rounded-2xl p-5 mt-6 mb-6 text-left">
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">{t.form.date}</span>
                                    <span className="font-bold text-slate-800">
                                        {new Date(formData.date + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' })}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">{t.form.time}</span>
                                    <span className="font-bold text-slate-800">{formData.time}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">{t.form.guests}</span>
                                    <span className="font-bold text-slate-800">{formData.guests}</span>
                                </div>
                                {assignedTable && (
                                    <div className="flex justify-between">
                                        <span className="text-slate-500">{t.success.table}</span>
                                        <span className="font-bold text-amber-600">{assignedTable}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <p className="text-slate-600 text-sm leading-relaxed mb-8">{t.success.message}</p>

                        <div className="flex flex-col gap-3">
                            <Link
                                to="/"
                                className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full transition-all inline-flex items-center justify-center gap-2"
                            >
                                <ChevronLeft size={18} />
                                {t.success.backHome}
                            </Link>
                            <button onClick={resetForm} className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-full transition-all">
                                {t.success.newReservation}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <div className="bg-slate-900 text-white py-20 pt-28">
                <div className="container mx-auto px-4 text-center">
                    <Link to="/" className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 transition-colors mb-6">
                        <ChevronLeft size={18} />
                        {t.backHome}
                    </Link>
                    <div className="mb-6">
                        <img src={logoWebp} alt="Hermanos Hervás" className="w-16 h-16 mx-auto rounded-xl object-contain" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t.title}</h1>
                    <p className="text-slate-300 text-lg max-w-xl mx-auto">{t.subtitle}</p>
                </div>
            </div>

            {/* Form */}
            <div className="container mx-auto px-4 -mt-8">
                <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl p-6 md:p-10 border border-slate-100">

                    {/* Error: sin disponibilidad */}
                    {noAvailability && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3">
                            <XCircle size={20} className="text-red-500 mt-0.5 shrink-0" />
                            <div>
                                <p className="font-bold text-red-700 text-sm">{t.errors.noAvailability}</p>
                                <p className="text-red-600 text-xs mt-1">{t.errors.noAvailabilityHint}</p>
                            </div>
                        </div>
                    )}

                    {/* Error general */}
                    {submitError && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3">
                            <XCircle size={20} className="text-red-500 mt-0.5 shrink-0" />
                            <p className="font-bold text-red-700 text-sm">{t.errors.generic}</p>
                        </div>
                    )}

                    {/* Date & Time */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                                <CalendarCheck size={16} className="text-amber-600" />
                                {t.form.date} *
                            </label>
                            <input
                                type="date"
                                min={minDate}
                                max={maxDate}
                                value={formData.date}
                                onChange={(e) => handleChange('date', e.target.value)}
                                className={`w-full px-4 py-3 rounded-xl border ${errors.date ? 'border-red-400 bg-red-50' : 'border-slate-200'} focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-slate-800`}
                            />
                            {errors.date && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.date}</p>}
                        </div>

                        <div>
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                                <Clock size={16} className="text-amber-600" />
                                {t.form.time} *
                            </label>
                            <div className="grid grid-cols-5 gap-1.5">
                                {TIME_SLOTS.map((slot) => (
                                    <button key={slot} type="button" onClick={() => handleChange('time', slot)}
                                        className={`px-2 py-2.5 text-sm font-semibold rounded-lg transition-all ${formData.time === slot ? 'bg-amber-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                                        {slot}
                                    </button>
                                ))}
                            </div>
                            {errors.time && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.time}</p>}
                        </div>
                    </div>

                    {/* Guests */}
                    <div className="mb-6">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                            <Users size={16} className="text-amber-600" />
                            {t.form.guests} *
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {GUEST_OPTIONS.map((num) => (
                                <button key={num} type="button" onClick={() => handleChange('guests', num.toString())}
                                    className={`w-12 h-12 rounded-xl font-bold transition-all ${formData.guests === num.toString() ? 'bg-amber-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                                    {num}
                                </button>
                            ))}
                            <button type="button"
                                onClick={() => { const n = prompt(t.form.moreGuests); if (n && parseInt(n) > 0) handleChange('guests', n); }}
                                className={`px-4 h-12 rounded-xl font-bold transition-all ${parseInt(formData.guests) > 10 ? 'bg-amber-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                                {parseInt(formData.guests) > 10 ? formData.guests : '+10'}
                            </button>
                        </div>
                        {errors.guests && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.guests}</p>}
                    </div>

                    <div className="h-px bg-slate-100 my-8"></div>

                    {/* Personal Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                                <User size={16} className="text-amber-600" />
                                {t.form.name} *
                            </label>
                            <input type="text" value={formData.name} onChange={(e) => handleChange('name', e.target.value)}
                                placeholder={t.form.namePlaceholder}
                                className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-400 bg-red-50' : 'border-slate-200'} focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-slate-800 placeholder:text-slate-400`} />
                            {errors.name && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.name}</p>}
                        </div>
                        <div>
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                                <Phone size={16} className="text-amber-600" />
                                {t.form.phone} *
                            </label>
                            <input type="tel" value={formData.phone} onChange={(e) => handleChange('phone', e.target.value)}
                                placeholder={t.form.phonePlaceholder}
                                className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-400 bg-red-50' : 'border-slate-200'} focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-slate-800 placeholder:text-slate-400`} />
                            {errors.phone && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.phone}</p>}
                        </div>
                    </div>

                    <div className="mb-6">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                            <Mail size={16} className="text-amber-600" />
                            {t.form.email}
                        </label>
                        <input type="email" value={formData.email} onChange={(e) => handleChange('email', e.target.value)}
                            placeholder={t.form.emailPlaceholder}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-slate-800 placeholder:text-slate-400" />
                    </div>

                    <div className="mb-8">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                            <MessageSquare size={16} className="text-amber-600" />
                            {t.form.notes}
                        </label>
                        <textarea value={formData.notes} onChange={(e) => handleChange('notes', e.target.value)}
                            placeholder={t.form.notesPlaceholder} rows={3}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-slate-800 placeholder:text-slate-400 resize-none" />
                    </div>

                    {/* Submit */}
                    <button type="submit" disabled={isLoading}
                        className="w-full py-4 bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400 text-white font-bold text-lg rounded-full transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                        {isLoading ? (
                            <>
                                <Loader2 size={22} className="animate-spin" />
                                {t.form.loading}
                            </>
                        ) : (
                            <>
                                <CalendarCheck size={22} />
                                {t.form.submit}
                            </>
                        )}
                    </button>

                    <p className="text-slate-400 text-xs text-center mt-4">{t.form.disclaimer}</p>
                </form>

                {/* Info Cards */}
                <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 mb-16">
                    <div className="bg-white rounded-2xl p-5 border border-slate-100 text-center">
                        <Clock size={24} className="text-amber-600 mx-auto mb-2" />
                        <h3 className="font-bold text-slate-800 text-sm">{t.info.hours.title}</h3>
                        <p className="text-slate-500 text-xs mt-1">{t.info.hours.detail}</p>
                    </div>
                    <div className="bg-white rounded-2xl p-5 border border-slate-100 text-center">
                        <Users size={24} className="text-amber-600 mx-auto mb-2" />
                        <h3 className="font-bold text-slate-800 text-sm">{t.info.groups.title}</h3>
                        <p className="text-slate-500 text-xs mt-1">{t.info.groups.detail}</p>
                    </div>
                    <div className="bg-white rounded-2xl p-5 border border-slate-100 text-center">
                        <UtensilsCrossed size={24} className="text-amber-600 mx-auto mb-2" />
                        <h3 className="font-bold text-slate-800 text-sm">{t.info.tables.title}</h3>
                        <p className="text-slate-500 text-xs mt-1">{t.info.tables.detail}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReservationPage;
