(() => {
  // Ejemplo
  // Archivos a evaluar - files to evaluate
  const filesToEvaluate = [
    { id: 1, eliminated: false },
    { id: 2, eliminated: false },
    { id: 3, eliminated: true },
    { id: 4, eliminated: false },
    { id: 5, eliminated: false },
    { id: 7, eliminated: true },
  ];

  // Archivos marcados para borrar - files to delete
  const filesToEliminate = filesToEvaluate.map((file) => file.eliminated);

  // Confuso
  class AbstractUser {}
  class UserMixin {}
  class UserImplementation {}
  interface IUser {}

  // Mejor
  class User {}
  interface User {}

  // Todo: Tarea

  // día de hoy - today
  const toDay = new Date();

  // días transcurridos - elapsed time in days
  const daysElapsed: number = 23;

  // número de archivos en un directorio - number of files in directory
  const filesToDirectory = 33;

  // primer nombre - first name
  const firstName = "Fernando";

  // primer apellido - last name
  const lastName = "Herrera";

  // días desde la última modificación - days since modification
  const lastDayModification = 12;

  // cantidad máxima de clases por estudiante - max classes per student
  const classMaxToStudent = 6;
})();
