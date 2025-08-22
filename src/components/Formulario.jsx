import { useForm } from "react-hook-form";

function Formulario() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = data => {
    console.log("Datos del formulario:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
      <div>
        <label>Nombre:</label>
        <input {...register("nombre", { required: true })} className="border p-1" />
        {errors.nombre && <p className="text-red-500">Este campo es obligatorio</p>}
      </div>

      <div>
        <label>Correo:</label>
        <input type="email" {...register("correo", { required: true })} className="border p-1" />
        {errors.correo && <p className="text-red-500">Correo requerido</p>}
      </div>

      <button type="submit" className="bg-blue-500 text-white p-2 rounded">Enviar</button>
    </form>
  );
}

export default Formulario;

