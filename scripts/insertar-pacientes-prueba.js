/**
 * Script para insertar 4 pacientes de prueba en la base de datos
 * 
 * Este script crea 4 pacientes con datos completos y variados
 * para poder visualizarlos en el sistema.
 * 
 * Uso: node scripts/insertar-pacientes-prueba.js
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

// Configuración de la conexión
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'nutricionista_app',
    port: process.env.DB_PORT || 3308,
    timezone: 'Z'
};

// Obtener un profesional existente
async function getProfesional(connection) {
    const [rows] = await connection.execute('SELECT id, nombre FROM profesionales LIMIT 1');
    if (rows.length === 0) {
        throw new Error('No se encontró ningún profesional en la base de datos. Por favor, crea un profesional primero.');
    }
    return rows[0];
}

// Generar número de historia clínica único
async function generarNumeroHistoriaClinica(connection) {
    let numero;
    let intentos = 0;
    do {
        numero = 'HC-' + Math.floor(1000 + Math.random() * 9000);
        const [existentes] = await connection.execute(
            'SELECT id FROM usuarios WHERE numero_historia_clinica = ?',
            [numero]
        );
        if (existentes.length === 0) break;
        intentos++;
    } while (intentos < 100);
    return numero;
}

// Generar número de documento único
async function generarNumeroDocumento(connection) {
    let numero;
    let intentos = 0;
    do {
        numero = Math.floor(20000000 + Math.random() * 50000000).toString();
        const [existentes] = await connection.execute(
            'SELECT id FROM usuarios WHERE numero_documento = ?',
            [numero]
        );
        if (existentes.length === 0) break;
        intentos++;
    } while (intentos < 100);
    return numero;
}

// Calcular fecha de nacimiento basada en la edad
function calcularFechaNacimiento(edad) {
    const hoy = new Date();
    const añoNacimiento = hoy.getFullYear() - edad;
    const mes = Math.floor(Math.random() * 12);
    const dia = Math.floor(Math.random() * 28) + 1;
    return `${añoNacimiento}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
}

// Insertar pacientes de prueba
async function insertarPacientes() {
    let connection;
    
    try {
        console.log('🔄 Conectando a la base de datos...');
        connection = await mysql.createConnection(dbConfig);
        console.log('✅ Conexión establecida\n');

        // Obtener profesional
        console.log('📋 Obteniendo profesional...');
        const profesional = await getProfesional(connection);
        console.log(`✅ Profesional encontrado: ${profesional.nombre} (ID: ${profesional.id})\n`);

        // Definir pacientes de prueba
        const pacientes = [
            {
                apellido_nombre: 'González, María',
                tipo_documento: 'DNI',
                numero_documento: await generarNumeroDocumento(connection),
                numero_historia_clinica: await generarNumeroHistoriaClinica(connection),
                email: 'maria.gonzalez@email.com',
                telefono: '11-1234-5678',
                fecha_nacimiento: calcularFechaNacimiento(32),
                sexo: 'Femenino',
                estado_civil: 'Soltera',
                ocupacion: 'Profesora',
                domicilio: 'Av. Corrientes 1234',
                localidad: 'Buenos Aires',
                obra_social: 'OSDE',
                numero_afiliado: '12345678',
                grupo_sanguineo: 'A+',
                fecha_ingreso: new Date().toISOString().split('T')[0],
                observaciones: 'Paciente nueva, primera consulta programada para la próxima semana.'
            },
            {
                apellido_nombre: 'Pérez, Juan Carlos',
                tipo_documento: 'DNI',
                numero_documento: await generarNumeroDocumento(connection),
                numero_historia_clinica: await generarNumeroHistoriaClinica(connection),
                email: 'juan.perez@email.com',
                telefono: '11-2345-6789',
                fecha_nacimiento: calcularFechaNacimiento(45),
                sexo: 'Masculino',
                estado_civil: 'Casado',
                ocupacion: 'Ingeniero',
                domicilio: 'Calle San Martín 567',
                localidad: 'Córdoba',
                obra_social: 'Swiss Medical',
                numero_afiliado: '87654321',
                grupo_sanguineo: 'O+',
                fecha_ingreso: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                observaciones: 'Paciente en seguimiento, objetivo: ganancia de masa muscular.'
            },
            {
                apellido_nombre: 'Martínez, Ana Sofía',
                tipo_documento: 'DNI',
                numero_documento: await generarNumeroDocumento(connection),
                numero_historia_clinica: await generarNumeroHistoriaClinica(connection),
                email: 'ana.martinez@email.com',
                telefono: '11-3456-7890',
                fecha_nacimiento: calcularFechaNacimiento(28),
                sexo: 'Femenino',
                estado_civil: 'Soltera',
                ocupacion: 'Diseñadora Gráfica',
                domicilio: 'Av. Libertador 890',
                localidad: 'Buenos Aires',
                obra_social: 'Medifé',
                numero_afiliado: '11223344',
                grupo_sanguineo: 'B+',
                fecha_ingreso: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                observaciones: 'Consulta por plan alimentario para mejorar rendimiento deportivo.'
            },
            {
                apellido_nombre: 'Rodríguez, Carlos Alberto',
                tipo_documento: 'DNI',
                numero_documento: await generarNumeroDocumento(connection),
                numero_historia_clinica: await generarNumeroHistoriaClinica(connection),
                email: 'carlos.rodriguez@email.com',
                telefono: '11-4567-8901',
                fecha_nacimiento: calcularFechaNacimiento(52),
                sexo: 'Masculino',
                estado_civil: 'Divorciado',
                ocupacion: 'Comerciante',
                domicilio: 'Calle Mitre 234',
                localidad: 'Rosario',
                obra_social: 'IOMA',
                numero_afiliado: '55667788',
                grupo_sanguineo: 'AB+',
                fecha_ingreso: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                observaciones: 'Paciente con antecedentes de hipertensión, requiere plan bajo en sodio.'
            }
        ];

        console.log('📝 Insertando pacientes de prueba...\n');

        let insertados = 0;
        let errores = 0;

        for (const paciente of pacientes) {
            try {
                const query = `
                    INSERT INTO usuarios (
                        profesional_id, numero_documento, tipo_documento, numero_historia_clinica,
                        apellido_nombre, email, telefono, fecha_ingreso, fecha_nacimiento,
                        domicilio, localidad, obra_social, numero_afiliado,
                        sexo, grupo_sanguineo, estado_civil, ocupacion, rol, activo, observaciones
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'paciente', TRUE, ?)
                `;
                
                await connection.execute(query, [
                    profesional.id,
                    paciente.numero_documento,
                    paciente.tipo_documento,
                    paciente.numero_historia_clinica,
                    paciente.apellido_nombre,
                    paciente.email,
                    paciente.telefono,
                    paciente.fecha_ingreso,
                    paciente.fecha_nacimiento,
                    paciente.domicilio,
                    paciente.localidad,
                    paciente.obra_social,
                    paciente.numero_afiliado,
                    paciente.sexo,
                    paciente.grupo_sanguineo,
                    paciente.estado_civil,
                    paciente.ocupacion,
                    paciente.observaciones
                ]);
                
                console.log(`✅ Paciente insertado: ${paciente.apellido_nombre}`);
                console.log(`   📋 HC: ${paciente.numero_historia_clinica} | 📧 ${paciente.email} | 📞 ${paciente.telefono}`);
                insertados++;
            } catch (error) {
                console.error(`❌ Error insertando paciente ${paciente.apellido_nombre}:`, error.message);
                errores++;
            }
        }

        console.log(`\n📊 Resumen:`);
        console.log(`   ✅ Pacientes insertados: ${insertados}`);
        console.log(`   ❌ Errores: ${errores}`);
        console.log(`\n✨ ¡Proceso completado! Los pacientes ya están disponibles en el sistema.`);

    } catch (error) {
        console.error('❌ Error en el script:', error.message);
        if (error.stack) {
            console.error('Stack trace:', error.stack);
        }
        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
            console.log('\n🔌 Conexión cerrada');
        }
    }
}

// Ejecutar el script
if (require.main === module) {
    insertarPacientes()
        .then(() => {
            console.log('\n✅ Script ejecutado exitosamente');
            process.exit(0);
        })
        .catch((error) => {
            console.error('\n❌ Error fatal:', error);
            process.exit(1);
        });
}

module.exports = { insertarPacientes };

