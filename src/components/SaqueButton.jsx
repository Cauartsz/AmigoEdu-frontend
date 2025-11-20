export default function SaqueButton() {

  const saque = () => {
    alert("Saque solicitado com sucesso!");
  };

  return (
    <button
      onClick={saque}
      className="
        bg-sky-600 text-white hover:bg-sky-700
        h-11 sm:h-12 
        w-full sm:w-auto
        px-5 sm:px-7
        text-sm sm:text-base
        rounded-3xl shadow-sm
        flex justify-center items-center
        whitespace-nowrap
        transition-all
        focus:outline-none focus:ring-2 focus:ring-sky-300
      "
    >
      Solicite seu saque
    </button>
  );
}
