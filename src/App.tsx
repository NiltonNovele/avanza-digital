import MainLayout from "./LayOuts/Main/MainLayout";
import { Outlet } from "react-router";

function App() {
  return (
    <div className='flex min-h-svh flex-col items-center justify-center bg-background text-foreground'>
      <MainLayout>
        <Outlet />
      </MainLayout>
    </div>
  );
}

export default App;


// import { useState } from "react";
// import MainLayout from "./LayOuts/Main/MainLayout";
// import { Outlet } from "react-router";

// function App() {
//   const [lang, setLang] = useState<"es" | "en">("es"); // Default Spanish

//   const toggleLang = () => setLang(lang === "es" ? "en" : "es");

//   const messages = {
//     es: {
//       title: "Demo Avanza Digital Trancado",
//       description:
//         "Por favor, entre em contacto com a Synctechx para desbloquear o seu projeto.",
//       contact: {
//         email: "suporte@synctechx.com",
//         phone: "+258 84 752 9665",
//       },
//       toggleLabel: "English",
//     },
//     en: {
//       title: "Avanza Digital Demo Locked",
//       description:
//         "Please contact Synctechx to unlock your project.",
//       contact: {
//         email: "suporte@synctechx.com",
//         phone: "+258 84 752 9665",
//       },
//       toggleLabel: "Portugues",
//     },
//   };

//   const { title, description, contact, toggleLabel } = messages[lang];

//   return (
//     <div className="relative flex min-h-screen flex-col items-center justify-center bg-background text-foreground">

//       {/* Contenido principal con blur */}
//       <div className="absolute inset-0 z-10 backdrop-blur-sm bg-white/30 flex flex-col items-center justify-center px-4 text-center gap-4">
//         <h1 className="text-3xl font-bold mb-2 text-red-600">{title}</h1>
//         <p className="text-lg text-gray-700">{description}</p>
//         <p className="text-md text-gray-700">
//           <span className="font-semibold">Email:</span> {contact.email} <br />
//           <span className="font-semibold">Telefone:</span> {contact.phone}
//         </p>
//         <button
//           onClick={toggleLang}
//           className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow"
//         >
//           {toggleLabel}
//         </button>
//       </div>

//       {/* Contenido original de la app */}
//       <div className="blur-sm pointer-events-none w-full">
//         <MainLayout>
//           <Outlet />
//         </MainLayout>
//       </div>
//     </div>
//   );
// }

// export default App;
