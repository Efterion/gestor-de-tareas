Proyecto desarrollado con Angular para practicar una base sólida de programación, organización del código y creación de interfaces funcionales.

Descripción del proyecto

Esta aplicación es un gestor de tareas sencillo, pensado para practicar y mostrar habilidades reales de desarrollo frontend con Angular.

El objetivo del proyecto es construir una aplicación limpia, bien estructurada y fácil de explicar, priorizando la lógica de programación y la separación de responsabilidades por encima de la complejidad.

Actualmente el usuario puede crear tareas, visualizarlas en una lista, cambiar su estado y eliminarlas. Además, las tareas se guardan en el navegador para que no se pierdan al recargar la página.


Funcionalidades implementadas hasta ahora

Gestión de tareas
- Crear nuevas tareas mediante formulario
- Validar campos obligatorios
- Mostrar las tareas en una lista
- Marcar tareas como completadas o pendientes
- Eliminar tareas

Persistencia de datos
- Guardado automático en localStorage
- Carga automática de tareas al iniciar la aplicación
- Datos persistentes al recargar el navegador

Estructura del proyecto
- Arquitectura organizada por funcionalidades
- Componentes standalone
- Separación entre componentes de presentación y lógica
- Servicio central para gestionar el estado de las tareas


Tecnologías utilizadas

- Angular
- TypeScript
- SCSS
- RxJS
- Reactive Forms
- localStorage


Estructura principal del proyecto


src/
  app/
    core/
      services/
        task.service.ts
    features/
      tasks/
        components/
          task-form/
          task-item/
          task-list/
        models/
          task.model.ts
        pages/
          tasks-page/
    app.component.ts
    app.component.html
    app.component.scss
    app.routes.ts


Organización del código

TaskService
Centraliza la lógica de las tareas:
- obtener tareas
- añadir tareas
- cambiar el estado
- eliminar tareas
- guardar en localStorage

TaskForm
Se encarga del formulario de creación:
- recoge los datos del usuario
- valida los campos
- emite la nueva tarea al componente padre

TaskList
Se encarga de mostrar el listado de tareas.

TaskItem
Representa una tarea individual y gestiona las acciones de interacción.

TasksPage
Coordina la página principal y conecta los componentes con el servicio.

Qué demuestra este proyecto

Con este proyecto estoy practicando y demostrando:

- uso de Angular con componentes standalone
- creación de formularios reactivos
- validación de datos
- tipado con TypeScript
- separación de responsabilidades
- uso de servicios para centralizar la lógica
- persistencia de datos en el navegador
- estructura limpia de proyecto

Estado actual

En este momento el proyecto ya permite:

- crear tareas
- visualizarlas
- cambiar su estado
- eliminarlas
- conservar la información con localStorage

Próximas mejoras

En las siguientes versiones del proyecto voy a añadir nuevas funcionalidades para seguir ampliándolo.

Próximamente
- opción de buscador para localizar tareas más fácilmente
- filtros por estado o prioridad
- edición de tareas
- mejoras visuales y de experiencia de usuario
