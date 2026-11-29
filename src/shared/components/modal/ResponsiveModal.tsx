
import * as React from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";

export type ModalSize = "sm" | "md" | "lg" | "xl" | "4xl" | "full";

export interface ResponsiveModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    subtitle?: string;
    size?: ModalSize;
    children: React.ReactNode;
    confirmText?: string;
    cancelText?: string;
    isProcessing?: boolean;
    enableButtonConfirm?: boolean;
}

const sizeClasses: Record<ModalSize, string> = {
    sm: "400px",
    md: "500px",
    lg: "600px",
    xl: "700px",
    "4xl": "1100px",
    full: "95vw",
};

export function ResponsiveModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    subtitle,
    size = "md",
    children,
    confirmText = "Aceptar",
    cancelText = "Cancelar",
    isProcessing = false,
    enableButtonConfirm = true,
}: ResponsiveModalProps) {

    console.log("ResponsiveModal:", isOpen);

    if (!isOpen) return null;

    if (typeof document === "undefined") return null;

    return createPortal(
        <div
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 999999,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "16px",
            }}
        >
            {/* Fondo */}
            <div
                onClick={onClose}
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "rgba(0,0,0,0.65)",
                    backdropFilter: "blur(4px)",
                }}
            />

            {/* Contenido */}
            <div
                style={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    maxWidth: sizeClasses[size],
                    maxHeight: "85vh",
                    backgroundColor: "#ffffff",
                    borderRadius: "14px",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    color: "#334155",
                }}
            >
                {/* Header */}
                <div
                    style={{
                        padding: "18px 20px",
                        backgroundColor: "#052A3D",
                        color: "#ffffff",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                    }}
                >
                    <div>
                        <h3 style={{ margin: 0, fontSize: "17px", fontWeight: 700 }}>
                            {title}
                        </h3>

                        {subtitle && (
                            <p style={{
                                margin: "5px 0 0",
                                fontSize: "12px",
                                color: "#cbd5e1",
                            }}>
                                {subtitle}
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isProcessing}
                        aria-label="Cerrar modal"
                        style={{
                            border: "none",
                            background: "transparent",
                            color: "#ffffff",
                            cursor: "pointer",
                        }}
                    >
                        <FiX size={21} />
                    </button>
                </div>

                {/* Body */}
                <div
                    style={{
                        padding: "24px",
                        overflowY: "auto",
                        flex: 1,
                    }}
                >
                    {children}
                </div>

                {/* Footer */}
                <div
                    style={{
                        padding: "16px 20px",
                        borderTop: "1px solid #e2e8f0",
                        backgroundColor: "#f8fafc",
                        display: "flex",
                        justifyContent: "flex-end",
                        gap: "10px",
                    }}
                >
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isProcessing}
                        style={{
                            padding: "9px 18px",
                            border: "none",
                            borderRadius: "8px",
                            backgroundColor: "#e2e8f0",
                            color: "#1e293b",
                            cursor: "pointer",
                        }}
                    >
                        {cancelText}
                    </button>

                    {enableButtonConfirm && (
                        <button
                            type="button"
                            onClick={onConfirm}
                            disabled={isProcessing}
                            style={{
                                padding: "9px 18px",
                                border: "none",
                                borderRadius: "8px",
                                backgroundColor: "#052A3D",
                                color: "#ffffff",
                                cursor: "pointer",
                            }}
                        >
                            {confirmText}
                        </button>
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
}




// import * as React from "react";
// import { createPortal } from "react-dom";
// import { FiX } from "react-icons/fi";

// export type ModalSize = "sm" | "md" | "lg" | "xl" | "4xl" | "full";

// export interface ResponsiveModalProps {
//     isOpen: boolean;
//     onClose: () => void;
//     onConfirm: () => void;
//     title: string;
//     subtitle?: string;
//     size?: ModalSize;
//     children: React.ReactNode;
//     confirmText?: string;
//     cancelText?: string;
//     isProcessing?: boolean;
//     enableButtonConfirm?: boolean;
// }

// const sizeClasses: Record<ModalSize, string> = {
//     sm: "max-w-sm w-full max-h-[85vh]",
//     md: "max-w-md w-full max-h-[85vh]",
//     lg: "max-w-lg w-full max-h-[85vh]",
//     xl: "max-w-2xl w-full max-h-[85vh]",
//     "4xl": "max-w-6xl w-full max-h-[85vh]",
//     full: "max-w-[95vw] h-[90vh] w-full",
// };

// export function ResponsiveModal({
//     isOpen,
//     onClose,
//     onConfirm,
//     title,
//     subtitle,
//     size = "md",
//     children,
//     confirmText = "Aceptar",
//     cancelText = "Cancelar",
//     isProcessing = false,
//     enableButtonConfirm = true,
// }: ResponsiveModalProps) {
//     if (!isOpen) return null;

//     const isConfirmDisabled = isProcessing;

//     return createPortal(
//         <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 animate-in fade-in duration-200">
//             <div
//                 className="fixed inset-0 bg-black/60 backdrop-blur-sm"
//                 onClick={onClose}
//             />
//             <div
//                 className={`bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col relative z-10 transform transition-all animate-in zoom-in-95 duration-200 ${sizeClasses[size]}`}
//             >
//                 <div className="p-4 bg-[#052A3D] text-white flex justify-between items-start flex-shrink-0 rounded-t-xl">
//                     <div className="space-y-0.5">
//                         <h3 className="font-bold text-base tracking-wide leading-none">
//                             {title}
//                         </h3>
//                         {subtitle && (
//                             <p className="text-xs text-gray-400 font-medium opacity-90">
//                                 {subtitle}
//                             </p>
//                         )}
//                     </div>
//                     <button
//                         type="button"
//                         onClick={onClose}
//                         disabled={isProcessing}
//                         aria-label="Cerrar modal"
//                         className="text-white/70 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-all cursor-pointer disabled:opacity-50"
//                     >
//                         <FiX size={16} />
//                     </button>
//                 </div>

//                 <div className="flex-1 overflow-y-auto p-5 text-sm text-slate-700 bg-background">
//                     {children}
//                 </div>

//                 <div className="p-4 border-t border-border bg-gray-50 flex justify-end gap-2 flex-shrink-0">
//                     <button
//                         type="button"
//                         onClick={onClose}
//                         disabled={isProcessing}
//                         className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                         {cancelText}
//                     </button>

//                     {enableButtonConfirm && (
//                         <button
//                             type="button"
//                             onClick={onConfirm}
//                             disabled={isConfirmDisabled}
//                             className="px-4 py-2 rounded-lg text-sm font-medium bg-[#052A3D] text-white hover:bg-[#083b56] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                             {confirmText}
//                         </button>
//                     )}
//                 </div>
//             </div>
//         </div>,
//         document.body,
//     );
// }