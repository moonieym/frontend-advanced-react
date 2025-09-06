import { useHistory } from "../context/HistoryContext";

export const History = () => {
  const { state, dispatch } = useHistory();

  return (
    <div className="p-4 border rounded">
      <h2 className="font-bold text-lg mb-2">Historial</h2>
      {state.history.length === 0 ? (
        <p>No hay consultas previas.</p>
      ) : (
        <ul className="list-disc ml-5">
          {state.history.map((item, index) => (
            <li key={index}>
              <strong>Prompt:</strong> {item.prompt} <br />
              <strong>Respuesta:</strong> {item.response}
            </li>
          ))}
        </ul>
      )}
      {state.history.length > 0 && (
        <button
          className="mt-3 px-4 py-2 bg-red-500 text-white rounded"
          onClick={() => dispatch({ type: "CLEAR_HISTORY" })}
        >
          Borrar historial
        </button>
      )}
    </div>
  );
};

export default History;