
import React from "react";
import { FaWhatsapp } from "react-icons/fa";
// import { FileText, LockKeyhole, ExternalLink } from "lucide-react";
import { FiFileText, FiLock, FiExternalLink } from "react-icons/fi";
import { ResponsiveModal } from "./ResponsiveModal";

export interface ProjectAccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    projectName: string;
    cvUrl?: string | null;
    isSpanish?: boolean;
}

const WHATSAPP_NUMBER = "59160012206";

const ProjectAccessModal: React.FC<ProjectAccessModalProps> = ({
    isOpen,
    onClose,
    projectName,
    cvUrl,
    isSpanish = true,
}) => {
    const message = isSpanish
        ? `Hola, estoy visitando tu portafolio y me interesa conocer el proyecto "${projectName}". ¿Podrías facilitarme las credenciales de acceso como visitante para poder explorar la plataforma? Muchas gracias.`
        : `Hello, I'm visiting your portfolio and I'm interested in exploring the "${projectName}" project. Could you please provide me with visitor access credentials? Thank you.`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    return (
        <ResponsiveModal
            isOpen={isOpen}
            onClose={onClose}
            onConfirm={() => { }}
            title={isSpanish ? "Acceso al proyecto" : "Project access"}
            subtitle={projectName}
            size="md"
            cancelText={isSpanish ? "Cerrar" : "Close"}
            enableButtonConfirm={false}
        >
            <div className="flex flex-col items-center text-center gap-4">

                {/* Icono principal
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 text-[#052A3D]">
                    <FiLock size={30} />
                </div>
 */}
                <div className="space-y-2">
                    <h4
                        className="font-bold leading-snug"
                        style={{ fontSize: "2rem", fontWeight: 700, color: "#02253d" }}
                    >
                        {isSpanish
                            ? "¡Este proyecto está disponible para explorar!"
                            : "This project is available to explore!"}
                    </h4>

                    <p
                        className="font-normal text-slate-600 leading-relaxed"
                        style={{
                            fontSize: "1.6rem",
                            fontWeight: 400,
                            color: "#475569",
                            lineHeight: 1.625,
                            textAlign: "justify"
                        }}
                    >
                        {isSpanish
                            ? "Para acceder a esta plataforma necesitas credenciales de visitante. Puedes solicitarlas directamente por WhatsApp o encontrarlas en mi currículum vitae."
                            : "To access this platform, you need visitor credentials. You can request them directly through WhatsApp or find them in my CV."}
                    </p>
                </div>

                {/* Solicitud por WhatsApp */}
                <div className="flex flex-col items-center gap-2 w-full">
                    {/* <p
                        className="text-slate-600 font-medium text-center"
                        style={{ fontSize: "1.35rem" }}
                    >
                        {isSpanish
                            ? "Clic en el ícono para solicitar credenciales"
                            : "Click the icon to request credentials"}
                    </p> */}

                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-3 w-full px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-green-500/20 active:scale-[0.98]"
                        style={{ fontSize: "1.6rem" }}
                    >
                        <span style={{ color: "#02253d", fontWeight: 600 }}>
                            {isSpanish
                                ? "Clic en el ícono para solicitar credenciales"
                                : "Click the icon to request credentials via WhatsApp"}
                        </span>
                        {" "}
                        <FaWhatsapp size={26} style={{ color: "#11C829", flexShrink: 0 }} />
                    </a>
                </div>
                <br />
                {cvUrl && (
                    <a
                        href={cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2.5 w-full px-5 py-3 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 font-semibold transition-all duration-200"
                        style={{ fontSize: "1.5rem", color: "#02253d" }}
                    >
                        <FiExternalLink size={18} style={{ color: "#02253d", flexShrink: 0 }} />
                        <span style={{ color: "#02253d", fontWeight: 600 }}>
                            {isSpanish ? "Ver repositorio del proyecto" : "View project repository"}
                        </span>
                    </a>
                )}
                {/* <br />
                <p className="text-xs text-slate-400">
                    {isSpanish
                        ? "Gracias por tu interés en conocer mis proyectos."
                        : "Thank you for your interest in my projects."}
                </p> */}
            </div>
        </ResponsiveModal>
    );
};

export default ProjectAccessModal;
