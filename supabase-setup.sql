-- ============================================
-- SISTEMA DE RESERVAS - RESTAURANTE HERMANOS HERVÁS
-- Ejecutar en Supabase SQL Editor (Dashboard > SQL Editor)
-- ============================================

-- =====================
-- 1. TABLA: MESAS
-- Representa las mesas físicas reales del restaurante
-- =====================
CREATE TABLE mesas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre TEXT NOT NULL,
  capacidad INTEGER NOT NULL CHECK (capacidad > 0),
  activa BOOLEAN DEFAULT true,
  creada_en TIMESTAMPTZ DEFAULT now()
);

-- =====================
-- 2. TABLA: RESERVAS
-- =====================
CREATE TABLE reservas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre_cliente TEXT NOT NULL,
  email TEXT,
  telefono TEXT NOT NULL,
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  personas INTEGER NOT NULL CHECK (personas > 0),
  mesa_id UUID REFERENCES mesas(id),
  estado TEXT NOT NULL DEFAULT 'confirmada' CHECK (estado IN ('confirmada', 'cancelada')),
  creada_en TIMESTAMPTZ DEFAULT now()
);

-- =====================
-- 3. ÍNDICES para rendimiento
-- =====================
CREATE INDEX idx_reservas_fecha_hora ON reservas(fecha, hora);
CREATE INDEX idx_reservas_estado ON reservas(estado);
CREATE INDEX idx_reservas_mesa ON reservas(mesa_id);
CREATE INDEX idx_mesas_activa ON mesas(activa);

-- =====================
-- 4. FUNCIÓN: crear_reserva
-- Asigna mesa automáticamente y previene sobre-reservas
-- Se ejecuta con SECURITY DEFINER para bypass RLS
-- =====================
CREATE OR REPLACE FUNCTION crear_reserva(
  p_nombre TEXT,
  p_email TEXT,
  p_telefono TEXT,
  p_fecha DATE,
  p_hora TIME,
  p_personas INTEGER
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_mesa RECORD;
  v_reserva_id UUID;
BEGIN
  -- Buscar mesa disponible: capacidad suficiente, activa, no reservada en ese horario
  SELECT id, nombre, capacidad INTO v_mesa
  FROM mesas
  WHERE activa = true
    AND capacidad >= p_personas
    AND id NOT IN (
      SELECT mesa_id FROM reservas
      WHERE fecha = p_fecha
        AND hora = p_hora
        AND estado = 'confirmada'
        AND mesa_id IS NOT NULL
    )
  ORDER BY capacidad ASC  -- Priorizar mesa con capacidad más cercana
  LIMIT 1;

  -- Si no hay mesa disponible
  IF v_mesa.id IS NULL THEN
    RETURN json_build_object(
      'success', false,
      'error', 'no_availability'
    );
  END IF;

  -- Insertar reserva con mesa asignada
  INSERT INTO reservas (nombre_cliente, email, telefono, fecha, hora, personas, mesa_id, estado)
  VALUES (p_nombre, p_email, p_telefono, p_fecha, p_hora, p_personas, v_mesa.id, 'confirmada')
  RETURNING id INTO v_reserva_id;

  RETURN json_build_object(
    'success', true,
    'reserva_id', v_reserva_id,
    'mesa_nombre', v_mesa.nombre,
    'mesa_capacidad', v_mesa.capacidad
  );
END;
$$;

-- =====================
-- 5. ROW LEVEL SECURITY (RLS)
-- =====================
ALTER TABLE mesas ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservas ENABLE ROW LEVEL SECURITY;

-- MESAS: lectura pública (necesario para ver disponibilidad)
CREATE POLICY "mesas_select_public" ON mesas
  FOR SELECT USING (true);

-- MESAS: admin puede insertar
CREATE POLICY "mesas_insert_admin" ON mesas
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- MESAS: admin puede actualizar
CREATE POLICY "mesas_update_admin" ON mesas
  FOR UPDATE USING (auth.role() = 'authenticated');

-- MESAS: admin puede eliminar
CREATE POLICY "mesas_delete_admin" ON mesas
  FOR DELETE USING (auth.role() = 'authenticated');

-- RESERVAS: admin puede leer todas
CREATE POLICY "reservas_select_admin" ON reservas
  FOR SELECT USING (auth.role() = 'authenticated');

-- RESERVAS: admin puede actualizar estado
CREATE POLICY "reservas_update_admin" ON reservas
  FOR UPDATE USING (auth.role() = 'authenticated');

-- RESERVAS: admin puede eliminar
CREATE POLICY "reservas_delete_admin" ON reservas
  FOR DELETE USING (auth.role() = 'authenticated');

-- Permitir función RPC para usuarios anónimos y autenticados
GRANT EXECUTE ON FUNCTION crear_reserva TO anon;
GRANT EXECUTE ON FUNCTION crear_reserva TO authenticated;

-- =====================
-- 6. HABILITAR REALTIME
-- =====================
ALTER PUBLICATION supabase_realtime ADD TABLE reservas;

-- =====================
-- 7. DATOS INICIALES DE MESAS (ejemplo)
-- Ajusta los nombres y capacidades según tu restaurante
-- =====================
INSERT INTO mesas (nombre, capacidad) VALUES
  ('Mesa 1', 2),
  ('Mesa 2', 2),
  ('Mesa 3', 4),
  ('Mesa 4', 4),
  ('Mesa 5', 4),
  ('Mesa 6', 6),
  ('Mesa 7', 6),
  ('Mesa 8', 8),
  ('Mesa 9', 8),
  ('Mesa 10', 10);

-- =====================
-- 8. CREAR USUARIO ADMIN
-- Hazlo desde Supabase Dashboard > Authentication > Users > Add User
-- Email: tu-email@ejemplo.com
-- Password: tu-contraseña-segura
-- =====================
