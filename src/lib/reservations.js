import { supabase } from './supabase';

/**
 * Crear reserva con asignación automática de mesa
 * Llama a la función RPC de Supabase que previene sobre-reservas
 */
export async function crearReserva({ nombre, email, telefono, fecha, hora, personas }) {
  if (!supabase) throw new Error('Sistema de reservas no disponible. Llama al 955 81 22 21.');

  const { data, error } = await supabase.rpc('crear_reserva', {
    p_nombre: nombre,
    p_email: email || '',
    p_telefono: telefono,
    p_fecha: fecha,
    p_hora: hora,
    p_personas: personas,
  });

  if (error) {
    console.error('Error al crear reserva:', error);
    throw new Error('Error al procesar la reserva. Inténtalo de nuevo.');
  }

  return data;
}

/**
 * Enviar email de confirmación vía Supabase Edge Function
 * Falla silenciosamente si la Edge Function no está configurada
 */
export async function enviarEmailConfirmacion({ nombre, email, fecha, hora, personas, mesa }) {
  try {
    console.log('Enviando email de confirmación a:', email);
    const { data, error } = await supabase.functions.invoke('send-confirmation-email', {
      body: { nombre, email, fecha, hora, personas, mesa },
    });
    if (error) {
      console.error('Email no enviado - error:', error);
    } else {
      console.log('Email enviado correctamente:', data);
    }
  } catch (err) {
    console.error('Email no enviado - excepción:', err);
  }
}

/**
 * Obtener mesas disponibles para una fecha y hora
 * Útil para mostrar disponibilidad al cliente
 */
export async function getMesasDisponibles(fecha, hora, personas) {
  // Obtener todas las mesas activas con capacidad suficiente
  const { data: mesas, error: mesasError } = await supabase
    .from('mesas')
    .select('id, nombre, capacidad')
    .eq('activa', true)
    .gte('capacidad', personas)
    .order('capacidad', { ascending: true });

  if (mesasError) throw mesasError;
  if (!mesas || mesas.length === 0) return 0;

  // No podemos leer reservas directamente (RLS), pero podemos
  // contar cuántas mesas totales hay vs capacidad general
  return mesas.length;
}
