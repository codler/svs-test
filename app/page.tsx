import Image from "next/image";
import { Game } from "../components/Game";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <main className="max-w-xl rounded-2xl bg-white p-10 shadow-lg text-center">
        <Image
          src="/svs-logo.png"
          alt="Svenska Spel"
          width={384}
          height={192}
          priority
          className="mx-auto mb-10 h-48 w-auto"
        />
        <h1 className="text-3xl font-bold text-gray-900">
          Nummerspel
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Välj tio nummer eller slumpa fram en rad, och rätta mot en korrekt rad.
        </p>
        <div className="mt-8">
          <Game />
        </div>
      </main>
    </div>
  );
}
