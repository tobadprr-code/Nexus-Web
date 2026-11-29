import Image from "next/image";

interface Captura {
  src: string;
  ancho: number;
  alto: number;
  alt: string;
  priority?: boolean;
  sizes?: string;
}

/** Notebook con la pantalla del sistema. */
export function Notebook({ captura, className = "" }: { captura: Captura; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="rounded-[18px] bg-[#0f1b2d] p-[1.4%] shadow-[0_40px_80px_-40px_rgba(10,42,77,0.55)] ring-1 ring-black/10">
        <div className="overflow-hidden rounded-[10px] bg-white">
          <Image src={captura.src} width={captura.ancho} height={captura.alto} alt={captura.alt} priority={captura.priority}
            sizes={captura.sizes ?? "(min-width: 1024px) 640px, 100vw"} className="block h-auto w-full" />
        </div>
      </div>
      <div className="relative mx-[-4%] h-3 rounded-b-[14px] bg-gradient-to-b from-[#dfe6ee] to-[#b9c4d1] shadow-[0_10px_24px_-12px_rgba(10,42,77,0.5)]">
        <div className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-lg bg-[#aab6c4]" />
      </div>
    </div>
  );
}

/** Tablet acostada con la pantalla del sistema. */
export function Tablet({ captura, className = "" }: { captura: Captura; className?: string }) {
  return (
    <div className={`rounded-[28px] bg-[#0f1b2d] p-[2.2%] shadow-[0_40px_80px_-40px_rgba(10,42,77,0.55)] ring-1 ring-black/10 ${className}`}>
      <div className="overflow-hidden rounded-[16px] bg-white">
        <Image src={captura.src} width={captura.ancho} height={captura.alto} alt={captura.alt}
          sizes={captura.sizes ?? "(min-width: 1024px) 600px, 100vw"} className="block h-auto w-full" />
      </div>
    </div>
  );
}

/** Ventana del sistema (como se abre en la compu). */
export function Ventana({ captura, className = "" }: { captura: Captura; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[20px] border border-kine-line bg-white shadow-[0_30px_70px_-40px_rgba(10,42,77,0.5)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-kine-line bg-[#f8fafc] px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs font-semibold text-kine-muted">Nexus Kine</span>
      </div>
      <Image src={captura.src} width={captura.ancho} height={captura.alto} alt={captura.alt}
        sizes={captura.sizes ?? "(min-width: 1280px) 1150px, 100vw"} className="block h-auto w-full" />
    </div>
  );
}
