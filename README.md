# 📚 Temario del Proyecto

Este repositorio contiene el desarrollo paso a paso de una aplicación web con **React en el frontend** y **Express en el backend**. Cada rama (`parte-1`, `parte-2`, etc.) corresponde a un tema o módulo independiente del curso.

El objetivo es aprender desde la configuración inicial del proyecto hasta la implementación de un backend con Express, bases de datos y consumo de IA mediante Ollama.

---

## Índice de Partes

### Parte 1: React Hook Form y Validación de Formularios Avanzada
**Rama:** `parte-1`  
**Descripción:** Implementación de formularios en React utilizando **React Hook Form** y técnicas avanzadas de validación. Configuración inicial del proyecto, instalación de **Tailwind CSS** y creación de un diseño básico para la interfaz de usuario.

### Parte 2: Consumo de APIs (`useEffect`)
**Rama:** `parte-2`  
**Descripción:** Uso de **useEffect** en React para consumir APIs y manejar datos asíncronos. Creación de un **custom hook** de Ollama y manejo de llamadas a Ollama.

### Parte 3: State Management con `useContext`
**Rama:** `parte-3`  
**Descripción:** Gestión del **estado global** en React utilizando el hook `useContext`.  
Incluye:
- Creación de `ChatContext.jsx` con `createContext` y `ChatProvider`.
- Consumo del contexto en `History.jsx` usando `useContext` o un hook personalizado `useHistory`.
- Integración del `Provider` en `main.jsx` para envolver la aplicación completa.

### Parte 4: El Servidor, ¿Qué hay en el Backend?
**Rama:** `parte-4`  
**Descripción:** Introducción a los conceptos básicos del desarrollo backend y su importancia en una aplicación web. Explicación de **middleware** y su utilidad en los servidores.

### Parte 5: Creando un Servidor con Express
**Rama:** `parte-5`  
**Descripción:** Creación de un **servidor básico** utilizando el framework **Express** de Node.js.

### Parte 6: Qué es un API REST
**Rama:** `parte-6`  
**Descripción:** Explicación y creación de un primer **endpoint en Express**. Se pasa la función de Ollama al servidor como ejemplo inicial de consumo de IA desde el backend.

### Parte 7: Creando un CRUD Básico con Express
**Rama:** `parte-7`  
**Descripción:** Implementación de operaciones **CRUD** (Crear, Leer, Actualizar, Eliminar) utilizando Express. Uso de **Lowdb** para crear un CRUD completo de las funciones de `globalReducer`.

### Parte 8: Servicios de Base de Datos: MongoDB
**Rama:** `parte-8`  
**Descripción:** Implementación de **MongoDB** como base de datos. Uso de **dotenv** para configurar variables de entorno y gestionar credenciales de manera segura.

