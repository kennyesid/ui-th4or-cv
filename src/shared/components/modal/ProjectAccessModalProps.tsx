
import React from "react";
import { FaWhatsapp } from "react-icons/fa";
// import { FileText, LockKeyhole, ExternalLink } from "lucide-react";
import { FiFileText, FiLock, FiExternalLink } from "react-icons/fi";
import { ResponsiveModal } from "./ResponsiveModal";

export interface ProjectAccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    projectName: string;
    cvUrl?: string;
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

                {/* Icono principal */}
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 text-[#052A3D]">
                    <FiLock size={30} />
                </div>

                <div className="space-y-2">
                    <h4 className="text-lg font-bold text-slate-800">
                        {isSpanish
                            ? "¡Este proyecto está disponible para explorar!"
                            : "This project is available to explore!"}
                    </h4>

                    <p className="text-sm text-slate-500 leading-relaxed">
                        {isSpanish
                            ? "Para acceder a esta plataforma necesitas credenciales de visitante. Puedes solicitarlas directamente por WhatsApp o encontrarlas en mi currículum vitae."
                            : "To access this platform, you need visitor credentials. You can request them directly through WhatsApp or find them in my CV."}
                    </p>
                </div>

                {/* Solicitud por WhatsApp */}
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-green-500/20 active:scale-[0.98]"
                >
                    <FaWhatsapp size={23} />

                    <span>
                        {isSpanish
                            ? "Solicitar credenciales por WhatsApp"
                            : "Request credentials via WhatsApp"}
                    </span>

                    <FiExternalLink size={16} />
                </a>

                {/* Acceso al CV */}
                {cvUrl && (
                    <a
                        href={cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-3 w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-all duration-200"
                    >
                        <FiFileText size={20} />

                        <span>
                            {isSpanish
                                ? "Consultar credenciales en mi CV"
                                : "Find credentials in my CV"}
                        </span>

                        <FiExternalLink size={16} />
                    </a>
                )}

                <p className="text-xs text-slate-400">
                    {isSpanish
                        ? "Gracias por tu interés en conocer mis proyectos."
                        : "Thank you for your interest in my projects."}
                </p>
            </div>
        </ResponsiveModal>
    );
};

export default ProjectAccessModal;
