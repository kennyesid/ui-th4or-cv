
import React, { useEffect, useMemo, useState } from "react";
import { DatabaseService } from "../../lib/database/databaseService";
import ProjectAccessModal from "../../shared/components/modal/ProjectAccessModalProps";

export interface ServicePerformedEntity {
  id: number;
  name: string;
  description: string | null;
  image_repository_url: string[];
  skills: string[];
  sort_order: number;
  link_url: string;

  column_name_left: string;
  column_value_left: string[];
  column_name_right: string;
  column_value_right: string[];

  created_at: string;
  updated_at: string;
  state: boolean | null;
}

export interface ServicesProps {
  language?: {
    language?: string;
    navbar?: {
      home?: string;
    };
  };
}

const servicesService = new DatabaseService<ServicePerformedEntity>(
  "services_performed"
);

const ServicesTwo: React.FC<ServicesProps> = ({ language }) => {
  const isSpanish =
    language?.language === "Español" ||
    language?.navbar?.home === "Inicio";

  const [services, setServices] = useState<ServicePerformedEntity[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);
  const [selectedProjectName, setSelectedProjectName] = useState("");
  const [linkUrlToSend, setlinkUrlToSend] = useState<string | null>(null);

  // Imagen seleccionada por proyecto.
  const [selectedImages, setSelectedImages] = useState<
    Record<number, number>
  >({});

  useEffect(() => {
    let isMounted = true;

    const loadServices = async () => {
      setLoading(true);
      setErrorMessage(null);

      try {
        // Utiliza aquí el método de consulta general de tu DatabaseService.
        const rows = await servicesService.getAll();
        console.log('data:::::', JSON.stringify(rows));

        if (isMounted) {
          setServices(rows);
        }
      } catch (error) {
        console.error("Error al cargar proyectos:", error);

        if (isMounted) {
          setErrorMessage(
            isSpanish
              ? "No se pudieron cargar los proyectos."
              : "Could not load projects."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadServices();

    return () => {
      isMounted = false;
    };
  }, [isSpanish]);

  const handleExploreProject = (projectName: string, projectRootUrl: string) => {

    setlinkUrlToSend(projectRootUrl ? projectRootUrl : null);
    setSelectedProjectName(projectName);
    setIsAccessModalOpen(true);
  };

  // Solo proyectos activos, ordenados según sort_order.
  const visibleServices = useMemo(() => {
    return services
      .filter((service) => service.state === true)
      .sort((a, b) => a.sort_order - b.sort_order);
  }, [services]);

  const handleSelectImage = (serviceId: number, imageIndex: number) => {
    setSelectedImages((previous) => ({
      ...previous,
      [serviceId]: imageIndex,
    }));
  };

  const getCurrentImage = (service: ServicePerformedEntity) => {
    const images = service.image_repository_url ?? [];

    if (images.length === 0) return null;

    const selectedIndex = selectedImages[service.id] ?? 0;

    return images[selectedIndex] ?? images[0];
  };

  return (
    <div className="cert-container">
      <div className="cert-header">
        <div>
          <span className="services-eyebrow">
            {isSpanish ? "MI TRABAJO" : "MY WORK"}
          </span>

          <h2 className="services-title">
            {isSpanish ? "Proyectos que" : "Projects that"}
            <span>
              {" "}
              {isSpanish ? "he desarrollado." : "I've built."}
            </span>
          </h2>
        </div>

        <p className="cert-subtitle">
          {isSpanish
            ? "Una selección de soluciones, aplicaciones y experiencias digitales desarrolladas utilizando diferentes tecnologías."
            : "A selection of solutions, applications and digital experiences built using different technologies."}
        </p>
      </div>

      {loading && (
        <div className="services-state">
          {isSpanish ? "Cargando proyectos..." : "Loading projects..."}
        </div>
      )}

      {!loading && errorMessage && (
        <div className="services-state services-error">
          {errorMessage}
        </div>
      )}

      {!loading && !errorMessage && visibleServices.length === 0 && (
        <div className="services-state">
          {isSpanish
            ? "Todavía no hay proyectos disponibles."
            : "There are no projects available yet."}
        </div>
      )}

      {!loading && !errorMessage && visibleServices.length > 0 && (
        <div className="services-grid">
          {visibleServices.map((service, index) => {
            const currentImage = getCurrentImage(service);
            // const isReversed = Math.floor(index / 2) % 2 === 1;
            const isReversed = index % 2 === 1;

            return (
              <article
                key={service.id}
                className={`service-project ${isReversed ? "is-reversed" : ""
                  }`}
              >
                <div className="service-project-content">

                  <h3 className="service-project-title class-text-align-centrar">
                    {service.name}
                  </h3>

                  <p className="service-project-description class-text-align-justify">
                    {service.description}
                  </p>

                  {(service.column_name_left && service.column_value_left && service.column_value_left.length > 0) ||
                    (service.column_name_right && service.column_value_right && service.column_value_right.length > 0) ? (
                    <div className="service-project-columns">
                      {service.column_name_left &&
                        service.column_value_left &&
                        service.column_value_left.length > 0 && (
                          <div className="service-project-col">
                            <h4 className="service-project-col-title">
                              {service.column_name_left}
                            </h4>
                            <ul className="service-project-col-list">
                              {service.column_value_left.map((item, idx) => (
                                <li key={`${service.id}-left-${idx}`}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                      {service.column_name_right &&
                        service.column_value_right &&
                        service.column_value_right.length > 0 && (
                          <div className="service-project-col">
                            <h4 className="service-project-col-title">
                              {service.column_name_right}
                            </h4>
                            <ul className="service-project-col-list">
                              {service.column_value_right.map((item, idx) => (
                                <li key={`${service.id}-right-${idx}`}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                    </div>
                  ) : null}

                  <div className="service-project-skills">
                    {service.skills?.map((skill) => (
                      <span key={`${service.id}-${skill}`} className="class-button-white ">
                        {skill}
                      </span>
                    ))}
                  </div>


                  <div className="service-project-footer">
                    <button
                      type="button"
                      onClick={() => handleExploreProject(service.name, service.link_url)}
                      className="service-project-link-btn"
                    >
                      <span>
                        {isSpanish ? "EXPLORAR PROYECTO" : "EXPLORE PROJECT"}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="service-project-gallery">

                  <div className="service-main-image">
                    {currentImage ? (
                      <img
                        src={currentImage}
                        alt={`${service.name} - ${isSpanish ? "captura principal" : "main screenshot"}`}
                        loading="lazy"
                      />
                    ) : (
                      <div className="service-image-placeholder">
                        {service.name}
                      </div>
                    )}

                    <span className="service-image-counter">
                      {String(
                        (selectedImages[service.id] ?? 0) + 1
                      ).padStart(2, "0")}
                      {" / "}
                      {String(
                        service.image_repository_url?.length ?? 0
                      ).padStart(2, "0")}
                    </span>
                  </div>

                  {service.image_repository_url?.length > 1 && (
                    <div className="service-thumbnails">
                      {service.image_repository_url.map(
                        (image, imageIndex) => (
                          <button
                            key={`${service.id}-${imageIndex}`}
                            type="button"
                            className={`service-thumbnail ${(selectedImages[service.id] ?? 0) === imageIndex
                              ? "is-active"
                              : ""
                              }`}
                            onClick={() =>
                              handleSelectImage(
                                service.id,
                                imageIndex
                              )
                            }
                            aria-label={
                              `${isSpanish ? "Ver imagen" : "View image"} ${imageIndex + 1}`
                            }
                            aria-pressed={
                              (selectedImages[service.id] ?? 0) === imageIndex
                            }
                          >
                            <img
                              src={image}
                              alt=""
                              loading="lazy"
                            />
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
      <ProjectAccessModal
        isOpen={isAccessModalOpen}
        onClose={() => setIsAccessModalOpen(false)}
        projectName={selectedProjectName}
        cvUrl={linkUrlToSend}
        isSpanish={isSpanish}
      />
    </div>
  );
};

export default ServicesTwo;
