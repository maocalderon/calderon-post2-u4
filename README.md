# Laboratorio: Formulario de Registro con Validación Avanzada
**Estudiante:** Mauricio Calderon  
**Curso:** Programación Web - Unidad 4  
**Institución:** Universidad de Santander (UDES)

## Descripción del Proyecto
[cite_start]Este proyecto implementa un formulario de registro de usuarios con un sistema de validación integral en el lado del cliente[cite: 926]. [cite_start]Combina la **Constraint Validation API** nativa del navegador con lógica personalizada en JavaScript para garantizar la integridad de los datos antes del envío[cite: 926, 927].

## Características Técnicas
- [cite_start]**Validación Multicapa:** Uso de atributos HTML5, expresiones regulares (Regex) y validación manual[cite: 926, 927].
- [cite_start]**Retroalimentación en Tiempo Real:** Implementación del evento `blur` para validar campos individualmente cuando el usuario interactúa[cite: 1111].
- [cite_start]**Seguridad de Contraseñas:** Validador con Regex que exige al menos una mayúscula y un número[cite: 1072, 1073].
- [cite_start]**Interfaz Dinámica:** Cambio de clases CSS (`valido`/`invalido`) para retroalimentación visual inmediata[cite: 993, 1019].


## Evidencias de Funcionalidad (Checkpoints)
| Checkpoint | Descripción | Captura |
|---|-|---|
| **01** | Validación al intentar enviar el formulario vacío |
| **02** | Validación en tiempo real (error al salir del campo) | 
| **03** | Registro exitoso y mensaje de confirmación | 
| **04** | Indicador de fortaleza de contraseña (Débil a Fuerte) | 

---