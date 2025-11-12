# Análisis de Base de Datos para Railway

## Resumen
Se ha realizado un análisis completo de la base de datos para verificar que esté lista para el despliegue en Railway. Se han corregido todas las discrepancias entre `schema.sql` y `config/db.js`.

## Cambios Realizados

### 1. Tabla `consultas`
**Problema:** La definición en `db.js` no incluía los campos para pacientes externos ni los campos adicionales de historia clínica.

**Solución:** Actualizada para incluir:
- `usuario_id` ahora es `NULL` (permite pacientes externos)
- Campos de pacientes externos: `paciente_externo_nombre`, `paciente_externo_telefono`, `paciente_externo_email`
- Campos adicionales: `fecha_consulta`, `motivo_consulta`, `evaluacion`, `plan_tratamiento`, `observaciones`
- Constraint `chk_paciente_valido` para validar que al menos uno de los dos tipos de paciente esté presente
- Índices adicionales: `idx_fecha_consulta`, `idx_paciente_externo_nombre`
- Foreign key `usuario_id` ahora usa `ON DELETE SET NULL` en lugar de `ON DELETE CASCADE`

### 2. Tabla `historia_clinica_resumen`
**Problema:** Incluía campos `total_documentos` y `ultimo_documento` que no están en `schema.sql`.

**Solución:** Removidos estos campos para coincidir con `schema.sql`.

### 3. Tablas Faltantes en `createAllTables`
**Problema:** Faltaban las tablas `plan_comidas`, `laboratorios`, `resultados_laboratorio`, y `plan_asignaciones` en la función `createAllTables`.

**Solución:** Agregadas todas las tablas faltantes con sus definiciones completas.

### 4. Tablas Faltantes en `createMissingTables`
**Problema:** La función `createMissingTables` tenía definiciones incorrectas o incompletas para varias tablas.

**Solución:** Actualizadas todas las definiciones para coincidir con `schema.sql`:
- `horarios_disponibles`: Agregado `duracion_minutos` y constraints
- `excepciones_horarios`: Corregida estructura
- `consultas`: Actualizada con todos los campos necesarios
- `antecedentes`: Corregida estructura
- `evoluciones`: Corregida estructura
- Agregadas: `plan_comidas`, `laboratorios`, `resultados_laboratorio`, `plan_asignaciones`

## Estructura Final de Tablas

La base de datos incluye las siguientes 14 tablas:

1. ✅ `profesionales` - Nutricionistas
2. ✅ `usuarios` - Pacientes
3. ✅ `horarios_disponibles` - Horarios de atención
4. ✅ `excepciones_horarios` - Días no laborales
5. ✅ `consultas` - Turnos/Consultas (con soporte para pacientes externos)
6. ✅ `antecedentes` - Antecedentes médicos
7. ✅ `antropometria` - Mediciones antropométricas
8. ✅ `evoluciones` - Evoluciones médicas
9. ✅ `planes_alimentacion` - Planes de alimentación
10. ✅ `historia_clinica_resumen` - Resumen optimizado de historia clínica
11. ✅ `plan_comidas` - Comidas de los planes
12. ✅ `laboratorios` - Estudios de laboratorio
13. ✅ `resultados_laboratorio` - Resultados de laboratorio
14. ✅ `plan_asignaciones` - Asignaciones de planes a pacientes

## Configuración para Railway

### Variables de Entorno Requeridas

```env
DB_HOST=tu-host-railway.mysql.railway.app
DB_USER=root
DB_PASSWORD=tu-password
DB_NAME=nutricionista_app
DB_PORT=3306
```

**Nota:** Railway normalmente usa el puerto `3306` para MySQL. El código actual tiene `3308` como default, pero esto se sobrescribe con la variable de entorno `DB_PORT`.

### Proceso de Inicialización

El sistema incluye inicialización automática de la base de datos:

1. **Al iniciar la aplicación**, `initializeDatabase()` se ejecuta automáticamente
2. **Crea la base de datos** si no existe (con charset `utf8mb4`)
3. **Verifica tablas existentes** y crea las faltantes
4. **Maneja errores** de forma robusta

### Características de Seguridad

- ✅ Charset `utf8mb4` para soporte completo de Unicode
- ✅ Foreign keys con `ON DELETE CASCADE` o `ON DELETE SET NULL` según corresponda
- ✅ Constraints para validación de datos
- ✅ Índices optimizados para consultas frecuentes
- ✅ Pool de conexiones con límite de 10 conexiones

## Verificación

Para verificar que todo está correcto:

1. ✅ Todas las tablas en `schema.sql` están en `db.js`
2. ✅ Todas las tablas en `db.js` están en `schema.sql`
3. ✅ Los campos coinciden entre ambos archivos
4. ✅ Los índices y constraints están presentes
5. ✅ Las foreign keys están correctamente definidas

## Próximos Pasos

1. **Configurar variables de entorno en Railway** con los valores de conexión a MySQL
2. **Desplegar la aplicación** - La base de datos se inicializará automáticamente
3. **Verificar logs** para confirmar que todas las tablas se crearon correctamente
4. **Ejecutar migraciones** si es necesario (aunque el sistema debería crear todo automáticamente)

## Notas Importantes

- El sistema está diseñado para crear la base de datos automáticamente en el primer despliegue
- Si la base de datos ya existe, solo creará las tablas faltantes
- Las migraciones en `sql/migrations/` son opcionales y se pueden ejecutar manualmente si es necesario
- El código maneja errores de forma robusta y proporciona mensajes claros en los logs

