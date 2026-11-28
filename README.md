# 🚗 CarShareMallorca (mallorca-mob)

> **Plataforma colaborativa de alta ocupación para residentes de Mallorca diseñada para descongestionar la Vía de Cintura (Ma-20) mediante trayectos compartidos incentivados.**

[![GitHub Pages](https://img.shields.io/badge/Demo-GitHub%20Pages-4285F4?style=for-the-badge&logo=github)](https://lupallas.github.io/mallorca-mob/)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-34A853?style=for-the-badge)](LICENSE)
[![Datos Abiertos](https://img.shields.io/badge/Open%20Data-Consell%20de%20Mallorca%20%2F%20STOM-FBBC05?style=for-the-badge)](https://open-data.stomallorca.com/en/dataset/movilidad)

---

## 📋 Ficha Técnica del Proyecto

### 1. ¿Qué es en una línea?
**CarShareMallorca** es una plataforma móvil y web colaborativa exclusiva para residentes que conecta a conductores y pasajeros con rutas coincidentes hacia Palma, reduciendo el tráfico diario en la Vía de Cintura.

### 2. ¿A quién ayudo?
Ayuda directamente a:
- **Estudiantes universitarios y de FP**: Que se desplazan diariamente desde municipios de la Part Forana (Inca, Manacor, Sa Pobla, Andratx, Llucmajor) hacia el campus de la **UIB** o centros educativos de Palma.
- **Trabajadores en horas punta (07:30 - 09:30)**: Empleados con destino al centro neurálgico de Palma, polígonos industriales (**Son Castelló**, **Can Valero**), parques tecnológicos (**ParcBit**) y complejos hospitalarios (**Son Espases**, **Son Llàtzer**).
- **Residentes en municipios periféricos**: Que sufren atascos recurrentes, carecen de frecuencias directas de tren/bus o afrontan un elevado gasto en combustible y estacionamiento.

### 3. ¿Qué problema tiene en una frase?
*La Vía de Cintura de Mallorca (Ma-20) soporta más de 170.000 vehículos diarios con una tasa de ocupación media crítica de sólo 1,12 personas por vehículo, colapsando los accesos a Palma y generando pérdidas millonarias en tiempo y toneladas de emisiones.*

### 4. ¿Qué he construido y cómo se usa?
Se ha desarrollado un **prototipo funcional completo con landing page interactiva, motor de simulación de tráfico abierto y flujo de emparejamiento**:
1. **Publicación / Búsqueda de trayecto**: El residente indica su origen periférico (ej. Andratx, Inca, Manacor), destino en Palma y franja horaria matinal.
2. **Emparejamiento inteligente de residentes**: El algoritmo agrupa a residentes verificados mediante certificado de residencia/DNI para garantizar confianza y seguridad vecinal.
3. **Ruta y parada coordinada**: Muestra el punto de encuentro óptimo (parkings disuasorios o rotondas principales de acceso a las autovías Ma-1, Ma-13 y Ma-19).
4. **Sistema de Puntos Verdes Insulares**: Cada kilómetro compartido genera puntos canjeables en:
   - Descuentos en bonos de aparcamiento público (**SMAP** Palma).
   - Bonificaciones en estaciones de combustible locales.
   - Vales de compra en comercios de proximidad de los municipios participantes.

### 5. ¿Qué mejora cuantificable aporta?
Tomando como base un escenario de adopción del 12 % de residentes conmutadores:
- **Reducción de congestión**: **-6,3 % de vehículos** directos en hora punta en la Vía de Cintura (más de **4.630 coches menos** por franja horaria).
- **Ahorro de tiempo**: Entre **6 y 18 minutos ahorrados por viaje**, al desinflar el cuello de botella en los accesos de Son Hugo, Génova y Buenos Aires.
- **Impacto ambiental**: **1.181,7 toneladas de CO₂ evitadas al año**.
- **Ahorro económico directo**: Más de **100 €/mes de ahorro neto** por residente en concepto de gasolina compartida y parkings.

### 6. ¿Qué es simulado?
La reducción de tráfico, los tiempos y las emisiones se calculan mediante el script [`simulate.js`](simulate.js), el cual procesa datos reales de aforos vehiculares en las autovías de acceso insular procedentes del portal de datos abiertos de Mallorca ([`traffic_example.csv`](traffic_example.csv), basado en **STOM Open Data** y **Consell de Mallorca**). Utiliza la función de retraso BPR (*Bureau of Public Roads*) para modelar cómo una disminución del 6-12% en volumen de vehículos desbloquea la capacidad fluida de la vía.

### 7. ¿Cómo probarlo?
- **En la web (GitHub Pages)**: Accede directamente a [https://lupallas.github.io/mallorca-mob/](https://lupallas.github.io/mallorca-mob/) para explorar la landing interactiva, probar el simulador de rutas en tiempo real y ver las pantallas de la app.
- **En local**:
  ```bash
  # 1. Clonar el repositorio
  git clone https://github.com/lupallas/mallorca-mob.git
  cd mallorca-mob

  # 2. Ejecutar la simulación con Node.js
  node simulate.js

  # 3. Abrir la demo visual en el navegador
  # En Windows:
  start index.html
  # En Mac/Linux:
  # open index.html o xdg-open index.html
  ```

---

## 🎯 Alineación con Criterios de Evaluación

| Criterio | Peso | Implementación en este prototipo |
| :--- | :---: | :--- |
| **Impacto real en residentes** | **35%** | Centrado al 100% en residentes habituales (no turistas de alquiler), combatiendo el punto crítico de la isla: la Vía de Cintura. Incluye incentivos directos en servicios locales de Mallorca. |
| **Utilidad demostrable** | **30%** | Demostración matemática mediante `simulate.js` con datos de aforo de la Ma-20. Simulador interactivo en la web para calcular el ahorro exacto según municipio de origen. |
| **Creatividad** | **20%** | Gamificación insular con "Puntos Verdes", integración de parkings disuasorios comarcales y verificación de residencia para fomentar confianza vecinal frente a apps genéricas. |
| **Calidad de prototipo** | **15%** | Interfaz limpia inspirada en Stack Overflow Survey con paleta de colores de Google, mockups de alta fidelidad, demo animada, código modular y repositorio listo para despliegue. |

---

## 📁 Estructura del Repositorio

```text
mallorca-mob/
├── assets/
│   ├── mock_home.png        # Pantalla de inicio y resumen de saldo
│   ├── mock_trip.png        # Formulario de ruta compartida Ma-20
│   ├── mock_profile.png     # Perfil de residente, Puntos Verdes y canjes
│   └── demo.gif             # Animación del flujo completo de emparejamiento
├── index.html               # Landing page interactiva y simulador web
├── styles.css               # Estilos modernos (Google Palette + Stack Overflow Survey)
├── simulate.js              # Algoritmo de simulación de reducción de tráfico (Node.js)
├── traffic_example.csv      # Dataset de aforos de tráfico (Consell de Mallorca / STOM)
├── LICENSE                  # Licencia de código abierto MIT
└── README.md                # Ficha oficial del proyecto
```

---
*Desarrollado para el reto de innovación en movilidad sostenible de Mallorca.*
